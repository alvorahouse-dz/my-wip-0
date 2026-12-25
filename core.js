/* بيانات المتجر: نسخة تجريبية تحفظ في المتصفح (localStorage). لاحقاً تُستبدل بـ Firebase */
const DB={get(k,d){try{const v=JSON.parse(localStorage.getItem('alv_'+k));return v==null?d:v}catch(e){return d}},set(k,v){localStorage.setItem('alv_'+k,JSON.stringify(v))}};
const CATS={women:{ar:'ملابس نساء',en:'Women'},girls:{ar:'ملابس بنات',en:'Girls'},furniture:{ar:'صالونات وأثاث',en:'Furniture'},curtains:{ar:'ستائر وديكور',en:'Curtains & decor'},tailoring:{ar:'خياطة حسب الطلب',en:'Tailoring'}};
const API_URL='https://script.google.com/macros/s/AKfycbzbTgetjj0IG1J9cSafEMqd3SKT7LKD2PX8JWo9xdb7wfhOUoe4xCH5CJNZNjoQ3AVW/exec'; /* رابط Apps Script */
async function sendOrder(o){if(!API_URL)return false;try{const r=await fetch(API_URL,{method:'POST',body:JSON.stringify(o),signal:AbortSignal.timeout(15000)});return(await r.json()).ok===true}catch(e){return false}}
const CAT=window.CATALOG||{};
const unitPrice=(p,q)=>p.wprice&&q>=7?p.wprice:p.price;
const SEED_S={name:'Alvora House',phone:'0780681679',wa:'213780681679',email:'alvorahouse@gmail.com',fb:'https://www.facebook.com/share/1QoiWsyVjq/',ig:'https://www.instagram.com/alvorahousedz',tt:'https://www.tiktok.com/@alvora.house.dz',bar:'توصيل لجميع الولايات الـ 69 · الدفع عند الاستلام'};
const SEED_P=[
{id:'p1',cat:'women',price:6500,old:0,active:1,sizes:['S','M','L','XL'],name:{ar:'فستان سهرة أحمر بأكتاف كشكشة',en:'Red evening dress with ruffle sleeves'},desc:{ar:'قصة حورية البحر أنيقة وأكتاف بكشكشة ناعمة، لإطلالة راقية في السهرات والمناسبات.',en:'Elegant mermaid cut with soft ruffled sleeves, made for evenings and occasions.'},colors:[{n:{ar:'أحمر',en:'Red'},img:['red-dress-1.jpg','red-dress-2.jpg']}]},
{id:'p2',cat:'women',price:5500,old:0,active:1,sizes:['S','M','L','XL'],name:{ar:'فستان قطيفة بدانتيل على الكتف',en:'Velvet dress with lace shoulder'},desc:{ar:'قطيفة ناعمة بقصة حورية البحر وأكمام دانتيل مزهّر، متوفر بالأحمر الداكن (بوردو) والأسود.',en:'Soft velvet mermaid dress with floral lace sleeves, in burgundy and black.'},colors:[{n:{ar:'بوردو',en:'Burgundy'},img:['vel-burgundy.jpg']},{n:{ar:'أسود',en:'Black'},img:['vel-black.jpg']}]},
{id:'p3',cat:'women',price:4500,old:0,active:1,sizes:['S','M','L','XL','XXL'],name:{ar:'بيجامة منزلية قطيفة بوردو',en:'Burgundy velvet lounge set'},desc:{ar:'طقم قطيفة ناعم: بلوزة بأكمام دانتيل وسروال واسع، دفء وأناقة للبيت وللنوم.',en:'Soft velvet set: lace-sleeve top and wide-leg pants, warm and elegant for home.'},colors:[{n:{ar:'بوردو',en:'Burgundy'},img:['pyj-1.jpg','pyj-2.jpg']}]}];
const settings=()=>({...SEED_S,...CAT.settings,...DB.get('settings',{})});
const products=()=>DB.get('products',CAT.products||SEED_P);
const orders=()=>DB.get('orders',[]);
const delivery=()=>{const o=DB.get('delivery',null)||CAT.delivery;return window.WILAYAS.map(w=>{const x=o&&o[w.c];return x?{...w,...x}:w})};
const fmt=n=>Number(n).toLocaleString('en-US')+' دج';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* المزامنة بين الأجهزة */
const PUB=['products','settings','delivery'],PRIV=['stock','expenses','orders','seen'];
const rawSet=(k,v)=>localStorage.setItem('alv_'+k,JSON.stringify(v));
const apply=(keys,d)=>keys.forEach(k=>d&&d[k]!=null?rawSet(k,d[k]):localStorage.removeItem('alv_'+k));
const note=m=>{const b=document.createElement('div');b.textContent=m;b.style.cssText='position:fixed;bottom:12px;left:12px;z-index:999;background:#08221A;color:#E8CB84;padding:8px 14px;border-radius:8px';document.body.appendChild(b);setTimeout(()=>b.remove(),3500)};
if(API_URL&&/admin/i.test(location.pathname)){
let ready=false,timer,dirty=false;
const pick=keys=>Object.fromEntries(keys.map(k=>[k,DB.get(k,null)]));
const push=async()=>{try{const r=await(await fetch(API_URL,{method:'POST',body:JSON.stringify({type:'save',key:DB.get('key',''),catalog:{...pick(PUB),products:products()},priv:pick(PRIV)})})).json();if(!r.ok)throw 0;rawSet('rt',r.t);if(r.products)rawSet('products',r.products);dirty=false;note('تم النشر لكل الأجهزة ✓')}catch(e){note('لم يُحفظ على الإنترنت! تحقق من الاتصال')}};
const pull=async()=>{const k=DB.get('key','');if(!k||dirty||document.querySelector('#pf'))return;try{const r=await(await fetch(API_URL+'?state=1&key='+encodeURIComponent(k))).json();if(!r.ok)return;ready=true;
if(!r.catalog.t){if(localStorage.getItem('alv_products'))await push();return}
if(r.catalog.t!==DB.get('rt',0)&&!dirty){apply(PUB,r.catalog.data);apply(PRIV,r.priv.data);rawSet('rt',r.catalog.t);location.reload()}}catch(e){}};
DB.set=(k,v)=>{rawSet(k,v);if(k==='key'){setTimeout(pull,0);return}if(ready&&(PUB.includes(k)||PRIV.includes(k))){dirty=true;clearTimeout(timer);timer=setTimeout(push,1500)}};
addEventListener('load',pull);setInterval(()=>dirty?push():pull(),20000);
}else if(API_URL){
fetch(API_URL+'?catalog=1').then(r=>r.json()).then(r=>{if(r.ok&&r.t&&r.t!==DB.get('ct',0)){apply(PUB,r.data);rawSet('ct',r.t);location.reload()}}).catch(()=>{});
}
