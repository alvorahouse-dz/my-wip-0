/* بيانات المتجر: نسخة تجريبية تحفظ في المتصفح (localStorage). لاحقاً تُستبدل بـ Firebase */
const DB={get(k,d){try{const v=JSON.parse(localStorage.getItem('alv_'+k));return v==null?d:v}catch(e){return d}},set(k,v){localStorage.setItem('alv_'+k,JSON.stringify(v))}};
const CATS={women:{ar:'ملابس نساء',en:'Women'},girls:{ar:'ملابس بنات',en:'Girls'},furniture:{ar:'صالونات وأثاث',en:'Furniture'},curtains:{ar:'ستائر وديكور',en:'Curtains & decor'},tailoring:{ar:'خياطة حسب الطلب',en:'Tailoring'}};
const API_URL='https://script.google.com/macros/s/AKfycbw0pDSX3r6OT2HAeT4ZiOaimi8p9-iUrqXZFjypEFaew4VJOlrBB2bzllPSFrNQE-cQiQ/exec'; /* الصق رابط Apps Script بين الفاصلتين */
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
