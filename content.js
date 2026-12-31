/* คำถาม คำตอบ เฉลย ที่ครูแก้ใน Google Sheet: โหลดมาแทนชุดในเกม ถ้าโหลดไม่ได้ใช้ชุดเดิม */
{
const C=COSMOS, API=/^https:\/\/script\.google\.com\/|^http:\/\/localhost/.test(window.TRAI_API||'')?window.TRAI_API.trim():'', KEY='trai-content';
const s=v=>String(v==null?'':v).trim();
const base={w:C.game3.WAVES.map(w=>w.t.slice()), g:Object.fromEntries(Object.entries(C.game3.GATE).map(([k,v])=>[k,v.q.slice()])), c:C.CASES.slice(), q:C.QS.map(q=>({...q,o:q.o.slice()}))};
const right=(v,n)=>{ const a=Math.floor(Number(v)); return a>=1&&a<=n?a-1:-1; };
function apply(d){
 if(!d) return;
 /* ด่าน 1: รหัสชิ้นส่วน, คำถาม, ตัวเลือก 1-4, ข้อที่ถูก, คำอธิบาย */
 C.QS.forEach((q,i)=>{ const r=(d.q1||[]).find(r=>s(r[0])===q.n), o=r?r.slice(2,6).map(s):[], a=r?right(r[6],4):-1, ok=r&&s(r[1])&&o.every(x=>x)&&a>=0; const src=ok?{q:s(r[1]),o,a,why:s(r[7])}:base.q[i]; q.q=src.q; q.o=src.o.slice(); q.a=src.a; q.why=src.why; });
 /* ด่าน 2: ภูมิ, ชื่อ, เพศ, บันทึกกรรม, ข้อคิด */
 const byName=Object.fromEntries(Object.entries(C.DEST).map(([k,v])=>[v.n,k]));
 const cs=(d.q2||[]).map(r=>({k:byName[s(r[0])],n:s(r[1]),w:s(r[2])==='หญิง'?1:0,q:s(r[3]),t:s(r[4])})).filter(c=>c.k&&c.n&&c.q);
 const list=[]; Object.keys(C.DEST).forEach(k=>{ const mine=cs.filter(c=>c.k===k); list.push(...(mine.length?mine:base.c.filter(c=>c.k===k))); }); C.CASES.splice(0,C.CASES.length,...list);
 /* ด่าน 3 ประตูสวรรค์: ชั้น, คำถาม, ตัวเลือก 1-3, ข้อที่ถูก, คำอธิบาย */
 Object.entries(C.game3.GATE).forEach(([k,g])=>{ const list=(d.gate||[]).filter(r=>s(r[0])===g.n).map(r=>{ const o=r.slice(2,5).map(s), a=right(r[5],3); if(!s(r[1])||!o.every(x=>x)||a<0) return null; return [s(r[1]),[o[a],...o.filter((x,i)=>i!==a)],s(r[6])]; }).filter(Boolean); g.q.splice(0,g.q.length,...(list.length?list:base.g[k])); });
 /* ด่าน 3 ดวงบุญ: ชั้น, ฝ่ายกุศล, ฝ่ายอกุศล, ตัวอย่างดี 2 ช่อง, ตัวอย่างไม่ดี 2 ช่อง */
 C.game3.WAVES.forEach((w,i)=>{ const floor=C.game3.GATE[w.k].n, list=(d.deeds||[]).filter(r=>s(r[0])===floor).map(r=>({g:s(r[1]),b:s(r[2]),y:[s(r[3]),s(r[4])].filter(x=>x),n:[s(r[5]),s(r[6])].filter(x=>x)})).filter(t=>t.g&&t.b&&t.y.length&&t.n.length); w.t.splice(0,w.t.length,...(list.length>=base.w[i].length?list:base.w[i])); });
}
const busy=()=>document.body.classList.contains('playing');
let wait=null; const use=d=>{ if(busy()){ wait=d; return; } wait=null; apply(d); };
new MutationObserver(()=>{ if(wait&&!busy()) use(wait); }).observe(document.body,{attributes:true,attributeFilter:['class']});
try{ use(JSON.parse(localStorage.getItem(KEY))); }catch(e){}
if(API) fetch(API+'?act=content').then(r=>r.json()).then(j=>{ if(!j||!j.ok||!j.content) return; try{ localStorage.setItem(KEY,JSON.stringify(j.content)); }catch(e){} use(j.content); }).catch(()=>{});
C.content={apply};
}
