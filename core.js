/* بيانات المتجر: نسخة تجريبية تحفظ في المتصفح (localStorage). لاحقاً تُستبدل بـ Firebase */
const DB={get(k,d){try{const v=JSON.parse(localStorage.getItem('alv_'+k));return v==null?d:v}catch(e){return d}},set(k,v){localStorage.setItem('alv_'+k,JSON.stringify(v))}};
const CATS={women:{ar:'ملابس نساء',en:'Women'},girls:{ar:'ملابس بنات',en:'Girls'},furniture:{ar:'صالونات وأثاث',en:'Furniture'},curtains:{ar:'ستائر وديكور',en:'Curtains & decor'},tailoring:{ar:'خياطة حسب الطلب',en:'Tailoring'}};
const SEED_S={name:'Alvora House',phone:'0780681679',wa:'213780681679',email:'alvorahouse@gmail.com',fb:'https://www.facebook.com/share/1QoiWsyVjq/',ig:'https://www.instagram.com/alvorahousedz',tt:'https://www.tiktok.com/@alvora.house.dz',bar:'توصيل لجميع الولايات الـ 69 · الدفع عند الاستلام'};
const SEED_P=[
{id:'p1',cat:'women',price:6500,old:0,active:1,sizes:['S','M','L','XL'],name:{ar:'فستان سهرة أحمر بأكتاف كشكشة',en:'Red evening dress with ruffle sleeves'},desc:{ar:'قصة حورية البحر أنيقة وأكتاف بكشكشة ناعمة، لإطلالة راقية في السهرات والمناسبات.',en:'Elegant mermaid cut with soft ruffled sleeves, made for evenings and occasions.'},colors:[{n:{ar:'أحمر',en:'Red'},img:['red-dress-1.jpg','red-dress-2.jpg']}]},
{id:'p2',cat:'women',price:5500,old:0,active:1,sizes:['S','M','L','XL'],name:{ar:'فستان قطيفة بدانتيل على الكتف',en:'Velvet dress with lace shoulder'},desc:{ar:'قطيفة ناعمة بقصة حورية البحر وأكمام دانتيل مزهّر، متوفر بالأحمر الداكن (بوردو) والأسود.',en:'Soft velvet mermaid dress with floral lace sleeves, in burgundy and black.'},colors:[{n:{ar:'بوردو',en:'Burgundy'},img:['vel-burgundy.jpg']},{n:{ar:'أسود',en:'Black'},img:['vel-black.jpg']}]},
{id:'p3',cat:'women',price:4500,old:0,active:1,sizes:['S','M','L','XL','XXL'],name:{ar:'بيجامة منزلية قطيفة بوردو',en:'Burgundy velvet lounge set'},desc:{ar:'طقم قطيفة ناعم: بلوزة بأكمام دانتيل وسروال واسع، دفء وأناقة للبيت وللنوم.',en:'Soft velvet set: lace-sleeve top and wide-leg pants, warm and elegant for home.'},colors:[{n:{ar:'بوردو',en:'Burgundy'},img:['pyj-1.jpg','pyj-2.jpg']}]}];
const settings=()=>({...SEED_S,...DB.get('settings',{})});
const products=()=>DB.get('products',SEED_P);
const orders=()=>DB.get('orders',[]);
const delivery=()=>{const o=DB.get('delivery',null);return window.WILAYAS.map(w=>{const x=o&&o[w.c];return x?{...w,...x}:w})};
const fmt=n=>Number(n).toLocaleString('en-US')+' دج';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ===== Firebase: يعمل فقط إذا ملأت firebase-config.js، وإلا تبقى النسخة التجريبية ===== */
const FB={on:false,cache:{}};
(function(){const c=window.FIREBASE_CONFIG;if(!c||!c.apiKey||typeof firebase==='undefined')return;
 firebase.initializeApp(c);const db=firebase.firestore();FB.on=true;FB.db=db;FB.au=firebase.auth();
 const K=['products','settings','delivery'],loc=DB.get.bind(DB),locset=DB.set.bind(DB),er=e=>console.error(e);
 DB.get=(k,d)=>{if(k==='orders')return FB.cache.orders||d;if(K.includes(k))return FB.cache[k]??d;return loc(k,d)};
 DB.set=(k,v)=>{if(k==='orders'){const old=FB.cache.orders||[],oi=new Map(old.map(o=>[o.id,o])),ni=new Set(v.map(o=>o.id));
   v.forEach(o=>{const p=oi.get(o.id);if(!p)db.collection('orders').doc(o.id).set(o).catch(er);else if(p.status!==o.status)db.collection('orders').doc(o.id).update({status:o.status}).catch(er)});
   old.forEach(o=>{if(!ni.has(o.id))db.collection('orders').doc(o.id).delete().catch(er)});FB.cache.orders=v;return}
  if(K.includes(k)){FB.cache[k]=v;db.collection('kv').doc(k).set({v:JSON.stringify(v)}).catch(er);return}locset(k,v)};
 db.collection('kv').onSnapshot(s=>{s.forEach(d=>{try{FB.cache[d.id]=JSON.parse(d.data().v)}catch(e){}});window.onData&&window.onData()},er);
 FB.watchOrders=()=>db.collection('orders').orderBy('ts','desc').onSnapshot(s=>{FB.cache.orders=s.docs.map(d=>d.data());window.onData&&window.onData()},er);
})();
