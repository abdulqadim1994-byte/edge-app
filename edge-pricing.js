(() => {
const rows = [
  {
    "name": "Plumbing & sanitary",
    "rate": 175,
    "unit": "first hour",
    "policy": ""
  },
  {
    "name": "Electrical & lighting",
    "rate": 175,
    "unit": "first hour",
    "policy": ""
  },
  {
    "name": "Painting touch-up",
    "rate": 180,
    "unit": "first hour",
    "policy": ""
  },
  {
    "name": "AC maintenance",
    "rate": 175,
    "unit": "first hour",
    "policy": ""
  },
  {
    "name": "AC general servicing",
    "rate": 250,
    "unit": "unit",
    "policy": ""
  },
  {
    "name": "Carpentry & joinery",
    "rate": 175,
    "unit": "first hour",
    "policy": ""
  },
  {
    "name": "Tiles minor repair",
    "rate": 220,
    "unit": "first 2 hours",
    "policy": ""
  },
  {
    "name": "Gypsum minor repair",
    "rate": 180,
    "unit": "first hour",
    "policy": ""
  },
  {
    "name": "TV wall mounting",
    "rate": 180,
    "unit": "TV",
    "policy": ""
  },
  {
    "name": "Curtain fixing",
    "rate": 150,
    "unit": "windows",
    "policy": "",
    "additional": 75
  },
  {
    "name": "Painting & decoration",
    "rate": 25,
    "unit": "m²",
    "policy": "above50"
  },
  {
    "name": "Floor tile installation",
    "rate": 25,
    "unit": "m²",
    "policy": "above50"
  },
  {
    "name": "Wall tile installation",
    "rate": 30,
    "unit": "m²",
    "policy": "above50"
  },
  {
    "name": "Standard epoxy",
    "rate": 30,
    "unit": "m²",
    "policy": "above50"
  },
  {
    "name": "Self-leveling epoxy",
    "rate": 50,
    "unit": "m²",
    "policy": "above50"
  },
  {
    "name": "Floor grinding (additional)",
    "rate": 20,
    "unit": "m²",
    "policy": "above50"
  },
  {
    "name": "Microcement wall",
    "rate": 40,
    "unit": "m²",
    "policy": "above50"
  },
  {
    "name": "Microcement floor",
    "rate": 50,
    "unit": "m²",
    "policy": "above50"
  },
  {
    "name": "Microcement wet area",
    "rate": 60,
    "unit": "m²",
    "policy": "above50"
  },
  {
    "name": "Wall panel & cladding",
    "rate": 70,
    "unit": "m²",
    "policy": "max25"
  },
  {
    "name": "Parquet / vinyl / PVC",
    "rate": 25,
    "unit": "m²",
    "policy": "exact50"
  },
  {
    "name": "Normal gypsum ceiling",
    "rate": 45,
    "unit": "m²",
    "policy": "above50"
  },
  {
    "name": "Cement-based waterproofing",
    "rate": 20,
    "unit": "m²",
    "policy": "above50"
  },
  {
    "name": "Bitumen membrane waterproofing",
    "rate": 30,
    "unit": "m²",
    "policy": "above50"
  },
  {
    "name": "PU waterproofing",
    "rate": 25,
    "unit": "m²",
    "policy": "above50"
  },
  {
    "name": "Interlock installation",
    "rate": 25,
    "unit": "m²",
    "policy": "above50"
  },
  {
    "name": "Plaster work",
    "rate": 25,
    "unit": "m²",
    "policy": "above50"
  },
  {
    "name": "Landscaping",
    "rate": null,
    "unit": "quote",
    "policy": ""
  },
  {
    "name": "Parking shade",
    "rate": null,
    "unit": "quote",
    "policy": ""
  },
  {
    "name": "Tabook block work",
    "rate": null,
    "unit": "quote",
    "policy": ""
  },
  {
    "name": "Major electrical work",
    "rate": null,
    "unit": "quote",
    "policy": ""
  },
  {
    "name": "Major plumbing work",
    "rate": null,
    "unit": "quote",
    "policy": ""
  },
  {
    "name": "Custom carpentry",
    "rate": null,
    "unit": "quote",
    "policy": ""
  },
  {
    "name": "Major renovation & repair",
    "rate": null,
    "unit": "quote",
    "policy": ""
  },
  {
    "name": "Major swimming pool repairs",
    "rate": null,
    "unit": "quote",
    "policy": ""
  },
  {
    "name": "Photo frame installation",
    "rate": null,
    "unit": "pending",
    "policy": ""
  },
  {
    "name": "Pool cleaning / monthly maintenance",
    "rate": null,
    "unit": "pending",
    "policy": ""
  },
  {
    "name": "Kerbstone",
    "rate": null,
    "unit": "pending",
    "policy": ""
  },
  {
    "name": "Old interlock relaying",
    "rate": null,
    "unit": "pending",
    "policy": ""
  },
  {
    "name": "Cleaning services",
    "rate": null,
    "unit": "unavailable",
    "policy": ""
  }
];
const groups = {
  "Plumbing & Sanitary": [
    0,
    31
  ],
  "Electrical & Lighting": [
    1,
    30
  ],
  "Painting & Decoration": [
    2,
    10
  ],
  "AC & Ventilation": [
    3,
    4
  ],
  "Carpentry & Joinery": [
    5,
    32
  ],
  "TV Installation": [
    8
  ],
  "Curtain Installation": [
    9
  ],
  "Photo Frame Installation": [
    35
  ],
  "Renovation & Remodeling": [
    33
  ],
  "Design & Planning": [],
  "Interior Fit-Out": [],
  "Gypsum & Ceiling": [
    7,
    21
  ],
  "Tile & Marble Works": [
    6,
    11,
    12
  ],
  "Parquet Flooring": [
    20
  ],
  "Epoxy Flooring": [
    13,
    14,
    15
  ],
  "Microcement Finish": [
    16,
    17,
    18
  ],
  "Wall Panel & Cladding": [
    19
  ],
  "Blockwork & Masonry": [
    29
  ],
  "Plastering": [
    26
  ],
  "Waterproofing": [
    22,
    23,
    24
  ],
  "Outdoor & Fabrication": [],
  "Landscaping": [
    27
  ],
  "Swimming Pool": [
    34,
    36
  ],
  "Parking Shade": [
    28
  ],
  "Interlock & Paving": [
    25,
    38
  ],
  "Kerbstone Works": [
    37
  ],
  "Specialized & General Maintenance": [],
  "Cleaning Services": [
    39
  ]
};
/* EDGE service pricing: shared by the home dialog and the direct pricing page. */
(() => {
'use strict';
const defaults = Object.freeze(rows.map(row => Object.freeze({...row})));
const scopes = {
  'Plumbing & sanitary': ['Tap or shattaf replacement', 'Minor accessible leak repair', 'Toilet flush adjustment or fault diagnosis'],
  'Electrical & lighting': ['Switch or socket replacement', 'Standard light fitting replacement', 'Electrical fault diagnosis'],
  'Painting touch-up': ['Small scuffs and marks on walls', 'Localised paint touch-up', 'Minor surface preparation for touch-up'],
  'AC maintenance': ['Cooling fault diagnosis', 'AC drain inspection', 'Ventilation fan and basic operation checks'],
  'Carpentry & joinery': ['Door alignment', 'Cabinet hinge adjustment or replacement', 'Drawer adjustment'],
  'Tiles minor repair': ['Inspection of loose or damaged tiles', 'Small accessible tile or grout repairs', 'Localised regrouting or resealing'],
  'Gypsum minor repair': ['Small accessible cracks or holes', 'Localised patching and surface preparation', 'Inspection of minor gypsum damage']
};
const cash = n => new Intl.NumberFormat('en-AE',{minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
const roundMoney = n => Math.round((n + Number.EPSILON) * 100) / 100;
const isHourly = r => /^first /.test(r.unit);
const includedHours = r => r.unit === 'first 2 hours' ? 2 : 1;
const positive = n => Number.isFinite(n) && n > 0;
const discount = area => area <= 50 ? 0 : area <= 100 ? (area-50)*0.0008 : Math.min(0.20, 0.04+(area-100)*0.0004);
const hasGroup = name => Object.prototype.hasOwnProperty.call(groups,name);
function estimate(r,n) {
  if(!r || r.rate === null) return {kind:'quote'};
  if(!positive(n) || (r.unit !== 'm²' && !Number.isInteger(n))) return {kind:'invalid'};
  if(r.unit === 'm²'){
    if(n>500)return {kind:'large'};
    const d=discount(n), adjusted=r.rate*(1-d);
    const total=roundMoney(adjusted*n);
    return {kind:'area',d,adjusted,total,savings:roundMoney(r.rate*n-total)};
  }
  if(isHourly(r)){
    const extra=Math.max(0,n-includedHours(r));
    return {kind:'hourly',total:roundMoney(r.rate+50*extra),extra};
  }
  return {kind:'quantity',total:roundMoney(r.unit==='windows'?r.rate+(n-1)*r.additional:r.rate*n)};
}
const styles = `
#edgePricing{border:1px solid #eadde2;border-radius:20px;padding:0;width:min(460px,calc(100% - 24px));max-height:88vh;max-height:88dvh;overflow:auto;box-shadow:0 18px 60px #27101e40;background:#fff;color:#30252a}
#edgePricing::backdrop{background:#21151dc2}
#edgePricing .edge-pricing-widget{padding:20px}
#services .edge-price-button{margin-top:6px;background:white;color:#650b26;border:1px solid #650b26}
.edge-pricing-widget{box-sizing:border-box;font:15px/1.45 Arial,sans-serif;color:#30252a;text-align:start}
.edge-pricing-widget *{box-sizing:border-box}
.edge-pricing-widget .ep-header{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:16px}
.edge-pricing-widget h2{font-size:21px;line-height:1.2;color:#650b26;margin:4px 0}
.edge-pricing-widget .ep-eyebrow{font-size:11px;font-weight:bold;letter-spacing:1px;color:#82636f}
.edge-pricing-widget .ep-close{flex:0 0 36px;width:36px;height:36px;padding:0;font-size:24px;background:#f5edef;color:#650b26;border:0;border-radius:50%;cursor:pointer}
.edge-pricing-widget label{display:block;font-weight:600;font-size:13px;margin:12px 0 5px}
.edge-pricing-widget select,.edge-pricing-widget input{display:block;width:100%;padding:11px 12px;border:1px solid #d8cbd0;border-radius:9px;font:inherit;color:#30252a;background:white;min-height:44px}
.edge-pricing-widget .ep-ann{font-size:12px;color:#66545d;line-height:1.45;margin:6px 0}
.edge-pricing-widget .ep-result{background:#f8f1f4;border:1px solid #eadbe2;border-radius:14px;padding:14px;margin:14px 0}
.edge-pricing-widget .ep-row{display:flex;justify-content:space-between;gap:12px;font-size:13px;padding:3px 0;align-items:baseline}
.edge-pricing-widget .ep-row span:last-child{font-weight:600;text-align:end;white-space:nowrap}
.edge-pricing-widget .ep-total{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding-top:10px;margin-top:8px;border-top:1px solid #dfccd5;font-size:13px;color:#650b26;font-weight:700}
.edge-pricing-widget .ep-total strong{font-size:23px;letter-spacing:-.4px;white-space:nowrap}
.edge-pricing-widget .ep-savings{color:#267044;font-weight:bold}
.edge-pricing-widget .ep-scope{padding:13px 14px;border:1px solid #eadbe2;border-radius:12px;margin-bottom:10px;background:white}
.edge-pricing-widget .ep-scope strong{display:block;color:#650b26;font-size:14px}
.edge-pricing-widget .ep-scope ul{margin:7px 0 5px;padding-inline-start:19px;font-size:13px}
.edge-pricing-widget .ep-scope li{margin:3px 0}
.edge-pricing-widget .ep-scope p{font-size:12px;color:#66545d;margin:6px 0 0}
.edge-pricing-widget .ep-extra{margin-top:9px;padding-top:9px;border-top:1px solid #eadbe2;font-weight:700;color:#650b26;font-size:14px}
.edge-pricing-widget .ep-action{margin-top:12px;display:block;background:#650b26;color:white;border:0;border-radius:9px;width:100%;padding:12px;font:600 15px Arial;cursor:pointer;min-height:44px}
.edge-pricing-widget .ep-notes{margin:10px 0 0;font-size:11px;line-height:1.45;color:#66545d}
.edge-pricing-widget .ep-status{font-size:11px;line-height:1.4;color:#82636f;margin:5px 0 0}
.edge-pricing-widget [hidden]{display:none!important}
.edge-pricing-widget :focus-visible{outline:2px solid #650b26;outline-offset:2px}
@media(max-width:380px){#edgePricing .edge-pricing-widget{padding:15px}.edge-pricing-widget h2{font-size:19px}.edge-pricing-widget .ep-total strong{font-size:20px}}
`;
const style=document.createElement('style');style.textContent=styles;document.head.append(style);
function make(tag,cls,content){const el=document.createElement(tag);if(cls)el.className=cls;if(content!==undefined)el.textContent=content;return el}
function mount(host,{name='',onBook,onClose}={}){
  host.classList.add('edge-pricing-widget');
  host.replaceChildren();
  const head=make('div','ep-header'), heading=make('div');
  heading.append(make('div','ep-eyebrow','EDGE · SERVICE PRICING'));
  const title=make('h2','',name||'Service pricing');title.id='edgePriceTitle';heading.append(title);head.append(heading);
  if(onClose){const close=make('button','ep-close','×');close.type='button';close.setAttribute('aria-label','Close pricing');close.onclick=onClose;head.append(close)}
  const serviceBox=make('div'), label=make('label','','Service type'), select=make('select');label.htmlFor='edgePriceService';select.id='edgePriceService';serviceBox.append(label,select);
  const qtyBox=make('div'), qtyLabel=make('label','','Area (m²)'), qty=make('input');qtyLabel.htmlFor='edgePriceQty';qty.id='edgePriceQty';qty.type='number';qty.inputMode='decimal';qty.autocomplete='off';
  const discountNote=make('p','ep-ann','Automatic discount applies to areas over 50 m².');qtyBox.append(qtyLabel,qty,discountNote);
  const result=make('div','ep-result');result.setAttribute('aria-live','polite');
  const scope=make('div','ep-scope'), specific=make('p','ep-ann');
  const action=make('button','ep-action','Book a Free Site Visit');action.type='button';
  const notes=make('p','ep-notes','Labour only. Materials and additional work excluded. Final price subject to confirmation.');
  const status=make('p','ep-status','Checking current rates…');status.setAttribute('role','status');
  host.append(head,serviceBox,qtyBox,result,scope,specific,action,notes,status);
  let activeRows=defaults.map(r=>({...r}));
  const selected=hasGroup(name)?groups[name]:defaults.map((_,i)=>i);
  for(const i of selected)select.add(new Option(activeRows[i].name,i));
  if(!selected.length)select.add(new Option('Custom quotation','custom'));
  serviceBox.hidden=selected.length<2;
  if(selected.length===1&&name!==activeRows[selected[0]].name){title.textContent=name}
  const getRow=()=>selected.length?activeRows[Number(select.value)]:null;
  function line(label,value,cls=''){const row=make('div','ep-row '+cls);row.append(make('span','',label),make('span','',value));result.append(row)}
  function total(amount){const row=make('div','ep-total');row.append(make('span','','Estimated total'),make('strong','','AED '+cash(amount)));result.append(row)}
  function render(){
    const r=getRow(),n=Number(qty.value),area=r?.unit==='m²',hourly=r&&isHourly(r),variable=!!r&&r.rate!==null;
    qtyBox.hidden=!variable;discountNote.hidden=!area;
    qtyLabel.textContent=area?'Area (m²)':hourly?'Estimated hours':r?.unit==='windows'?'Number of windows':r?.unit==='TV'?'Number of TVs':'Number of units';
    result.replaceChildren();scope.replaceChildren();scope.hidden=true;specific.textContent='';specific.hidden=true;action.hidden=r?.unit==='unavailable';action.textContent='Book a Free Site Visit';notes.hidden=!variable;status.hidden=!variable;
    if(!variable){
      result.append(make('strong','',r?.unit==='unavailable'?'Temporarily unavailable':r?.unit==='pending'?'Price on request':'Site visit & quotation required'));
      action.textContent='Request a Free Quotation';return
    }
    if(hourly){
      scope.hidden=false;
      scope.append(make('strong','',includedHours(r)===2?'First 2 hours — included work examples':'First hour — included work examples'));
      const ul=make('ul');for(const example of scopes[r.name]||[])ul.append(make('li','',example));scope.append(ul);
      scope.append(make('p','','One technician; standard access. Work completed depends on the fault and time available. Parts and materials are extra.'));
      scope.append(make('div','ep-extra','Additional hour: AED 50'));
      if(r.name==='Painting touch-up')specific.textContent='Touch-up charge credited against an accepted quotation for the same work.';
    }
    if(r.name==='Interlock installation')specific.textContent='Rate may vary by paver size.';
    if(r.name==='Floor grinding (additional)')specific.textContent='Additional work; charged separately from the epoxy finish.';
    if(r.unit==='TV')specific.textContent='TV bracket excluded.';
    if(r.unit==='windows')specific.textContent='Standard windows only; rods and tracks excluded.';
    specific.hidden=!specific.textContent;
    const e=estimate(r,n);
    if(e.kind==='invalid'){result.append(make('strong','','Enter a valid '+(area?'area':hourly?'number of hours':'quantity')+'.'));return}
    if(e.kind==='large'){result.append(make('strong','','Special quotation required'),make('p','ep-ann','For areas over 500 m².'));action.textContent='Request a Free Quotation';return}
    if(e.kind==='area'){
      line('Base rate','AED '+cash(r.rate)+' / m²');
      line('Discount',(e.d*100).toFixed(2)+'%');
      line('Adjusted rate','AED '+cash(e.adjusted)+' / m²');
      if(e.savings>0)line('You save','AED '+cash(e.savings),'ep-savings');
    }else if(e.kind==='hourly'){
      line(includedHours(r)===2?'First 2 hours':'First hour','AED '+cash(r.rate));
      line('Additional hour','AED 50.00');
      if(e.extra)line(e.extra+' additional hour'+(e.extra===1?'':'s'),'AED '+cash(e.extra*50));
    }else if(r.unit==='windows'){
      line('First window','AED '+cash(r.rate));line('Each additional window','AED '+cash(r.additional));
    }else line('Rate per '+r.unit,'AED '+cash(r.rate));
    total(e.total);
  }
  function reset(){const r=getRow();qty.min=r?.unit==='m²'?'0.01':'1';qty.step=r?.unit==='m²'?'any':'1';qty.inputMode=r?.unit==='m²'?'decimal':'numeric';qty.value=r&&isHourly(r)?includedHours(r):1;render()}
  select.onchange=reset;qty.oninput=render;
  action.onclick=()=>{
    const chosen=hasGroup(name)?name:Object.keys(groups).find(key=>groups[key].includes(Number(select.value)))||'';
    onBook?.(chosen);
  };
  reset();
  return {applyRates(data, message){
    activeRows=defaults.map(r=>{const v=data?.[r.name];return {...r,...(r.rate!==null&&positive(v?.rate)?{rate:v.rate}:{}),...(r.unit==='windows'&&positive(v?.additional)?{additional:v.additional}:{})}});
    status.textContent=message;render();
  }};
}
async function fetchRates(){
  const timeout = new Promise((_,reject)=>setTimeout(()=>reject(new Error('Rate check timed out')),7000));
  try{
    return await Promise.race([timeout,(async()=>{
      const [appModule,firestoreModule,authModule]=await Promise.all([
        import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'),
        import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js'),
        import('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js')
      ]);
      const app=appModule.getApps().find(a=>a.name==='[DEFAULT]')||appModule.initializeApp({apiKey:'AIzaSyD0VhTFLw2ibsZ19cHVz1okKxKc1i_seSE',authDomain:'edge-app-c98e5.firebaseapp.com',projectId:'edge-app-c98e5',storageBucket:'edge-app-c98e5.firebasestorage.app',messagingSenderId:'497795650243',appId:'1:497795650243:web:da981e66fd90382de4c876'});
      await authModule.getAuth(app).authStateReady();
      const snap=await firestoreModule.getDocFromServer(firestoreModule.doc(firestoreModule.getFirestore(app),'pricing','current'));
      if(!snap.exists())return {rates:{},message:'Standard rates shown. Confirm with EDGE.'};
      return {rates:snap.data().rates||{},message:'Confirm your final price with EDGE.'};
    })()]);
  }catch{return {rates:{},message:'Current rates could not be verified. Confirm with EDGE.'}}
}
function open(name){
  const d=document.getElementById('edgePricing');
  if(!d||typeof d.showModal!=='function'){location.href='./pricing.html?service='+encodeURIComponent(name);return}
  const instance=mount(d,{name,onClose:()=>d.close(),onBook:service=>{d.close();window.book(service)}});
  if(!d.open)d.showModal();
  fetchRates().then(({rates,message})=>instance.applyRates(rates,message));
}
window.edgePrice=open;
const page=document.getElementById('edgePricingPage');
if(page){
  const name=new URLSearchParams(location.search).get('service')||'';
  const instance=mount(page,{name,onBook:service=>{if(parent!==window){parent.postMessage({type:'edgeQuote',service},location.origin)}else location.href='./index.html?book='+encodeURIComponent(service)}});
  fetchRates().then(({rates,message})=>instance.applyRates(rates,message));
}
const dialog=document.getElementById('edgePricing');
if(dialog){
  dialog.addEventListener('click',e=>{if(e.target===dialog&&e.clientX>=0){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
  const bookName=new URLSearchParams(location.search).get('book');
  if(bookName!==null&&(bookName===''||hasGroup(bookName))&&typeof window.book==='function')window.book(bookName);
}
})();
})();
