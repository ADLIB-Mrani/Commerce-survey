'use strict';
const $=id=>document.getElementById(id);
const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n};
function url(s){try{const u=new URL(s);if(u.protocol==='https:'&&!u.username&&!u.password)return u.href}catch{}return ''}
function link(title,u){const n=el('a',title);if(url(u))n.href=url(u);n.target='_blank';n.rel='noopener noreferrer';return n}
const euro=x=>x.toLocaleString('fr-FR',{style:'currency',currency:'EUR'}),num=x=>x.toLocaleString('fr-FR',{maximumFractionDigits:2}),dh=x=>num(x)+' DH';
const date=d=>d?d.split('-').reverse().join('/'):'—';
const strip=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const age=a=>({'today':'le jour du relevé','yesterday':'la veille','last week':'la semaine précédente','last month':'le mois précédent'}[a]||String(a||'non datée').replace(/(\d+) days? ago/,'$1 j avant').replace(/(\d+) weeks? ago/,'$1 sem. avant').replace(/(\d+) months? ago/,'$1 mois avant'));
// Miniatures vectorielles internes. Aucun contenu de l'annonce n'entre dans le SVG.
const art={
  consoleDJ:['#ebe9ff','#3e366d','#afa9ef','<rect x="3" y="12" width="50" height="32" fill="white" rx="5"/><g fill="var(--a)"><circle cx="15" cy="27" r="8"/><circle cx="41" cy="27" r="8"/></g><path d="M25 19v13m6-13v13m-8-7h4m2 3h4m-9 10h8m-21 0h8m18 0h8"/>'],
  device:['#ffe9e4','#742f28','#eb8069','<rect x="3" y="18" width="50" height="22" rx="5" fill="var(--a)"/><g fill="white"><circle cx="12" cy="29" r="5"/><circle cx="25" cy="29" r="5"/><circle cx="42" cy="29" r="7"/></g><path d="M42 29l3-3M12 28v2m13-2v2"/>'],
  pad:['#e9ecff','#343973','#868adc','<path fill="white" d="M8 21Q10 10 21 15h14q11-5 13 6l4 16q0 11-9 5l-8-8H21l-8 8q-9 6-9-5Z"/><path d="M13 24h10m-5-5v10"/><circle fill="currentColor" cx="39" cy="21" r="2"/><circle fill="var(--a)" cx="43" cy="27" r="2"/><path d="M25 29h6"/>'],
  ps:['#e4effd','#21416c','#719fce','<path fill="var(--a)" d="M5 18l7-7h38l-6 7Z"/><path fill="white" d="M5 18h39v14H5Z"/><path fill="var(--a)" d="M44 18l6-7v14l-6 7Z"/><path d="M5 25h39m-20-7v14"/><path fill="white" d="M25 34q1-8 8-5h8q7-3 8 5l2 9q0 6-6 1l-4-4h-8l-4 4q-6 5-6-1Z"/><path d="M29 34h5m-2.5-2.5v5m10-2h1m2 2h1"/>'],
  handheld:['#fff0dd','#513b30','#ef9467','<rect fill="white" x="3" y="12" width="50" height="32" rx="8"/><path fill="var(--a)" d="M13 12H9q-6 1-6 8v16q0 7 10 8zm30 0h3q7 1 7 8v16q0 7-10 8Z"/><path fill="currentColor" d="M17 16h22v24H17Z"/><path stroke="white" d="m22 27 5-5m1 10 6-6"/><path d="M6 22h4m-2-2v4m39 8h1m1-9h1M7 32h1"/>'],
  watch:['#ede9ff','#543c88','#b4a1f2','<path fill="var(--a)" d="M19 5h18l2 13v20l-2 13H19l-2-13V18Z"/><circle cx="28" cy="28" r="17" fill="white"/><path d="M28 17v11l8 5m10-11h2v5h-2"/><path stroke="var(--a)" d="M16 28q0 10 11 12"/>'],
  headphones:['#e0f6ee','#104f48','#6cc1af','<path d="M8 34V22a20 18 0 0 1 40 0v12" fill="none"/><path d="M13 21a15 13 0 0 1 30 0" fill="none"/><rect x="6" y="24" width="13" height="21" rx="6" fill="var(--a)"/><rect x="37" y="24" width="13" height="21" rx="6" fill="var(--a)"/><rect x="15" y="22" width="7" height="25" rx="3" fill="white"/><rect x="34" y="22" width="7" height="25" rx="3" fill="white"/>'],
  mic:['#ffebdb','#743f30','#ee9c7e','<rect x="18" y="4" width="20" height="33" rx="10" fill="white"/><path d="M12 25a16 17 0 0 0 32 0m-16 17v8m-8 0h16M18 16h6m-6 6h6m8-6h6m-6 6h6"/><circle cx="28" cy="29" r="2" fill="var(--a)"/>'],
  cam:['#e6effc','#1d4472','#78afde','<path fill="white" d="M6 16h10l4-7h16l4 7h10v29H6Z"/><circle fill="var(--a)" cx="28" cy="30" r="10"/><path d="M10 21h4m10 9q0-4 4-4"/>'],
  phone:['#f4e9fa','#563579','#be9edb','<rect x="13" y="4" width="30" height="48" rx="6" fill="white"/><path fill="var(--a)" d="M17 12h22v30H17Z"/><path d="M25 8h6m-5 39h4"/>'],
  pc:['#dff4ef','#164e46','#8dd3c1','<rect x="8" y="9" width="40" height="29" rx="3" fill="white"/><path d="m8 38-5 8h50l-5-8ZM23 42h10" fill="var(--a)"/><path d="m20 23 5-5m0 12 10-10"/>'],
  box:['#f5eddb','#654d1b','#ebc478','<path fill="white" d="m6 16 22-11 22 11v24L28 51 6 40Z"/><path fill="var(--a)" d="m28 27 22-11v24L28 51Z"/><path d="m6 16 22 11m-11-16 22 11v9"/>']
};
function iconKind(p){
  const n=strip(p.name+' '+p.category);
  if(/ddj-/.test(n))return 'consoleDJ';
  if(/scarlett/.test(n))return 'device';
  if(/ps[345]|playstation|xbox/.test(n))return 'ps';
  if(/switch|steam deck|ps vita|3ds/.test(n))return 'handheld';
  if(/jeux|console|manette/.test(n))return 'pad';
  if(/montre|watch|forerunner/.test(n))return 'watch';
  if(/micro|mic /.test(n))return 'mic';
  if(/casque|audio|ecouteur|buds/.test(n))return 'headphones';
  if(/camera|photo|gopro|objectif/.test(n))return 'cam';
  if(/telephon|tablette|liseuse|ipad/.test(n))return 'phone';
  if(/pc |portable|laptop|macbook/.test(n))return 'pc';
  return 'box';
}
function productIcon(p){
  const [bg,ink,accent,shape]=art[iconKind(p)];
  const node=el('span',null,'pic');
  node.setAttribute('aria-hidden','true');
  node.style.backgroundColor=bg;node.style.color=ink;
  node.innerHTML='<svg viewBox="0 0 56 56" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" style="--a:'+accent+'">'+shape+'</svg>';
  return node;
}
const defaults={budget:300,trip:0,frGoal:20,goal:30,cut:15,fees:10,tax:20,vat:0,rate:11.08,frCut:15,frFees:10};
let db,products=[],perks=[],visible=[],shown=[],lastUpdate,market='best';
function config(){
  return Object.fromEntries(Object.keys(defaults).map(k=>{
    const f=$(k), v=f.valueAsNumber;
    return [k,Math.min(f.max===''?Infinity:+f.max, Math.max(+f.min,Number.isFinite(v)?v:defaults[k]))];
  }));
}
const cents=n=>Math.round((n+1e-9)*100)/100;
const floorCent=n=>Math.floor(n*100+1e-7)/100;
const parisDay=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Paris'});
function current(d,today){
  const ageDays=(Date.parse(today)-Date.parse(d))/86400000;
  return /^\d{4}-\d{2}-\d{2}$/.test(d)&&ageDays>=0&&ageDays<=14;
}
function scenario(buy,sale,c){
  const noDuty=sale-buy-c.fees-c.vat,net=noDuty-c.tax;
  const maxBuy=duty=>Math.min(c.budget,floorCent(sale-c.fees-c.vat-duty-c.goal));
  return {noDuty,net,target:maxBuy(c.tax),freeTarget:maxBuy(0)};
}
function frenchOffer(p,today){
  for(const [kind,r] of [['annonce',p.frMarket],['reprise',p.resale]]){
    if(r&&Number.isFinite(r.value)&&r.value>0&&url(r.url)&&
       current(r.seen??(kind==='reprise'?p.seen:null),today)&&(!r.validUntil||today<=r.validUntil)){
      return {...r,kind,seen:r.seen||p.seen};
    }
  }
  return null;
}
function france(buy,sale,c){
  if(!Number.isFinite(sale))return {frSale:null,frNet:null,frTarget:null};
  return {frSale:sale,frNet:cents(sale-buy-c.frFees),frTarget:Math.min(c.budget,floorCent(sale-c.frFees-c.frGoal))};
}
function directSource(p,today) {
  const src=p.frSource;
  if(src?.direct!==true || !url(src.url))return false;
  const u=new URL(src.url);
  if(/(^|\.)leboncoin\.fr$/.test(u.hostname)){
    const days=(Date.parse(today)-Date.parse(p.seen))/86400000;
    return /^\/ad\/[a-z_0-9]+\/\d+\/?$/.test(u.pathname)&&p.listed&&
      current(p.listed,today)&&p.listed<=p.seen&&days>=0&&days<=2&&!!p.validUntil;
  }
  return !/\/(?:ck|cl|search|recherche|catalogue)(?:\/|$)/i.test(u.pathname);
}
function calc(p,c,today=parisDay(),zone='any'){
  const local=!!p.pickup && Number.isFinite(p.distanceKm)&&p.distanceKm>=0&&p.distanceKm<=30;
  const delivery=p.delivery===true&&[p.shipping,p.buyerFee].every(n=>Number.isFinite(n)&&n>=0);
  const pickup=local&&zone!=='livraison';
  const accessible=!!directSource(p,today)&&(zone==='local'?local:pickup||delivery);
  const shipping=pickup?0:p.shipping,buyerFee=pickup?p.pickupFee:p.buyerFee??0;
  const trip=pickup?c.trip:0;
  const buy=cents(p.fr+shipping+buyerFee+trip);
  const offer=frenchOffer(p,today);
  const frBasis=offer?.kind==='annonce'&&Number.isFinite(p.frLimit)&&p.frLimit>0?Math.min(p.frLimit,offer.value):offer?.value;
  const saleFR=offer?floorCent(frBasis*(offer.kind==='reprise'?1:1-c.frCut/100)):null;
  const basis=Math.min(p.ma,p.maLimit??p.ma);
  const saleDH=floorCent(basis*(1-c.cut/100)),sale=saleDH/c.rate;
  const stale=!current(p.seen,today)||(p.validUntil&&today>p.validUntil);
  return {...p,accessible,trip,pickup:pickup?p.pickup:null,shipping,buyerFee,delivery,port:p.shipping,buy,saleDH,sale,offer,...france(buy,saleFR,c),...scenario(buy,sale,c),
    state:stale&&p.state==='À étudier'?'Ancien':p.state};
}
const cap=x=>x>0?euro(x):'—';
const goalMet=(n,c,fr=false)=>Number.isFinite(n)&&n+1e-8>=(fr?c.frGoal:c.goal);
const positive=x=>Number.isFinite(x)&&cents(x)>0;
const gain=x=>Number.isFinite(x)?(positive(x)?'+':'')+euro(cents(x)):'—';
const tone=(x,c,fr=false)=>!Number.isFinite(x)?'missing':positive(x)?(goalMet(x,c,fr)?'pos goal':'pos'):'neg';
const bestOf=(x,y)=>Math.max(Number.isFinite(x)?x:-Infinity,Number.isFinite(y)?y:-Infinity);
const modelOf=p=>p.model||p.name.split(' · ')[0];
const conditionOf=p=>p.condition==='Seconde main'?'occasion':p.condition==='Neuf annoncé'?'neuf':'autre';
const storeName=p=>({'leboncoin.fr':'Leboncoin','sonovente.com':'SonoVente','woodbrass.com':'Woodbrass','mpb.com':'MPB','cdiscount.com':'Cdiscount','digistore.fr':'Digistore','photospecialist.fr':'Photospecialist','stars-music.fr':"Star’s Music"})[p.frSource.host]||p.frSource.host;
const byMarket={best:p=>bestOf(p.frNet,p.net),both:p=>p.frNet===null?null:Math.min(p.frNet,p.net),fr:p=>p.frNet,ma:p=>p.net,free:p=>p.noDuty};
function qualifies(p,c,key,goalOnly=false){
  if(!p.accessible||p.state!=='À étudier'||!Number.isFinite(p.buy)||p.buy<=0||p.buy>Math.min(c.budget,400))return false;
  const result=byMarket[key](p);
  if(!positive(result))return false;
  if(!goalOnly)return true;
  if(key==='best')return (positive(p.frNet)&&goalMet(p.frNet,c,true))||(positive(p.net)&&goalMet(p.net,c));
  if(key==='both')return goalMet(p.frNet,c,true)&&goalMet(p.net,c);
  return goalMet(result,c,key==='fr');
}
function tag(t){return el('span',t,'tag '+(t==='À étudier'?'ok':''))}
function choose(key){
  market=key;
  updateView();
}
function updateView(){
  const u=new URL(location.href);
  u.searchParams.set('marche',market);
  u.searchParams.set('selection',$('filter').value);
  u.searchParams.set('zone',$('zone').value);
  for(const id of ['etat','site','cat','sort']){
    if($(id).value&&$(id).value!=='variety')u.searchParams.set(id,$(id).value);else u.searchParams.delete(id);
  }
  history.replaceState(null,'',u);render();
}
function render(){
  const c=config(),today=parisDay(),zone=$('zone').value;
  const all=products.map(p=>calc(p,c,today,zone));
  const f=$('filter').value,q=strip($('q').value.trim());
  const subset=all.filter(p=>(!$('cat').value||$('cat').value===p.category)&&
    (!$('site').value||$('site').value===p.frSource.host)&&
    (!$('etat').value||$('etat').value===conditionOf(p))&&
    strip([p.name,p.category,p.pickup,p.city,storeName(p),p.frSource.host].join(' ')).includes(q)&&
    (f!=='new'||p.seen>db.date));
  for(const btn of document.querySelectorAll('[data-market]')){
    const key=btn.dataset.market;
    btn.setAttribute('aria-pressed',String(market===key));
    btn.querySelector('b').textContent=subset.filter(p=>qualifies(p,c,key,f==='goal')).length;
  }
  const eligible=subset.filter(p=>qualifies(p,c,market));
  const hits=eligible.filter(p=>qualifies(p,c,market,true)).length;
  $('targetOnly').textContent='France ≥ '+num(c.frGoal)+' € ou Maroc ≥ '+num(c.goal)+' €';
  $('targetOnly').setAttribute('aria-pressed',String(market==='best'&&f==='goal'));
  $('allSites').textContent='Toutes les offres ('+products.filter(p=>qualifies(calc(p,c,today,'any'),c,'best')).length+')';
  $('allSites').setAttribute('aria-pressed',String(market==='best'&&f==='all'&&!q&&!$('cat').value&&!$('site').value&&!$('etat').value&&zone==='any'));
  $('frOnly').textContent='France ≥ '+euro(c.frGoal);
  $('bothOnly').textContent='Gains positifs dans les deux pays';
  for(const [id,key,sel] of [['frOnly','fr','goal'],['bothOnly','both','all'],['twoGoals','both','goal']]){
    $(id).setAttribute('aria-pressed',String(market===key&&f===sel));
  }
  $('summary').textContent='Budget '+euro(c.budget)+' · France ≥ '+euro(c.frGoal)+' · Maroc ≥ '+euro(c.goal);
  $('alert').textContent=(market==='best'?'Gain estimé en France ou au Maroc avec droits simulés. Une perte reste possible dans l’autre pays. ':market==='both'?'Gain positif exigé dans les deux pays, avec droits au Maroc. ':'Seul le marché sélectionné doit être bénéficiaire. ')+
    (c.vat===0?'TVA et autres taxes marocaines non chiffrées. ':'')+'Estimations sans acheteur garanti. '+(zone!=='livraison'&&!c.trip?'Trajet de retrait à ajouter.':'Vérifie le montant final.');
  visible=eligible.filter(p=>f!=='goal'||qualifies(p,c,market,true));
  const mode=$('sort').value;
  const score={variety:byMarket[market],local:p=>p.pickup?1000000-p.distanceKm:byMarket[market](p),ready:byMarket[market],frNet:p=>p.frNet,frSale:p=>p.frSale,margin:p=>p.net,free:p=>p.noDuty,buy:p=>-p.buy}[mode];
  visible.sort((a,b)=>mode==='name'?a.name.localeCompare(b.name,'fr'):mode==='recent'?b.seen.localeCompare(a.seen):
    (score(b)??-Infinity)-(score(a)??-Infinity)||a.buy-b.buy);
  if(mode==='variety'){
    const counts=new Map();
    visible=visible.map(p=>{
      const key=modelOf(p),rank=counts.get(key)||0;
      counts.set(key,rank+1);
      return {p,rank,goal:qualifies(p,c,market,true)};
    }).sort((a,b)=>a.rank-b.rank||Number(b.goal)-Number(a.goal)).map(x=>x.p);
  }
  const count=(n,label)=>n+' '+label+(n>1?'s':'');
  $('found').textContent=[count(visible.length,'offre'),count(new Set(visible.map(modelOf)).size,'modèle'),count(new Set(visible.map(p=>p.frSource.host)).size,'site'),hits+' à l’objectif'].join(' · ');
  $('hint').textContent='Cible = achat maximal pour atteindre l’objectif. Clique sur le modèle pour simuler.';
  $('empty').hidden=!!visible.length;$('export').disabled=!visible.length;$('rows').replaceChildren();
  for(const p of visible){
    const tr=el('tr',null,'row'),name=el('td'),btn=el('button',p.name,'text');
    btn.type='button';const direct=link(storeName(p)+' ↗',p.frSource.url);
    direct.className='listing';direct.onclick=e=>e.stopPropagation();
    const line=el('div',null,'product-line'),description=el('div');
    line.append(productIcon(p),description);name.append(line);
    direct.setAttribute('aria-label','Voir '+p.name+' sur '+storeName(p));
    const meta=el('div',null,'listing-meta');
    meta.append(el('span',conditionOf(p)==='occasion'?'Occasion':p.condition==='Neuf annoncé'?'Neuf':p.condition,'state '+conditionOf(p)),direct);
    const where=[positive(p.frNet)?'France':'',positive(p.net)?'Maroc':market==='free'&&positive(p.noDuty)?'Maroc sans droits':''].filter(Boolean).join(' + ');
    description.append(btn,meta,el('small','Gain estimé · '+where,'dest'));
    if(p.listed)description.append(el('small','Publiée le '+date(p.listed)));
    if(p.caution)description.append(el('small',p.caution,'local'));
    const cell=(label,v,cls)=>{const n=el('td',v,cls);n.dataset.label=label;return n};
    const price=cell('Achat FR',euro(p.buy));
    price.append(el('small','Affiché '+euro(p.fr)));
    if(p.pickup)price.append(el('small',p.pickup+' · ≈ '+num(p.distanceKm)+' km','local'));
    else price.append(el('small',(p.city?p.city+' · ':'')+(p.shipping?'Port dès '+euro(p.shipping):'Port offert')));
    if(p.pickup&&p.delivery)price.append(el('small','Envoi aussi disponible'));
    const ceiling={best:bestOf(p.target,p.frTarget),both:Math.min(p.target,p.frTarget??0),fr:p.frTarget,ma:p.target,free:p.freeTarget}[market];
    price.append(el('small','Cible ≤ '+cap(ceiling),'ceiling'));
    if(p.listed&&ceiling>0&&p.buy>ceiling){
      const maxPrice=p.pickup?ceiling-p.trip-p.buyerFee:(ceiling-p.shipping-.70)/1.05;
      if(maxPrice>=1&&p.frSource.host==='leboncoin.fr')
        price.append(el('small','Offre max. '+euro(Math.floor(maxPrice+1e-8)),'local'));
    }
    const frPrice=cell('Vente France',p.offer?euro(p.frSale):'—','frcol');
    frPrice.append(el('small',p.offer?(p.offer.kind==='annonce'?'Après décote':'Reprise indicative'):'Sans référence'));
    const maPrice=cell('Vente Maroc',dh(p.saleDH));
    maPrice.append(el('small','≈ '+euro(p.sale)));
    const amount=(label,n,cls='')=>cell(label,gain(n),tone(n,c,cls==='frcol')+' amount '+cls);
    tr.append(name,price,frPrice,amount('Gain France',p.frNet,'frcol'),maPrice,amount('Gain MA avec droits',p.net),
      amount('Gain MA sans droits',p.noDuty),el('td','Voir ›','pos'));
    tr.onclick=()=>openProduct(p,c);$('rows').append(tr);
  }
}
function openProduct(p,c){
  const box=$('detailbody');box.replaceChildren();
  const top=el('div',null,'between');const title=el('div',null,'product-title');title.append(productIcon(p),el('h2',p.name));top.append(title,tag(p.state));
  box.append(top,el('small',p.condition+' · Prix relevés le '+date(p.seen)+(p.validUntil?' · Masquage après le '+date(p.validUntil):'')));
  const sources=el('div',null,'sources');
  for(const [country,src,price] of [['Achat France',p.frSource,euro(p.fr)],['Repère Maroc',p.maSource,dh(p.ma)]]){
    const x=el('div',null,'source');
    x.append(el('small',country),el('b',price),link(src.host+' ↗',src.url),el('small',src.stock),el('small','Indexation · '+age(src.age)));
    sources.append(x);
  }
  box.append(sources,el('p',p.note,'alert'));
  if(p.listed){
    const limit={best:bestOf(p.target,p.frTarget),both:Math.min(p.target,p.frTarget??0),fr:p.frTarget,ma:p.target,free:p.freeTarget}[market];
    const total=Math.min(limit??0,c.budget);
    const max=Math.floor(Math.min(p.fr,p.pickup?total-p.trip-p.buyerFee:(total-p.shipping-.70)/1.05)+1e-8);
    box.append(el('h3','Préparer la négociation'));
    if(max>0){
      const draft=el('textarea');
      draft.setAttribute('aria-label','Message au vendeur');
      draft.style.cssText='width:100%;min-height:8em;font:inherit;padding:10px';
      draft.value='Bonjour, votre annonce pour '+p.name+' est-elle toujours disponible ? Pouvez-vous confirmer le bon fonctionnement, les éventuels défauts et les accessoires inclus ? '+(max<p.fr?'Accepteriez-vous '+max+' € sous réserve de vérification ? ':'')+'Merci !';
      box.append(el('small','Plafond estimé hors frais pour la sélection actuelle, limité au prix affiché : '+euro(max)+'. Vérifie les frais avant de copier ce brouillon. Aucun envoi automatique.'),draft);
    }else box.append(el('small','Aucune offre positive compatible avec cet objectif.'));
  }
  const purchase='Achat estimé à '+euro(p.buy)+' dont '+euro(p.buyerFee||0)+' de frais d’achat identifiés. ';
  box.append(el('p',purchase+(p.pickup?'Retrait à '+p.pickup+' à environ '+num(p.distanceKm)+' km de Lyon. Trajet compté à '+euro(p.trip)+'.'+(p.delivery?' Pour un envoi, choisis le filtre Livraison.':''):p.shipping?'Livraison dès '+euro(p.shipping)+' incluse.':'Port annoncé offert à confirmer au panier.')));
  if(p.maLimit)box.append(el('small','Par prudence, le calcul au Maroc applique la décote sur '+dh(p.maLimit)+' au maximum.'));
  box.append(el('h3','Prix de revente en France'));
  if(p.offer){
    const x=p.offer;
    box.append(link((x.kind==='reprise'?'Reprise conditionnelle':'Repère de marché')+' · '+euro(x.value)+' ↗',x.url),
      el('small','Relevé le '+date(x.seen)+' · '+(x.kind==='reprise'?'Sous réserve du contrôle par le repreneur.':'Décote de '+num(c.frCut)+' % appliquée avant revente.')));
    if(x.kind==='annonce'&&p.frLimit>0&&p.frLimit<x.value)box.append(el('small','Prix plafonné à '+euro(p.frLimit)+' avant décote, compte tenu de l’offre moins chère.'));
    if(x.note)box.append(el('p',x.note));
  }else box.append(el('p','Aucun prix français récent et comparable. Tu peux tester une offre dans le simulateur.'));
  if(p.checks?.length){
    const extra=el('details',null,'checks');extra.append(el('summary','Sources complémentaires ('+p.checks.length+')'));
    for(const item of p.checks)if(item?.label&&url(item.url))extra.append(link(item.label+' ↗',item.url));
    box.append(extra);
  }
  const sim=el('div',null,'sim'),fields=el('div',null,'trio');
  sim.append(el('h3','Tester un prix négocié'));
  function field(lbl,v){
    const a=el('label',lbl),n=el('input');n.type='number';n.step='0.01';n.min=0;
    n.value=Number.isFinite(v)?v.toFixed(2):'';n.placeholder='À renseigner';
    a.append(n);fields.append(a);return n;
  }
  const buy=field('Achat total (€)',p.buy),fr=field('Vente France (€)',p.frSale),ma=field('Vente Maroc (DH)',p.saleDH);
  const output=el('div',null,'trio'),minimum=el('small');
  output.setAttribute('aria-live','polite');
  function recalc(){
    const b=buy.valueAsNumber,s=ma.valueAsNumber,v=fr.valueAsNumber;output.replaceChildren();
    if(!(b>0)||s<0||v<0){minimum.textContent='Vérifie les montants saisis.';return}
    const {net,noDuty,target,freeTarget}=scenario(b,s/c.rate,c);
    const {frNet,frTarget}=france(b,v,c);
    for(const [label,value,limit] of [['France',frNet,frTarget],['MA avec droits',net,target],['MA sans droits',noDuty,freeTarget]]){
      const cell=el('div',null,'source');
      cell.append(el('small',label),el('b',gain(value),tone(value,c,label==='France')),el('small','Achat max. '+cap(limit)));
      output.append(cell);
    }
    const min=duty=>dh(Math.ceil((b+c.fees+c.vat+duty+c.goal)*c.rate-1e-7));
    minimum.textContent=(b>c.budget?'Budget dépassé. ':'')+'Pour atteindre les objectifs de '+euro(c.frGoal)+' en France et '+euro(c.goal)+' au Maroc, encaisser au moins '+euro(b+c.frFees+c.frGoal)+
      ' en France, ou au Maroc '+min(c.tax)+' avec droits et '+min(0)+' sans droits. Les plafonds d’achat incluent les frais connus.';
  }
  buy.oninput=fr.oninput=ma.oninput=recalc;recalc();
  sim.append(fields,output,minimum,el('small','Saisis directement les ventes après négociation. Frais France '+euro(c.frFees)+' · Frais Maroc '+euro(c.fees)+
    ' · Droits simulés '+euro(c.tax)+' · '+(c.vat?'TVA et taxes Maroc '+euro(c.vat):'TVA et taxes Maroc non chiffrées')+'.'));
  box.append(sim,el('small','La simulation reste locale. Contrôle le produit, son numéro de série, les accessoires, le prix final et l’acheteur avant de payer.'));
  $('detail').showModal();$('detail').scrollTop=0;
}
function renderPerks(){shown=perks.filter(p=>(!$('acat').value||p.categorie===$('acat').value)&&(!$('cost').value||($('cost').value==='free')===(p.prix==='0 €'))&&strip(p.nom+' '+p.categorie+' '+p.type).includes(strip($('aq').value.trim())));
$('acount').textContent=shown.length+' offre'+(shown.length===1?'':'s');$('offers').replaceChildren();
for(const p of shown){let n=el('article',null,'offer'),t=el('div',null,'between');t.append(el('span',p.categorie,'tag ok'),el('b',p.prix));n.append(t,el('h3',p.nom),el('small',p.unite+' · '+date(p.date_controle)),el('p',p.eligibilite),el('p',p.conditions));if(p.probleme_connu)n.append(el('small',p.probleme_connu));n.append(link('Vérifier sur le site officiel ↗',p.source));$('offers').append(n)}}
function tab(){const page=['produits','avantages','tendances'].includes(location.hash.slice(1))?location.hash.slice(1):'produits';for(const a of document.querySelectorAll('nav a')){const id=a.hash.slice(1);$(id).hidden=page!==id;if(page===id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}window.scrollTo(0,0)}
function csv(name,lines){const q=v=>{let s=typeof v==='number'?v.toFixed(2).replace('.',','):String(v??'');if(typeof v==='string'&&/^\s*[=@+\-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};let u=URL.createObjectURL(new Blob(['\ufeff'+lines.map(r=>r.map(q).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}));let a=el('a');a.href=u;a.download=name+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1500)}
$('export').onclick=()=>{
  const c=config();
  const title={best:'France ou Maroc avec droits',both:'Deux pays',fr:'France',ma:'Maroc avec droits',free:'Maroc sans droits'}[market];
  csv('AvantageMax-produits',[
    ['Marché','Modèle','État','Date','Prix FR EUR','Port connu EUR','Frais achat EUR','Achat total EUR','Retrait local','Repère FR EUR','Type FR','Date FR','Décote FR %','Vente FR EUR','Frais FR EUR','Gain FR EUR','Achat max FR EUR','Repère MA DH','Limite MA DH','Vente MA DH','Change','Décote MA %','Frais MA EUR','Droits de douane EUR','TVA et taxes saisies EUR','Gain avec droits EUR','Gain sans droits EUR','Objectif FR EUR','Objectif MA EUR','Plafond avec droits EUR','Plafond sans droits EUR','Note','Source achat','Source MA','Source revente FR','Réserve FR','Lieu','Distance approximative km','Date annonce','Envoi possible','Trajet EUR','Vigilance','Site','Modèle regroupé','Plafond FR EUR'],
    ...visible.map(p=>[title,p.name,p.condition,p.seen,p.fr,p.shipping,p.buyerFee||0,p.buy,p.pickup,p.offer?.value,p.offer?.kind,p.offer?.seen,p.offer?.kind==='annonce'?c.frCut:null,p.frSale,c.frFees,p.frNet,p.frTarget>0?p.frTarget:null,p.ma,p.maLimit,p.saleDH,c.rate,c.cut,c.fees,c.tax,c.vat,cents(p.net),cents(p.noDuty),c.frGoal,c.goal,p.target>0?p.target:null,p.freeTarget>0?p.freeTarget:null,p.note,p.frSource.url,p.maSource.url,p.offer?.url,p.offer?.note,p.city,p.distanceKm,p.listed,p.delivery?'Oui':'Non',p.trip,p.caution,p.frSource.host,modelOf(p),p.frLimit])
  ]);
};
$('aexport').onclick=()=>csv('AvantageMax-etudiants',[['Nom','Catégorie','Tarif','Unité','Public','Conditions','Réserve','Date du relevé','Source'],...shown.map(p=>[p.nom,p.categorie,p.prix,p.unite,p.eligibilite,p.conditions,p.probleme_connu,p.date_controle,p.source])]);
$('close').onclick=()=>$('detail').close();
$('reset').onclick=()=>{for(const k in defaults)$(k).value=defaults[k];render()};
function options(id,values){for(const s of [...new Set(values)].sort((a,b)=>a.localeCompare(b,'fr')))$(id).add(new Option(s,s))}
async function read(path){const r=await fetch(path,{cache:'no-store'});if(!r.ok)throw Error(path);return r.json()}
function merge(a,b){return [...new Map([...a,...b].map(x=>[x.id,x])).values()]}
async function start(){
let initial,feed;[db,initial,feed]=await Promise.all([read('market.json'),read('avantages.json'),read('veille.json')]);
const updates=Array.isArray(feed.products)?feed.products.filter(p=>p&&p.id&&typeof p.name==='string'&&p.category&&typeof p.seen==='string'&&p.fr>0&&p.ma>0&&[p.fr,p.ma,p.shipping].every(Number.isFinite)&&p.shipping>=0&&Number.isFinite(p.buyerFee??0)&&(p.buyerFee??0)>=0&&(!('maLimit' in p)||(Number.isFinite(p.maLimit)&&p.maLimit>0))&&url(p.frSource?.url)&&url(p.maSource?.url)):[];
products=merge(db.products,updates);perks=merge(initial,Array.isArray(feed.avantages)?feed.avantages.filter(x=>x?.id&&x.nom&&x.categorie&&url(x.source)):[]);
lastUpdate=feed.checked||db.date;$('date').textContent='Dernière recherche du '+date(lastUpdate)+' · Liens directs · Frais connus inclus';
$('ainfo').textContent=perks.length+' offres distinctes · un doublon du catalogue initial retiré';
defaults.rate=feed.rate>0&&Number.isFinite(feed.rate)?feed.rate:db.rate;$('rate').value=defaults.rate;$('exchange').href=url(feed.rateUrl)||db.rateUrl;
const live=products.filter(p=>directSource(p,parisDay())&&calc(p,config()).state==='À étudier');
options('cat',live.map(p=>p.category));
const sites=new Map(live.map(p=>[p.frSource.host,storeName(p)]));
for(const [host,label] of [...sites].sort((a,b)=>a[1].localeCompare(b[1],'fr')))$('site').add(new Option(label,host));options('acat',perks.map(p=>p.categorie));
const t=db.trends;$('period').textContent='Google Trends via Apify · '+t.period;$('trendslink').href=t.url;
for(const s of t.stats.slice().sort((a,b)=>b.avg-a.avg)){let n=el('div',null,'barrow'),track=el('div',null,'track'),b=el('div',null,'bar');b.style.width=s.avg+'%';track.append(b);n.append(el('span',s.term),track,el('b',num(s.avg)),el('small',s.days+' / '+t.total+' jours de données'));$('bars').append(n)}
for(const id of [...Object.keys(defaults),'q'])$(id).addEventListener('input',render);
for(const id of Object.keys(defaults))$(id).addEventListener('change',()=>{$(id).value=config()[id];render()});
for(const id of ['aq','acat','cost'])$(id).addEventListener('input',renderPerks);
const params=new URLSearchParams(location.search),view=params.get('selection'),key=params.get('marche');
market=Object.hasOwn(byMarket,key)?key:({resale:'fr',goal:'best',freeGoal:'free',fr:'fr',both:'both'}[view]||'best');
if(!Object.hasOwn(byMarket,market))market='best';
const zone=params.get('zone');
$('zone').value=view==='shipped'?'livraison':['local','livraison'].includes(zone)?zone:'any';
$('filter').value=['new','all'].includes(view)?view:['goal','freeGoal'].includes(view)?'goal':'all';
for(const id of ['site','etat','sort','cat']){
  const value=id==='etat'&&view==='used'?'occasion':params.get(id);
  if([...$(id).options].some(opt=>opt.value===value))$(id).value=value;
}
for(const [id,m,f] of [['targetOnly','best','goal'],['frOnly','fr','goal'],['bothOnly','both','all'],['twoGoals','both','goal']]){
  $(id).onclick=()=>{$('filter').value=f;choose(m)};
}
for(const id of ['filter','zone','etat','site','cat','sort'])$(id).addEventListener('input',updateView);
for(const btn of document.querySelectorAll('[data-market]'))btn.onclick=()=>choose(btn.dataset.market);
function clearFilters(){
  $('filter').value='all';$('zone').value='any';$('sort').value='variety';
  for(const k of ['cat','q','site','etat'])$(k).value='';
  updateView();
}
$('clear').onclick=clearFilters;
$('allSites').onclick=()=>{market='best';clearFilters()};
window.addEventListener('focus',render);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
render();renderPerks();$('loading').hidden=true;tab();window.addEventListener('hashchange',tab)
}
start().catch(e=>{$('loading').textContent='Impossible de charger le catalogue. Actualise la page ou consulte les données sur GitHub.';console.error(e)});
