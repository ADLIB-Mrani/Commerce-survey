'use strict';
const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(__dirname+'/../public/app.js','utf8');
const parts=src.slice(src.indexOf('  if(p.listed){',src.indexOf('function openProduct')),src.indexOf('  const purchase='));
function draft(market,changes={}){
  const nodes=[];
  const p={listed:true,name:'Exemple',fr:120,target:100,frTarget:85,shipping:5,...changes};
  require('node:vm').runInNewContext(parts,{market,p,c:{budget:300},box:{append(...items){nodes.push(...items)}},el:()=>({style:{},setAttribute(){}}),bestOf:Math.max,euro:String});
  return nodes.at(-1).value;
}
assert.match(draft('ma'),/89 €/);
assert.match(draft('both',{pickup:true,trip:5,buyerFee:0}),/80 €/);
assert.equal(draft('fr',{frTarget:null}),undefined);
assert.doesNotMatch(draft('best',{fr:70}),/Accepteriez/);
console.log('Brouillons vérifiés');
