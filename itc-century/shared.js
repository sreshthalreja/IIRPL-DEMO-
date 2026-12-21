/* Shared demo data and drawings for the Century Saathi prototype (app.html and store.html).
   All dealers, jobbers, prices and balances are fictional demo data. */
(function(){
const KEY='century-saathi-demo-v4';

const AREAS=[
  {a:'Karol Bagh',in:true,x:250,y:62},{a:'Rajouri Garden',in:true,x:170,y:100},{a:'Janakpuri',in:true,x:100,y:195},
  {a:'Tilak Nagar',in:true,x:160,y:160},{a:'Uttam Nagar',in:true,x:60,y:232},{a:'Vikaspuri',in:true,x:75,y:110},
  {a:'Patel Nagar',in:true,x:240,y:150},{a:'Noida Sector 18',in:false,x:410,y:200}
];
const REGION='West Delhi cluster';

function dayStr(off){const d=new Date();d.setDate(d.getDate()-off);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
const fmtD=s=>{const[y,mo,d]=s.split('-').map(Number);return new Date(y,mo-1,d).toLocaleDateString('en-IN',{day:'numeric',month:'short'})};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const P=n=>Math.round(n).toLocaleString('en-IN');
const RS=n=>'₹'+Math.round(n).toLocaleString('en-IN');

/* Century copier range used in the demo (points per ream are placeholders) */
const PRODUCTS=[
  {id:'star',name:'Century Star',sub:'A4 · 70 GSM · 500 sheets',col:'#1d4ed8',col2:'#93c5fd',jp:3,dp:5,sp:1},
  {id:'elanza',name:'Century Elanza',sub:'A4 · 75 GSM · 500 sheets',col:'#0f766e',col2:'#5eead4',jp:4,dp:6,sp:1},
  {id:'wr',name:'White Rose',sub:'A4 · 80 GSM premium · 500 sheets',col:'#9f1239',col2:'#fda4af',jp:6,dp:8,sp:2},
  {id:'green',name:'Century Green',sub:'A4 · 70 GSM eco · 500 sheets',col:'#15803d',col2:'#86efac',jp:3,dp:5,sp:1}
];

/* Rewards catalogue: brand names and prices are illustrative for the demo */
const CATALOG=[
  {id:'k1',img:'img/k1.jpg',cat:'Kitchen',art:'dinner',brand:'Larah by Borosil',name:'Dinner set, 33 pieces',mrp:3290,price:2899,c:'#e0e7ff'},
  {id:'k2',img:'img/k2.jpg',cat:'Kitchen',art:'kettle',brand:'Prestige',name:'Electric kettle, 1.5 litre',mrp:1595,price:1399,c:'#fee2e2'},
  {id:'k3',img:'img/k3.jpg',cat:'Kitchen',art:'mixer',brand:'Bajaj',name:'Mixer grinder and food processor',mrp:3850,price:3399,c:'#fef3c7'},
  {id:'k4',img:'img/k4.jpg',cat:'Kitchen',art:'cooker',brand:'Hawkins',name:'Pressure cooker, 5 litre',mrp:2450,price:2199,c:'#e2e8f0'},
  {id:'k5',img:'img/k5.jpg',cat:'Kitchen',art:'casserole',brand:'Milton',name:'Casserole set of 3',mrp:1299,price:1149,c:'#dcfce7'},
  {id:'h1',img:'img/h1.jpg',cat:'Home',art:'iron',brand:'Philips',name:'Steam iron, 1440 W',mrp:2195,price:1949,c:'#dbeafe'},
  {id:'h2',img:'img/h2.jpg',cat:'Home',art:'bedding',brand:'Bombay Dyeing',name:'Double bedsheet with 2 pillow covers',mrp:1899,price:1649,c:'#fce7f3'},
  {id:'h3',img:'img/h3.jpg',cat:'Home',art:'bedding2',brand:'Spaces',name:'Bedding set with comforter',mrp:3499,price:2999,c:'#ede9fe'},
  {id:'h4',img:'img/h4.jpg',cat:'Home',art:'towel',brand:'Trident',name:'Bath towel set of 4',mrp:999,price:879,c:'#ccfbf1'},
  {id:'e1',img:'img/e1.jpg',cat:'Electronics',art:'phone',brand:'Samsung',name:'Galaxy smartphone, 6 GB / 128 GB',mrp:13999,price:12499,c:'#e0f2fe'},
  {id:'e2',img:'img/e2.jpg',cat:'Electronics',art:'headphones',brand:'boAt',name:'Wireless headphones',mrp:2499,price:2199,c:'#fae8ff'},
  {id:'e3',img:'img/e3.jpg',cat:'Electronics',art:'speaker',brand:'JBL',name:'Portable Bluetooth speaker',mrp:2999,price:2649,c:'#ffedd5'},
  {id:'e4',img:'img/e4.jpg',cat:'Electronics',art:'powerbank',brand:'Xiaomi',name:'Power bank, 10000 mAh',mrp:1499,price:1299,c:'#f1f5f9'},
  {id:'w1',img:'img/w1.jpg',cat:'Watches',art:'smartwatch',brand:'Noise',name:'Smartwatch with calling',mrp:3999,price:3499,c:'#e0e7ff'},
  {id:'w2',img:'img/w2.jpg',cat:'Watches',art:'watch',brand:'Titan',name:'Analogue watch, steel strap',mrp:2995,price:2649,c:'#fef9c3'},
  {id:'w3',img:'img/w3.jpg',cat:'Watches',art:'watch2',brand:'Fastrack',name:'Analogue watch, leather strap',mrp:1995,price:1749,c:'#fee2e2'}
];
const VOUCHERS=[
  {id:'v1',brand:'Amazon Pay',c:'#232f3e',c2:'#ff9900',d:[250,500,1000,2000]},
  {id:'v2',brand:'Flipkart',c:'#2874f0',c2:'#ffe11b',d:[250,500,1000,2000]},
  {id:'v3',brand:'Myntra',c:'#ff3f6c',c2:'#fdd7e0',d:[500,1000,2000]},
  {id:'v4',brand:'BigBasket',c:'#84c225',c2:'#e9f7d4',d:[250,500,1000]},
  {id:'v5',brand:'Swiggy',c:'#fc8019',c2:'#ffe3cc',d:[250,500,1000]},
  {id:'v6',brand:'Mobile recharge',c:'#4b5563',c2:'#e5e7eb',d:[199,299,499]}
];

function seed(){
  const M={};
  const dl=(id,name,owner,area,inR,mob,addr)=>M[id]={id,type:'dealer',name,owner,area,inRegion:inR,mobile:mob,addr,kyc:'verified',ledger:[]};
  const jb=(id,name,owner,area,dealers,mob,addr,kyc)=>M[id]={id,type:'jobber',name,owner,area,inRegion:true,mobile:mob,addr,dealers,kyc:kyc||'verified',ledger:[]};
  dl('D1','Sharma Paper Traders','Rakesh Sharma','Karol Bagh',true,'98110 42xxx','14/2 Arya Samaj Road, Karol Bagh, New Delhi 110005');
  dl('D2','Gupta Stationery Mart','Anil Gupta','Rajouri Garden',true,'98731 18xxx','J-12 Main Market, Rajouri Garden, New Delhi 110027');
  dl('D3','Bansal Paper House','Neeraj Bansal','Janakpuri',true,'99100 65xxx','C-4 District Centre, Janakpuri, New Delhi 110058');
  dl('D4','Arora Paper Co.','Sunil Arora','Noida Sector 18',false,'98990 21xxx','K-31 Sector 18, Noida 201301');
  jb('J1','Ravi Print Point','Ravi Kumar','Tilak Nagar',['D1','D3'],'98184 77xxx','Shop 7, Main Market, Tilak Nagar, New Delhi 110018');
  jb('J2','Shree Ganesh Xerox','Mohit Saini','Uttam Nagar',['D1'],'97173 52xxx','RZ-21 Mohan Garden, Uttam Nagar, New Delhi 110059');
  jb('J3','Om Sai Digital Printers','Pooja Verma','Janakpuri',['D2','D3'],'98715 09xxx','A-2B Pankha Road, Janakpuri, New Delhi 110058');
  jb('J4','New Jyoti Photostat','Imran Khan','Vikaspuri',['D1','D2'],'99536 30xxx','G-118 Vikaspuri, New Delhi 110018');
  jb('J5','Krishna Copy Centre','Deepak Yadav','Patel Nagar',['D1'],'88600 14xxx','2/41 West Patel Nagar, New Delhi 110008','pending');
  let n=1;const tx=()=> 'T'+(1000+n++);
  const add=(id,e)=>M[id].ledger.push(Object.assign({id:tx(),status:'ok'},e));
  ['D1','D2','D3','D4'].forEach((d,i)=>add(d,{date:dayStr(40),kind:'open',desc:'Points brought forward',pts:[182000,61000,96500,45000][i]}));
  ['J1','J2','J3','J4'].forEach((j,i)=>{add(j,{date:dayStr(42),kind:'bonus',desc:'Welcome bonus on KYC',pts:100});add(j,{date:dayStr(35),kind:'open',desc:'Points brought forward',pts:[36200,13400,24800,9900][i]})});
  const hist=[['J1','D1','star',10,2],['J1','D3','wr',10,4],['J1','D1','elanza',1,6],['J2','D1','star',10,3],['J2','D1','green',10,9],['J3','D2','wr',10,1],['J3','D3','star',10,5],['J4','D1','elanza',10,2],['J4','D2','star',10,7],['J1','D1','star',10,12],['J3','D2','green',10,14],['J4','D2','star',1,15]];
  hist.forEach(([j,d,p,r,off])=>{const id=tx();const pr=PRODUCTS.find(x=>x.id===p);
    M[j].ledger.push({id,date:dayStr(off),kind:'scan',reams:r,dealer:d,prod:p,desc:pr.name+(r===10?' carton · 10 reams':' ream'),pts:r*pr.jp,status:'ok'});
    M[d].ledger.push({id,date:dayStr(off),kind:'scan',reams:r,jobber:j,prod:p,desc:M[j].name+' · '+pr.name+' · '+r+(r>1?' reams':' ream'),pts:r*pr.dp,status:'ok'});
  });
  add('J1',{date:dayStr(8),kind:'redeem',desc:'Bank transfer to A/c xx4512',pts:-5000});
  add('D1',{date:dayStr(11),kind:'redeem',desc:'Amazon Pay e-gift card ₹500',pts:-5000});
  const orders=[
    {id:'CS-24817',user:'J1',kind:'gift',date:dayStr(18),items:[{id:'k2',qty:1}],label:'Prestige electric kettle',pts:13990,stage:4,log:[[0,dayStr(18)],[1,dayStr(17)],[2,dayStr(17)],[3,dayStr(16)],[4,dayStr(13)]],pod:'Delivered to Ravi Kumar at the shop · OTP verified · photo on file'},
    {id:'CS-25102',user:'D1',kind:'gift',date:dayStr(4),items:[{id:'w2',qty:1}],label:'Titan analogue watch',pts:26490,stage:3,log:[[0,dayStr(4)],[1,dayStr(3)],[2,dayStr(3)],[3,dayStr(2)]],awb:'DTDC D41827733'},
    {id:'CS-25190',user:'J3',kind:'gift',date:dayStr(1),items:[{id:'h1',qty:1}],label:'Philips steam iron',pts:19490,stage:0,log:[[0,dayStr(1)]]},
    {id:'CS-25201',user:'J4',kind:'voucher',date:dayStr(0),label:'Amazon Pay e-gift card ₹500',pts:5000,stage:0,log:[[0,dayStr(0)]]}
  ];
  add('J1',{date:dayStr(18),kind:'redeem',desc:'Order CS-24817 · Prestige electric kettle',pts:-13990});
  add('D1',{date:dayStr(4),kind:'redeem',desc:'Order CS-25102 · Titan analogue watch',pts:-26490});
  add('J3',{date:dayStr(1),kind:'redeem',desc:'Order CS-25190 · Philips steam iron',pts:-19490});
  add('J4',{date:dayStr(0),kind:'redeem',desc:'Order CS-25201 · Amazon Pay e-gift card ₹500',pts:-5000});
  const notes=[
    {id:'N1',to:'all',date:dayStr(3),ch:'App · SMS · WhatsApp',title:'Double points on White Rose cartons',body:'All of this month, every White Rose carton you scan earns double points for you and your dealer.'},
    {id:'N2',to:'jobbers',date:dayStr(10),ch:'App · WhatsApp',title:'Scan every ream, every time',body:'Each Century ream has a QR code inside the wrapper. Scan it to earn and to help your dealer earn too.'}
  ];
  const tasks=[
    {id:'K1',member:'J5',reason:'KYC pending for 6 days',date:dayStr(1),status:'open'},
    {id:'K2',member:'J2',reason:'No scans in the last 9 days',date:dayStr(0),status:'open'},
    {id:'K3',member:'J1',reason:'Confirm delivery address for order CS-24817',date:dayStr(17),status:'done',outcome:'Address confirmed'}
  ];
  const sales=[{id:'S1',name:'Vikram Mehta',title:'Territory Sales Officer',market:REGION,mobile:'98100 55xxx'}];
  return {v:4,cfg:{val:0.10,welcome:100,min:500,promo:true},products:JSON.parse(JSON.stringify(PRODUCTS)),M,used:['QR-RM-77120','QR-CT-55821'],n:3000,seen:{},orders,notes,tasks,sales,read:{},logged:{},user:'J1'};
}
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===4&&s.M)return s}catch(e){}return seed()}
function save(st){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
const bal=m=>m.ledger.filter(e=>e.status==='ok').reduce((s,e)=>s+e.pts,0);
const held=m=>m.ledger.filter(e=>e.status==='review').reduce((s,e)=>s+e.pts,0);

/* Ream pack drawing: a generic copier-paper ream in the product's colours */
function ream(p,w){w=w||120;const fs=Math.min(8.5,54/(p.name.length*0.62)).toFixed(2);return `<svg viewBox="0 0 120 92" width="${w}" role="img" aria-label="${esc(p.name)} ream">
 <polygon points="10,30 70,14 110,28 50,46" fill="${p.col2}"/>
 <polygon points="10,30 50,46 50,86 10,70" fill="${p.col}"/>
 <polygon points="50,46 110,28 110,68 50,86" fill="#ffffff" stroke="${p.col}" stroke-width="1.5"/>
 <polygon points="50,58 110,40 110,52 50,70" fill="${p.col}"/>
 <text x="56" y="66" transform="skewY(-16.5) translate(0,18)" font-family="Space Grotesk,Arial" font-size="${fs}" font-weight="700" fill="#fff">${esc(p.name.toUpperCase())}</text>
</svg>`}

/* Product illustrations for the rewards store */
function art(k){
 const s='stroke="#1f2937" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
 const d={
  dinner:`<ellipse cx="60" cy="72" rx="44" ry="14" fill="#fff" ${s}/><ellipse cx="60" cy="64" rx="40" ry="12" fill="#fff" ${s}/><ellipse cx="60" cy="56" rx="36" ry="11" fill="#fff" ${s}/><ellipse cx="60" cy="56" rx="20" ry="5.5" fill="#c7d2fe"/><path d="M28 40c0-10 14-18 32-18s32 8 32 18" fill="#fff" ${s}/><path d="M24 40h72" ${s}/><circle cx="60" cy="20" r="4" fill="#6366f1"/>`,
  kettle:`<path d="M34 86h52l-6-52H40z" fill="#ef4444" ${s}/><path d="M40 34c2-10 10-14 20-14s18 4 20 14" fill="#fca5a5" ${s}/><path d="M86 44c12 0 14 26 0 30" fill="none" ${s}/><path d="M34 46l-14-10" ${s}/><rect x="30" y="86" width="60" height="8" rx="3" fill="#374151"/><rect x="54" y="48" width="12" height="20" rx="3" fill="#fff" opacity=".6"/>`,
  mixer:`<rect x="30" y="66" width="60" height="26" rx="6" fill="#f59e0b" ${s}/><path d="M40 66l4-40h32l4 40z" fill="#fef3c7" ${s}/><rect x="40" y="18" width="40" height="10" rx="3" fill="#374151"/><circle cx="60" cy="79" r="6" fill="#fff" ${s}/><path d="M80 38h10v18H80" fill="none" ${s}/>`,
  cooker:`<path d="M24 52h72v24a14 14 0 0 1-14 14H38a14 14 0 0 1-14-14z" fill="#cbd5e1" ${s}/><path d="M26 52c4-12 18-18 34-18s30 6 34 18z" fill="#e2e8f0" ${s}/><rect x="52" y="22" width="16" height="12" rx="3" fill="#111827"/><path d="M96 46h18" stroke="#111827" stroke-width="7" stroke-linecap="round"/>`,
  casserole:`<ellipse cx="60" cy="68" rx="42" ry="10" fill="#22c55e" ${s}/><path d="M18 52v16c0 6 19 10 42 10s42-4 42-10V52" fill="#4ade80" ${s}/><ellipse cx="60" cy="52" rx="42" ry="10" fill="#bbf7d0" ${s}/><rect x="50" y="34" width="20" height="8" rx="3" fill="#166534"/>`,
  iron:`<path d="M18 78h84c0-24-18-40-50-40H40c-10 0-18 8-22 40z" fill="#3b82f6" ${s}/><path d="M44 38c2-12 12-16 22-16h18c8 0 12 6 12 16" fill="none" ${s}/><rect x="14" y="78" width="92" height="10" rx="4" fill="#cbd5e1" ${s}/><circle cx="74" cy="58" r="5" fill="#fff"/>`,
  bedding:`<rect x="12" y="50" width="96" height="36" rx="6" fill="#f472b6" ${s}/><rect x="18" y="34" width="38" height="20" rx="8" fill="#fff" ${s}/><rect x="62" y="34" width="38" height="20" rx="8" fill="#fff" ${s}/><path d="M12 66h96" stroke="#fff" stroke-width="3"/><path d="M12 76h96" stroke="#fbcfe8" stroke-width="3"/>`,
  bedding2:`<rect x="10" y="44" width="100" height="44" rx="8" fill="#a78bfa" ${s}/><path d="M10 60c20 8 40-8 60 0s30 8 40 0" fill="none" stroke="#ede9fe" stroke-width="4"/><rect x="18" y="28" width="36" height="20" rx="8" fill="#fff" ${s}/><rect x="66" y="28" width="36" height="20" rx="8" fill="#fff" ${s}/>`,
  towel:`<rect x="20" y="58" width="80" height="14" rx="4" fill="#2dd4bf" ${s}/><rect x="24" y="44" width="72" height="14" rx="4" fill="#99f6e4" ${s}/><rect x="28" y="30" width="64" height="14" rx="4" fill="#14b8a6" ${s}/><rect x="16" y="72" width="88" height="16" rx="4" fill="#5eead4" ${s}/>`,
  phone:`<rect x="38" y="10" width="44" height="80" rx="9" fill="#111827" ${s}/><rect x="42" y="18" width="36" height="62" rx="4" fill="#38bdf8"/><circle cx="60" cy="85" r="2.5" fill="#fff"/><path d="M48 40l10 10 14-18" stroke="#fff" stroke-width="3" fill="none"/>`,
  headphones:`<path d="M26 66V54a34 34 0 0 1 68 0v12" fill="none" stroke="#1f2937" stroke-width="7" stroke-linecap="round"/><rect x="18" y="58" width="20" height="30" rx="8" fill="#c026d3" ${s}/><rect x="82" y="58" width="20" height="30" rx="8" fill="#c026d3" ${s}/>`,
  speaker:`<rect x="22" y="30" width="76" height="52" rx="18" fill="#f97316" ${s}/><circle cx="46" cy="56" r="13" fill="#7c2d12"/><circle cx="46" cy="56" r="5" fill="#fdba74"/><circle cx="78" cy="56" r="9" fill="#7c2d12"/><path d="M40 30v-8h40v8" fill="none" ${s}/>`,
  powerbank:`<rect x="36" y="14" width="48" height="76" rx="10" fill="#475569" ${s}/><rect x="46" y="26" width="28" height="10" rx="2" fill="#a3e635"/><path d="M62 52l-8 14h10l-6 12" stroke="#facc15" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  smartwatch:`<rect x="46" y="8" width="28" height="24" rx="4" fill="#4338ca"/><rect x="46" y="72" width="28" height="24" rx="4" fill="#4338ca"/><rect x="36" y="28" width="48" height="48" rx="12" fill="#111827" ${s}/><rect x="42" y="34" width="36" height="36" rx="7" fill="#22d3ee"/><text x="60" y="57" text-anchor="middle" font-family="Arial" font-weight="700" font-size="12" fill="#0f172a">9:41</text>`,
  watch:`<rect x="48" y="6" width="24" height="26" rx="4" fill="#9ca3af" ${s}/><rect x="48" y="72" width="24" height="26" rx="4" fill="#9ca3af" ${s}/><circle cx="60" cy="52" r="24" fill="#fde68a" ${s}/><circle cx="60" cy="52" r="18" fill="#fff"/><path d="M60 52V40M60 52l9 5" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/>`,
  watch2:`<rect x="48" y="6" width="24" height="26" rx="4" fill="#92400e" ${s}/><rect x="48" y="72" width="24" height="26" rx="4" fill="#92400e" ${s}/><circle cx="60" cy="52" r="24" fill="#111827" ${s}/><circle cx="60" cy="52" r="18" fill="#fecaca"/><path d="M60 52V40M60 52l-9 6" stroke="#111827" stroke-width="3" stroke-linecap="round"/>`
 };
 return `<svg viewBox="0 0 120 100" role="img" aria-hidden="true">${d[k]||''}</svg>`;
}
function voucherArt(v,amt){return `<svg viewBox="0 0 160 100" role="img" aria-label="${esc(v.brand)} e-gift card">
 <rect width="160" height="100" rx="12" fill="${v.c}"/><circle cx="140" cy="-6" r="48" fill="${v.c2}" opacity=".35"/><circle cx="10" cy="108" r="40" fill="${v.c2}" opacity=".25"/>
 <text x="14" y="34" font-family="Space Grotesk,Arial" font-weight="700" font-size="17" fill="#fff">${esc(v.brand)}</text>
 <text x="14" y="52" font-family="Inter,Arial" font-size="10" fill="#fff" opacity=".85">E-gift card</text>
 ${amt?`<text x="14" y="86" font-family="Space Grotesk,Arial" font-weight="700" font-size="22" fill="#fff">₹${amt}</text>`:''}</svg>`}

const STAGES={gift:['Requested','Address confirmed','Verified','Dispatched','Delivered'],voucher:['Requested','Verified','Code sent'],bank:['Requested','Verified','Paid']};
const inbox=(st,m)=>st.notes.filter(n=>n.to==='all'||n.to===m.id||(n.to==='jobbers'&&m.type==='jobber')||(n.to==='dealers'&&m.type==='dealer'));
window.CS={KEY,STAGES,inbox,AREAS,REGION,dayStr,fmtD,esc,P,RS,seed,load,save,bal,held,ream,art,voucherArt,CATALOG,VOUCHERS};
})();
