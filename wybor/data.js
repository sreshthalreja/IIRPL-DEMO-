/* Sample data shared by the chat demo and the panel. Nothing here is live and nothing is sent anywhere. */
const KEY='wyborDemo2', CMD='wyborDemoCmd';
const PROD={
  ac:{n:'1.5T 3 Star Inverter Split AC',s:'split ACs',A:34000,B:35000,D:36200},
  wm:{n:'7.5 kg Washing Machine',s:'washing machines',A:14000,B:14400,D:15000},
  tv:{n:'43 inch Smart LED TV',s:'smart TVs',A:18000,B:18500,D:19200},
  kit:{n:'AC installation kit',s:'installation kits',A:900,B:900,D:950,no:1},
  fan:{n:'Ceiling fan (other brand)',s:'other-brand fans',A:1500,B:1500,D:1500,no:1}
};
const RATE={d:{ac:340,wm:120,tv:160},r:{ac:200,wm:70,tv:90}};
const SLAB={d:{t:15,b:1000},r:{t:5,b:300}};
const P={
  d1:{k:'d',role:'Distributor',name:'Sharma Electronics',who:'Rakesh Sharma',ji:'Rakesh ji',city:'Noida',state:'Uttar Pradesh',reg:'Region A',col:'A',gst:'09AAAAA0000A1Z5',addr:'Shop 12, Sector 18 Market, Noida 201301',ph:'+91 98XXX XX204',seller:'Wybor',sgst:'09BBBBB0000B1Z4'},
  d2:{k:'d',role:'Distributor',name:'Kaveri Electronics',who:'Suresh Kumar',ji:'Suresh ji',city:'Chennai',state:'Tamil Nadu',reg:'Region B',col:'B',gst:'33AAAAA0000A1Z3',addr:'48, Anna Salai, Chennai 600002',ph:'+91 94XXX XX871',seller:'Wybor',sgst:'09BBBBB0000B1Z4'},
  r1:{k:'r',role:'Dealer',name:'Gupta TV Centre',who:'Amit Gupta',ji:'Amit ji',city:'Ghaziabad',state:'Uttar Pradesh',reg:'Region A',col:'D',gst:'09CCCCC0000C1Z2',addr:'7, Main Market, Raj Nagar, Ghaziabad 201002',seller:'Sharma Electronics',sgst:'09AAAAA0000A1Z5',ph:'+91 98XXX XX318'},
  n1:{k:'d',role:'Distributor',neu:1,name:'Mahesh Home Appliances',who:'Mahesh Verma',ji:'Mahesh ji',city:'Bareilly',pin:'243001',state:'Uttar Pradesh',reg:'Region A',col:'A',gst:'09DDDDD0000D1Z8',addr:'Bareilly, Uttar Pradesh 243001',seller:'Wybor',sgst:'09BBBBB0000B1Z4',ph:'+91 97XXX XX560'}
};
/* State list for the registration form. Region mapping is illustrative. */
const STATES={'Andhra Pradesh':37,'Assam':18,'Bihar':10,'Chhattisgarh':22,'Delhi':'07','Gujarat':24,'Haryana':'06','Himachal Pradesh':'02','Jammu and Kashmir':'01','Jharkhand':20,'Karnataka':29,'Kerala':32,'Madhya Pradesh':23,'Maharashtra':27,'Odisha':21,'Punjab':'03','Rajasthan':'08','Tamil Nadu':33,'Telangana':36,'Uttar Pradesh':'09'},SOUTH=['Andhra Pradesh','Karnataka','Kerala','Tamil Nadu','Telangana'];
const INV={
  d:[{no:'WB-1042',date:'14 Dec 2026',lines:[['ac',12],['wm',10]]},{no:'WB-1077',date:'19 Dec 2026',lines:[['ac',5],['tv',4],['kit',5]]},{no:'WB-1081',date:'20 Dec 2026',lines:[['wm',6]],blur:1}],
  r:[{no:'SE/318',date:'15 Dec 2026',lines:[['ac',3],['wm',2]]},{no:'SE/342',date:'19 Dec 2026',lines:[['ac',2],['tv',3],['fan',4]]},{no:'SE/347',date:'20 Dec 2026',lines:[['wm',2]],blur:1}]
};
const GIFTS=[
  {id:'processor',n:'Food processor',c:'Home',p:3000,d:'Bowl, blades and lid. Delivered to your shop.'},
  {id:'cooker',n:'Pressure cooker',c:'Home',p:1500,d:'Stainless steel, 5 litre.'},
  {id:'iron',n:'Steam iron',c:'Home',p:900,d:'Lightweight, with steam control.'},
  {id:'towels',n:'Bath towel set',c:'Home',p:500,d:'Set of five cotton towels.'},
  {id:'dinner',n:'Dinner set',c:'Home',p:2600,d:'Printed ceramic set for six.'},
  {id:'headphones',n:'Wireless headphones',c:'Electronics',p:2400,d:'Over-ear, with a carry pouch.'},
  {id:'powerbank',n:'Power bank',c:'Electronics',p:1200,d:'10,000 mAh with USB-C charging.'},
  {id:'watch',n:'Leather strap watch',c:'Lifestyle',p:9000,d:'Analogue watch in a gift box.'}
];
const nf=n=>Number(n).toLocaleString('en-IN'), rs=n=>'₹'+nf(n);
const ptsOf=(inv,k)=>inv.lines.reduce((a,[p,q])=>a+(RATE[k][p]||0)*q,0);
const fresh=(persona='d1',lang='en')=>({persona,lang,joined:false,reg:false,pend:false,form:{},prof:null,pts:0,acs:0,slab:false,claims:[],orders:[],ledger:[],log:[]});
const partner=S=>({...P[S.persona],...(S.prof||{})});
function save(S){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function load(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}}

/* Draws the sample invoice as a photo. hl:true adds the reading boxes. */
function invoiceSVG(inv,p,hl){
  let y=330,sub=0,rows='',boxes='';
  inv.lines.forEach(([c,q],i)=>{const x=PROD[c],r=x[p.col],a=r*q;sub+=a;
    rows+=`<text x="62" y="${y}">${i+1}</text><text x="92" y="${y}">${x.n}</text><text x="378" y="${y}" text-anchor="end">${q}</text><text x="458" y="${y}" text-anchor="end">${nf(r)}</text><text x="548" y="${y}" text-anchor="end">${nf(a)}</text><line x1="52" x2="556" y1="${y+16}" y2="${y+16}" stroke="#d5d8e0"/>`;
    boxes+=`<rect class="hb" style="--i:${i+4}" x="84" y="${y-22}" width="302" height="32" rx="5"/>`;y+=44});
  const gst=Math.round(sub*.18),id='b'+Math.random().toString(36).slice(2,7);
  const box=(i,x,y,w,h)=>`<rect class="hb" style="--i:${i}" x="${x}" y="${y}" width="${w}" height="${h}" rx="5"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 608 780" preserveAspectRatio="xMidYMin slice" font-family="Arial,Helvetica,sans-serif" role="img" aria-label="Sample invoice ${inv.no}">
<defs><linearGradient id="${id}w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8d6748"/><stop offset=".5" stop-color="#a47a57"/><stop offset="1" stop-color="#6f4e35"/></linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2b2118" stop-opacity=".2"/></linearGradient><filter id="${id}f"><feGaussianBlur stdDeviation="${inv.blur?4.6:0}"/></filter><filter id="${id}d" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="6" dy="12" stdDeviation="10" flood-opacity=".45"/></filter></defs>
<rect width="608" height="780" fill="url(#${id}w)"/><path d="M0 120H608M0 290H608M0 470H608M0 640H608" stroke="#5e412b" stroke-opacity=".45" stroke-width="3"/>
<g transform="rotate(${inv.blur?-5:-1.2} 304 390)" ${inv.blur?`filter="url(#${id}f)"`:''}><rect x="30" y="34" width="548" height="712" fill="#fdfdfb" filter="url(#${id}d)"/>
<text x="52" y="86" font-size="27" font-weight="700" fill="#221a47">${p.seller}</text><text x="52" y="108" font-size="12.5" fill="#555">GSTIN ${p.sgst}</text>
<text x="556" y="80" font-size="17" font-weight="700" text-anchor="end" fill="#222">TAX INVOICE</text><text x="556" y="104" font-size="14" text-anchor="end" fill="#222">No. ${inv.no}</text><text x="556" y="124" font-size="14" text-anchor="end" fill="#222">Date ${inv.date}</text>
<line x1="52" x2="556" y1="146" y2="146" stroke="#221a47" stroke-width="2.5"/>
<text x="52" y="174" font-size="12" fill="#777">BILL TO</text><text x="52" y="198" font-size="18" font-weight="700" fill="#222">${p.name}</text><text x="52" y="219" font-size="13" fill="#444">${p.addr}</text><text x="52" y="239" font-size="13" fill="#444">GSTIN ${p.gst}</text>
<rect x="52" y="266" width="504" height="34" fill="#e8ebf3"/><g font-size="12.5" font-weight="700" fill="#333"><text x="62" y="288">#</text><text x="92" y="288">Description</text><text x="378" y="288" text-anchor="end">Qty</text><text x="458" y="288" text-anchor="end">Rate</text><text x="548" y="288" text-anchor="end">Amount</text></g>
<g font-size="14" fill="#222">${rows}<text x="458" y="${y+16}" text-anchor="end" fill="#555">Taxable value</text><text x="548" y="${y+16}" text-anchor="end">${nf(sub)}</text><text x="458" y="${y+42}" text-anchor="end" fill="#555">GST 18%</text><text x="548" y="${y+42}" text-anchor="end">${nf(gst)}</text><text x="458" y="${y+74}" text-anchor="end" font-weight="700" font-size="16">Total</text><text x="548" y="${y+74}" text-anchor="end" font-weight="700" font-size="16">${nf(sub+gst)}</text></g>
<text x="304" y="640" font-size="52" font-weight="700" fill="#221a47" fill-opacity=".09" text-anchor="middle" transform="rotate(-14 304 620)">SAMPLE INVOICE</text>
<text x="52" y="716" font-size="12" fill="#777">Sample created for a demo. Not a real invoice.</text>
${hl?`<g fill="none" stroke="#12a37f" stroke-width="3">${box(0,44,60,240,54)+box(1,434,88,130,44)+box(2,44,180,330,68)+boxes}</g>`:''}</g>
<rect width="608" height="780" fill="url(#${id}s)"/></svg>`}
