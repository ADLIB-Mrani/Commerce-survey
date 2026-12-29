// Exécuter avec node scripts/test.js. Aucun appel réseau.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file => fs.readFileSync(path.join(__dirname, '../public', file),'utf8');
const src = read('app.js').split('function render(){')[0];
const {calc, defaults, scenario, goalMet, qualifies, byMarket} = vm.runInNewContext(src + '\n({calc,defaults,scenario,goalMet,qualifies,byMarket})',{URL});
const c = {...defaults, goal:30, cut:15, fees:10, tax:20, vat:0, rate:11.08, budget:400};
const sample = {fr:160.32,shipping:0,ma:2919,seen:'2026-12-26',state:'À étudier'};
const mic = calc(sample,c,'2026-12-26');
assert.equal(mic.noDuty.toFixed(2), '53.61');
assert.equal(mic.net.toFixed(2), '33.61');
assert.equal(mic.target, 163.93);
assert.equal(mic.freeTarget, 183.93);
const changed = calc({...sample, shipping:5}, {...c, vat:8.6, tax:0});
assert.equal(changed.net, changed.noDuty);
assert.equal(changed.net.toFixed(2),'40.01');
assert.equal(changed.target,changed.freeTarget);
assert.equal(calc({...sample,validUntil:'2000-01-01'},c).state,'Ancien');
assert.equal(scenario(200,1500,c).target,400);
assert(goalMet(30,c) && !goalMet(29.99,c));
const db = JSON.parse(read('market.json'));
for (const p of db.products) {
  const x = calc(p, c);
  assert(Math.abs(x.noDuty - x.net - c.tax) < 1e-8);
  assert(x.target <= x.freeTarget && x.freeTarget <= c.budget);
  if (x.target>0) assert(goalMet(scenario(x.target,x.sale,c).net,c));
  if (x.freeTarget>0) assert(goalMet(scenario(x.freeTarget,x.sale,c).noDuty,c));
}
console.log('Calculs vérifiés pour',db.products.length,'produits.');

// Les calculs français sont indépendants des paramètres d'importation.
const today = '2026-12-28';
const comparable = {value:200,url:'https://example.org/annonce',seen:today};
const lot = {...sample,fr:100,shipping:5,buyerFee:2,frMarket:comparable,delivery:true,
  frSource:{url:'https://example.org/article/777',direct:true}};
const x = calc(lot,c,today);
assert.equal(x.buy,107);
assert.equal(x.frSale,170);
assert.equal(x.frNet,53);
assert.equal(x.frTarget,140);
assert(qualifies(x,c,'both',true));
assert.equal(calc(lot,{...c,tax:500,fees:150,vat:500,cut:99,rate:2},today).frNet,53);
assert.equal(calc(lot,{...c,frFees:120,frCut:95},today).net,x.net);
assert.equal(calc({...lot,frMarket:null,resale:comparable},c,today).frSale,200);
assert.equal(calc({...lot,frMarket:{...comparable,seen:'2026-11-30'}},c,today).frNet,null);
assert.equal(calc({...lot,frMarket:{...comparable,url:'javascript:alert(1)'}},c,today).frSale,null);
assert.equal(calc({...lot,maLimit:1000},c,today).saleDH,850);
for(const key of Object.keys(byMarket)){
  for(const state of ['Rupture','Variante','Ancien','Écarté']){
    assert(!qualifies({...x,state},c,key));
  }
  assert(!qualifies({...x,buy:400.01},c,key));
  assert(!qualifies(calc({...lot,validUntil:'2026-12-27'},c,today),c,key));
  assert(!qualifies(calc(lot,c,'2027-01-19'),c,key));
  for (const n of [-10,0,0.004,null,NaN]) {
    assert(!qualifies({...x,net:n,noDuty:n,frNet:n},{...c,goal:0},key));
  }
}
assert(!qualifies({...x,frNet:null},c,'both'));
assert(!qualifies({...x,net:-1},c,'both'));
assert(qualifies({...x,net:-1},c,'fr'));
assert(qualifies({...x,net:-1},c,'free'));
assert(qualifies({...x,frNet:0.01},c,'both'));
assert(!qualifies({...x,frNet:0.01},c,'both',true));
const feed=JSON.parse(read('veille.json'));
const catalogue=[...new Map([...db.products,...feed.products].map(p=>[p.id,p])).values()];
const prices=catalogue.map(p=>calc(p,c,feed.checked||today));
for (const key of Object.keys(byMarket)){
  const good=prices.filter(p=>qualifies(p,c,key));
  assert(good.every(p=>Number.isFinite(byMarket[key](p))&&byMarket[key](p)>=0.005-1e-8));
  console.log(key,good.length,'dont',good.filter(p=>qualifies(p,c,key,true)).length,'à la cible');
}
console.table(prices.filter(p=>Object.keys(byMarket).some(k=>qualifies(p,c,k))).map(p=>[p.id,p.buy,p.frSale,p.frNet,p.saleDH,+p.net.toFixed(2),+p.noDuty.toFixed(2)]));

assert.equal(defaults.frGoal,20);
assert.equal(defaults.goal,30);
assert(qualifies({...x,frNet:20,net:30},c,'both',true));
assert(!qualifies({...x,frNet:20,net:29.99},c,'both',true));
assert(!qualifies({...x,frNet:19.99,net:90},c,'both',true));
assert(qualifies({...x,frNet:20,net:0},c,'fr',true));
assert(!qualifies({...x,frNet:19.99},c,'fr',true));
const privateAd = {...lot,seen:today,listed:today,validUntil:'2026-12-30',
  pickup:'Lyon',distanceKm:30,pickupFee:1.99,frSource:{url:'https://www.leboncoin.fr/ad/consoles/111',direct:true}};
assert.equal(calc(privateAd,c,today).buy,101.99);
assert.equal(calc(privateAd,c,today,'livraison').buy,107);
assert(qualifies(calc(privateAd,c,today,'local'),c,'both',true));
assert(!qualifies(calc({...privateAd,distanceKm:30.1},c,today,'local'),c,'fr'));
assert.equal(calc({...privateAd,distanceKm:30.1},c,today).buy,107);
for(const patch of [{delivery:false},{buyerFee:null},{shipping:null},{listed:'2026-12-01'},
  {frSource:{direct:true,url:'https://www.leboncoin.fr/ck/consoles/ps4'}},{frSource:{url:'https://example.org'}}]){
  assert(!qualifies(calc({...privateAd,...patch},c,today,'livraison'),c,'fr'));
}
for(const zone of ['local','livraison','any']){
 const list=catalogue.map(p=>calc(p,c,feed.checked,zone));
 for(const k of Object.keys(byMarket)){
  const valid=list.filter(p=>qualifies(p,c,k,true));
  assert(valid.every(p=>p.frSource.direct && (zone==='local'?p.distanceKm<=30:zone==='livraison'?p.delivery&&!p.pickup:true)));
  assert(valid.every(p=> k==='best'?p.frNet>=20||p.net>=30-1e-8:k==='both'? p.frNet>=20&&p.net>=30-1e-8:byMarket[k](p)>=(k==='fr'?20:30)-1e-8));
  console.log(zone,k,'objectifs',valid.map(p=>p.id));
 }
}
assert.equal(calc(privateAd,{...c,trip:8},today,'local').buy,109.99);
assert.equal(calc(privateAd,{...c,trip:8},today,'livraison').buy,107);
assert(!qualifies(calc({...privateAd,frSource:{url:'https://example.net/search',direct:true}},c,today),c,'fr'));
const iconApi=vm.runInNewContext(src+'\n({iconKind,art})',{URL});
for (const p of catalogue) assert(iconApi.art[iconApi.iconKind(p)]?.[3]?.length>0);
for (const [name,kind] of [['PS4','ps'],['Sony WH-1000XM4','headphones'],['Switch OLED','handheld'],['Galaxy Watch6','watch'],['DJI Mic 2','mic']]){
  assert.equal(iconApi.iconKind({name,category:'Audio'}),kind);
}

// Une marge sans droits ne suffit pas pour le mode mixte.
assert(!qualifies({...x,frNet:null,net:-1,noDuty:19},c,'best'));
assert(qualifies({...x,frNet:null,net:30},c,'best',true));
assert(qualifies({...x,frNet:20,net:0},c,'best',true));
assert(!qualifies({...x,frNet:19.99,net:29.99},c,'best',true));
assert.equal(calc({...lot,frLimit:110},c,today).frSale,93.50);
assert.equal(calc({...lot,frLimit:110,frMarket:null,resale:comparable},c,today).frSale,200);
const active=prices.filter(p=>qualifies(p,c,'best'));
for(const p of prices)for(const only of [true,false]){
  assert.equal(qualifies(p,c,'best',only),qualifies(p,c,'fr',only)||qualifies(p,c,'ma',only));
}
assert.equal(new Set(active.map(p=>p.frSource.url)).size,active.length);
const {conditionOf,modelOf}=vm.runInNewContext(src+'\n({conditionOf,modelOf})',{URL});
assert(active.every(p=>conditionOf(p)!=='autre'&&modelOf(p)));
console.log(active.length,'offres',new Set(active.map(modelOf)).size,'modèles',new Set(active.map(p=>p.frSource.host)).size,'sites');
