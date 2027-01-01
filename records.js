/* ข้อมูลผู้เล่น บันทึกคะแนน ลีดเดอร์บอร์ด และเกียรติบัตร */
{
const C=COSMOS,{el}=C.gk,$=C.$,API=/^https:\/\/script\.google\.com\/|^http:\/\/localhost/.test(window.TRAI_API||'')?TRAI_API.trim():'', NM=['','แกนจักรวาล','พิพากษากรรม','บินเก็บบุญ'], FULL=300;
const mem={}, get=(k,d)=>{ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return mem[k]||d; } }, put=(k,v)=>{ mem[k]=v; try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };
/* แสดงข้อความโดยไม่ให้วลีสั้นขาดกลาง */
const p=(t,c='')=>C.wrapTo(t,el('p',c)), keyOf=m=>[m.room,m.no,m.name.replace(/\s+/g,' ')].join('|');
const DEV=get('trai-dev','')||(()=>{ const d=Math.random().toString(36).slice(2)+Date.now().toString(36); put('trai-dev',d); return d; })();
let me=get('trai-me',null), skip=false, last=null;
const recs=()=>get('trai-rec',{}), mine=()=>me?(recs()[keyOf(me)]||{s:{}}):{s:{}}, sum=s=>[1,2,3].reduce((a,i)=>a+(s[i]||0),0), done=()=>[1,2,3].every(i=>mine().s[i]!==undefined);
/* ---------- กล่องข้อความ ---------- */
const hall=$('hall'), hp=$('hp'); let back=null; const show=(...n)=>{ if(!hall.classList.contains('on')) back=document.activeElement; hp.className=''; hp.textContent=''; hp.append(...n); hall.classList.add('on'); hall.scrollTop=0; }, close=()=>{ hall.classList.remove('on'); if(back&&back.focus) back.focus(); };
addEventListener('keydown',e=>{ if(e.key==='Escape'&&hall.classList.contains('on')) close(); }); hall.addEventListener('pointerdown',e=>{ if(e.target===hall&&!hp.querySelector('input')) close(); });
const btn=(t,f,c='')=>{ const b=el('button',c,t); b.type='button'; b.onclick=f; return b; }, row=(...b)=>{ const d=el('div','hb'); d.append(...b.filter(Boolean)); return d; };
function paint(){ $('mName').textContent=me?me.name:'ใส่ชื่อผู้เล่น'; $('mName').title=me?'เปลี่ยนผู้เล่น':'ใส่ชื่อผู้เล่น'; }
/* ---------- ลงชื่อ ---------- */
function sign(next){ const n=el('input'),r=el('select'),o=el('input'),e=el('p','err'); n.maxLength=60; n.placeholder='เช่น นางสาวใจดี เรียนเก่ง'; n.autocomplete='off'; r.append(new Option('เลือกห้อง','')); for(let i=1;i<=9;i++) r.append(new Option('ม.6/'+i,'ม.6/'+i)); o.inputMode='numeric'; o.maxLength=2; o.placeholder='เช่น 12'; if(me){ n.value=me.name; r.value=me.room; o.value=me.no; }
 const L=(t,x)=>{ const l=el('label','',t); l.append(x); return l; }, two=el('div','hr'); two.append(L('ห้อง',r),L('เลขที่',o));
 const ok=()=>{ const nm=n.value.trim().replace(/\s+/g,' '),no=+o.value; if(nm.length<4||!nm.includes(' ')){ e.textContent='กรอกชื่อและนามสกุลจริง'; n.focus(); return; } if(!r.value){ e.textContent='เลือกห้องก่อน'; r.focus(); return; } if(!(no>=1&&no<=60)){ e.textContent='กรอกเลขที่เป็นตัวเลข'; o.focus(); return; } me={name:nm,room:r.value,no:String(no)}; skip=false; put('trai-me',me); paint(); close(); if(next) next(); };
 for(const x of [n,o]) x.onkeydown=k=>{ if(k.key==='Enter') ok(); };
 show(el('h2','',me?'เปลี่ยนผู้เล่น':'ลงชื่อก่อนเริ่มเล่น'),p('ชื่อนี้ใช้บันทึกคะแนนและพิมพ์บนเกียรติบัตร กรุณาตรวจตัวสะกดให้ถูกต้อง'),L('ชื่อ-สกุล',n),two,e,row(btn(next?'บันทึกและเริ่มเล่น':'บันทึก',ok,'go'),next?btn('เล่นโดยไม่บันทึกคะแนน',()=>{ skip=true; close(); next(); }):btn('ปิด',close))); setTimeout(()=>n.focus(),60); }
/* ถามชื่อครั้งแรกที่กดเล่น */
for(const id of ['start','start2','start3']){ const b=$(id), go=b.onclick; b.onclick=()=>{ if(me||skip) go(); else sign(go); }; }
/* ---------- ส่งคะแนน: ถ้าเน็ตหลุดจะเก็บไว้ส่งใหม่เอง ---------- */
async function call(body,q=''){ const c=new AbortController(),t=setTimeout(()=>c.abort(),40000); try{ const r=await fetch(API+q,body?{method:'POST',body:JSON.stringify(body),signal:c.signal}:{signal:c.signal}), j=JSON.parse(await r.text()); if(!j||!j.ok) throw Object.assign(new Error(j&&j.error||'ระบบไม่ตอบกลับ'),{said:1}); return j; } finally{ clearTimeout(t); } }
let busy=false; const stat=t=>{ const e=document.querySelector('#qc .rst'); if(e) C.wrapTo(t,e); };
async function flush(){ if(!API||busy) return; busy=true; let q; while((q=get('trai-queue',[])).length){ const it=q[0]; if(last===it.id) stat('กำลังส่งคะแนนให้ครู'); let drop=true; try{ await call(it); if(last===it.id) stat('ส่งคะแนนให้ครูแล้ว'); }catch(e){ drop=!!e.said&&/ข้อมูลไม่ครบ/.test(e.message); if(last===it.id) stat(drop?'ส่งคะแนนไม่สำเร็จ: '+e.message:'ยังส่งคะแนนไม่ได้ เกมเก็บไว้แล้วและจะส่งใหม่เอง'); } if(!drop) break; put('trai-queue',get('trai-queue',[]).filter(x=>x.id!==it.id)); } busy=false; }
addEventListener('online',flush); setInterval(()=>{ if(!document.hidden&&get('trai-queue',[]).length) flush(); },45000);
/* ---------- จบด่าน ---------- */
C.result=(stage,score,max,cls)=>{ const pct=Math.max(0,Math.min(100,Math.round(score/max*100))), box=el('div','res'); $('qc').append(box); if(cls){ box.append(p('แบบเล่นทั้งห้องไม่บันทึกคะแนนรายคน')); return; }
 if(!me){ box.append(p('รอบนี้ยังไม่ได้ลงชื่อ จึงไม่ได้บันทึกคะแนน'),row(btn('ลงชื่อและบันทึกคะแนนรอบนี้',()=>sign(()=>{ box.remove(); C.result(stage,score,max,cls); }),'go2'))); return; }
 const a=recs(),k=keyOf(me),d=a[k]||{n:me.name,r:me.room,no:me.no,s:{}}, old=d.s[stage]; d.s[stage]=Math.max(old===undefined?-1:old,pct); d.t=Date.now(); d.av=C.getAvatar(); a[k]=d; put('trai-rec',a);
 last=Date.now().toString(36)+Math.random().toString(36).slice(2,8); if(API) put('trai-queue',[...get('trai-queue',[]),{act:'save',id:last,dev:DEV,name:me.name,room:me.room,no:me.no,stage,score,max,avatar:C.AV[C.getAvatar()][0]}].slice(-60));
 const g=el('div','s3b'); [1,2,3].forEach(i=>{ const s=el('span'); s.append(el('b','',d.s[i]===undefined?'–':String(d.s[i])),'ด่าน '+i); g.append(s); }); const miss=[1,2,3].filter(i=>d.s[i]===undefined);
 box.append(p('คะแนนดีที่สุดของ'+me.name+' รวม '+sum(d.s)+' จาก '+FULL),g,el('p','rst',''),miss.length?p('เล่นด่าน '+miss.join(' และ ')+' ให้จบ เพื่อรับเกียรติบัตร'):'',row(done()&&btn('รับเกียรติบัตร',cert,'go2'),btn('ลีดเดอร์บอร์ด',()=>board()))); stat(API?'กำลังส่งคะแนนให้ครู':'บันทึกคะแนนในเครื่องนี้แล้ว'); flush(); };
/* ---------- ลีดเดอร์บอร์ด ---------- */
const short=n=>{ const w=n.replace(/^(นางสาว|นาย|เด็กชาย|เด็กหญิง|ด\.ช\.|ด\.ญ\.|น\.ส\.)\s*/,'').split(' '); return w[0]+(w[1]?' '+(w[1].match(/[ก-ฮA-Za-z]/)||[''])[0]+'.':''); };
let bt=0; async function board(room=''){ const id=++bt, sel=el('select'), out=el('div'); sel.append(new Option('ทุกห้อง','')); for(let i=1;i<=9;i++) sel.append(new Option('ม.6/'+i,'ม.6/'+i)); sel.value=room; sel.onchange=()=>board(sel.value); sel.setAttribute('aria-label','เลือกห้อง');
 show(el('h2','','ลีดเดอร์บอร์ด จักรวาลไตรภูมิ'),p('ด่านละ 100 คะแนน รวม '+FULL+' นับคะแนนที่ดีที่สุดของแต่ละด่าน'+(API?'':' · แสดงเฉพาะผู้เล่นในเครื่องนี้')),sel,out,row(done()&&btn('รับเกียรติบัตร',cert,'go'),API?btn('โหลดใหม่',()=>board(sel.value)):null,btn('ปิด',close))); out.append(p('กำลังโหลดอันดับ'));
 let L; try{ if(API){ await flush(); L=(await call(null,'?act=board&room='+encodeURIComponent(room)+'&t='+Date.now())).rows; } else L=Object.values(recs()).filter(d=>!room||d.r===room).map(d=>({n:short(d.n),r:d.r,no:d.no,s:[1,2,3].map(i=>d.s[i]===undefined?null:d.s[i]),t:sum(d.s),w:d.t})).sort((a,b)=>b.t-a.t||a.w-b.w); }catch(e){ if(id===bt) out.replaceChildren(p('โหลดอันดับไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วกดโหลดใหม่')); return; }
 if(id!==bt) return; if(!L.length){ out.replaceChildren(p('ยังไม่มีคะแนน เล่นจบด่านแรกแล้วชื่อจะขึ้นที่นี่')); return; }
 const t=el('table','lbt'), h=el('tr'); [['','r'],['ชื่อ','l'],['ด่าน 1','hm'],['ด่าน 2','hm'],['ด่าน 3','hm'],['รวม','']].forEach(([x,c])=>h.append(el('th',c,x))); t.append(h); let rk=0,pv=null; L.forEach((d,i)=>{ if(d.t!==pv){ rk=i+1; pv=d.t; } const r=el('tr',(rk<4?'t'+rk:'')+(me&&d.r===me.room&&String(d.no)===me.no&&d.n===short(me.name)?' mine':'')), n=el('td','l',d.n); n.append(el('small','',d.r+' เลขที่ '+d.no)); r.append(el('td','r',String(rk)),n,...d.s.map(x=>el('td','hm',x===null?'–':String(x))),el('td','tt',String(d.t))); t.append(r); }); out.replaceChildren(t); const m=t.querySelector('.mine'); if(m&&L.length>8) m.scrollIntoView({block:'center'}); }
/* ---------- เกียรติบัตร ---------- */
const img=s=>new Promise(r=>{ const i=new Image(); i.onload=()=>r(i); i.onerror=()=>r(null); i.src=s; });
/* แบบเกียรติบัตร: พื้นหลัง สีตัวอักษร และประโยคประจำแบบ */
const STYLE=[
 {t:'ป่าหิมพานต์',bg:'certbg1.jpg',ink:'#17382a',name:'#0e4238',soft:'#33503f',g:[.5,.28],more:'ได้รู้จักป่าหิมพานต์และไตรภูมิพระร่วงอย่างสนุกและเข้าใจ'},
 {t:'เขาพระสุเมรุ',bg:'certbg2.jpg',ink:'#1b2a5a',name:'#14286e',soft:'#2f416e',g:[.8,.55],more:'ท่องเขาพระสุเมรุและเรียนรู้ไตรภูมิพระร่วงอย่างเข้าใจ'},
 {t:'วิมานสวรรค์',bg:'certbg3.jpg',ink:'#3a2a12',name:'#14305c',soft:'#5a451f',g:[.5,.28],more:'ได้เรียนรู้วรรณคดีเรื่องไตรภูมิพระร่วงอย่างสนุกและเข้าใจ'}];
/* ลิงก์ดูตัวอย่างสำหรับครู: เติม ?cert ท้ายลิงก์เกม ใช้ชื่อและคะแนนสมมติ ไม่บันทึกอะไร */
const DEMO=new URLSearchParams(location.search).has('cert'), SAMPLE={name:'นางสาวตัวอย่าง ใจดี',room:'ม.6/1',no:'12'};
async function draw(kind,demo){ const K=STYLE[kind],W=1754,H=1240,X=877,c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d'),A=window.CERT_ART||{},d=demo?{s:{1:90,2:85,3:95}}:mine(),who=demo?SAMPLE:me;
 await Promise.all([['400 94px Chonburi','เกียรติบัตร'],['700 80px Charm','ก1'],['500 40px Mitr','ก1'],['600 40px Mitr','ก1'],['400 40px Sarabun','ก1'],['600 40px Sarabun','ก1']].map(f=>document.fonts.load(...f).catch(()=>0)));
 const [logo,sg,av,bg]=await Promise.all([img(A.logo),img(A.sign),img(AVATAR_IMG[C.getAvatar()]),img(K.bg)]);
 if(bg) x.drawImage(bg,0,0,W,H); else { x.fillStyle='#fbf3df'; x.fillRect(0,0,W,H); }
 /* แสงนวลหลังข้อความ */ x.save(); x.translate(X,560); x.scale(1,.86); const g=x.createRadialGradient(0,0,180,0,0,600); g.addColorStop(0,'rgba(255,252,238,'+K.g[0]+')'); g.addColorStop(.6,'rgba(255,252,238,'+K.g[1]+')'); g.addColorStop(1,'rgba(255,252,238,0)'); x.fillStyle=g; x.fillRect(-700,-700,1400,1400); x.restore();
 const tx=(t,X0,y,f,cl,mx=860,halo=10)=>{ x.save(); x.textAlign='center'; x.font=f; const w=x.measureText(t).width; if(w>mx) x.font=f.replace(/(\d+)px/,(_,n)=>Math.floor(n*mx/w)+'px'); x.shadowColor='rgba(255,253,240,.95)'; x.shadowBlur=halo; x.fillStyle=cl; x.fillText(t,X0,y); if(halo) x.fillText(t,X0,y); x.restore(); };
 if(logo){ x.beginPath(); x.arc(X,127,62,0,7); x.fillStyle='#fffdf8'; x.fill(); const h=112,w=h*logo.width/logo.height; x.drawImage(logo,X-w/2,71,w,h); }
 tx('โรงเรียนกระทุ่มแบน "วิเศษสมุทคุณ"',X,250,'600 33px Sarabun, sans-serif',K.ink);
 const gr=x.createLinearGradient(0,300,0,430); gr.addColorStop(0,'#d9ab45'); gr.addColorStop(.5,'#a87916'); gr.addColorStop(1,'#744f06');
 x.save(); x.textAlign='center'; x.font='400 128px Chonburi, serif'; x.lineJoin='round'; x.shadowColor='rgba(90,60,0,.35)'; x.shadowBlur=8; x.shadowOffsetY=5; x.strokeStyle='#fff8e2'; x.lineWidth=9; x.strokeText('เกียรติบัตร',X,408); x.shadowColor='transparent'; x.fillStyle=gr; x.fillText('เกียรติบัตร',X,408); x.restore();
 x.fillStyle='rgba(176,134,40,.8)'; x.fillRect(X-270,445,248,2); x.fillRect(X+22,445,248,2); for(const [dx,r] of [[0,10],[-17,4],[17,4]]){ x.beginPath(); x.moveTo(X+dx,446-r); x.lineTo(X+dx+r,446); x.lineTo(X+dx,446+r); x.lineTo(X+dx-r,446); x.fill(); }
 tx('ขอชื่นชม',X,516,'700 40px Charm, cursive',K.soft);
 tx(who.name,X,620,'700 84px Charm, cursive',K.name,820,16);
 x.fillStyle='rgba(176,134,40,.75)'; x.fillRect(X-320,645,640,2);
 tx('ชั้น '+who.room+'  เลขที่ '+who.no,X,692,'600 33px Sarabun, sans-serif',K.ink);
 tx('ผ่านภารกิจ “จักรวาลไตรภูมิ” ครบทั้ง 3 ด่าน',X,757,'600 37px Sarabun, sans-serif',K.ink);
 tx(K.more,X,806,'600 31px Sarabun, sans-serif',K.ink);
 const T=sum(d.s); [1,2,3].forEach((i,n)=>{ const p=X+(n-1)*245; tx(String(d.s[i]),p,903,'400 56px Chonburi, serif','#8a6210',200,0); tx(NM[i],p,940,'600 25px Sarabun, sans-serif','#4d3a17',200,0); x.fillStyle='rgba(166,126,44,.45)'; if(n) x.fillRect(p-123,860,2,88); });
 x.fillStyle='rgba(166,126,44,.45)'; x.fillRect(X-370,964,740,2);
 tx('รวม '+T+' จาก '+FULL+' คะแนน'+(T>=240?'  ·  ระดับดีเยี่ยม':T>=180?'  ·  ระดับดี':''),X,1004,'600 31px Mitr, sans-serif','#5e4004',700,0);
 /* ลายเซ็น วันที่ */ const glow=(cx,cy,rx,ry)=>{ x.save(); x.translate(cx,cy); x.scale(rx/100,ry/100); const q=x.createRadialGradient(0,0,40,0,0,100); q.addColorStop(0,'rgba(255,253,244,.92)'); q.addColorStop(1,'rgba(255,253,244,0)'); x.fillStyle=q; x.fillRect(-100,-100,200,200); x.restore(); };
 glow(1440,1075,300,170); glow(877,1170,330,56);
 if(sg){ const h=96; x.drawImage(sg,1440-h*.5,986,h*sg.width/sg.height,h); }
 x.fillStyle='rgba(150,120,60,.8)'; x.fillRect(1270,1079,340,2);
 tx('ครูอาจารี ชูสุวรรณ',1440,1118,'600 31px Mitr, sans-serif',K.ink,400,0); tx('ผู้สอนวิชาภาษาไทย ม.6',1440,1150,'400 24px Sarabun, sans-serif',K.soft,400,0);
 tx('ให้ไว้ ณ วันที่ '+new Date().toLocaleDateString('th-TH-u-ca-buddhist',{day:'numeric',month:'long',year:'numeric'}).replace(/ (พ\.ศ\. )?(\d{4})$/,' พ.ศ. $2'),877,1180,'600 28px Sarabun, sans-serif',K.ink,470,0);
 /* อวตารที่นักเรียนเลือก */ if(av){ const k=Math.min(385/av.height,360/av.width),w=av.width*k,h=av.height*k,ax=262,yb=1165; x.save(); x.translate(ax,yb-8); x.scale(1,.22); const q=x.createRadialGradient(0,0,0,0,0,w*.55); q.addColorStop(0,'rgba(30,30,10,.45)'); q.addColorStop(1,'rgba(30,30,10,0)'); x.fillStyle=q; x.beginPath(); x.arc(0,0,w*.55,0,7); x.fill(); x.restore(); x.drawImage(av,ax-w/2,yb-h,w,h); }
 /* กรอบทองบาง */ const fg=x.createLinearGradient(0,0,W,H); ['#b88a2a','#f3dc8e','#a87718','#f3dc8e','#b88a2a'].forEach((v,i)=>fg.addColorStop(i/4,v)); x.strokeStyle=fg; x.lineWidth=7; x.strokeRect(14,14,W-28,H-28);
 if(demo){ x.save(); x.translate(X,640); x.rotate(-.35); x.textAlign='center'; x.font='400 260px Chonburi, serif'; x.fillStyle='rgba(150,30,40,.2)'; x.fillText('ตัวอย่าง',0,80); x.restore(); }
 return c; }
document.head.append(el('style','','.cpick{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}.cpick button{padding:4px;border:3px solid transparent;border-radius:10px;background:none;color:inherit;font:inherit;font-size:13px;line-height:1.3;cursor:pointer}.cpick button[aria-pressed="true"]{border-color:#c9972c;background:rgba(241,199,91,.22)}.cpick img{display:block;width:100%;border-radius:5px;margin-bottom:3px}.cpick span{white-space:nowrap}'));
let making=false; async function cert(demo){ demo=demo===true; if(making) return; if(!demo&&!me){ sign(cert); return; } if(!demo&&!done()){ const m=[1,2,3].filter(i=>mine().s[i]===undefined); show(el('h2','','ยังรับเกียรติบัตรไม่ได้'),p('เล่นให้จบครบ 3 ด่านก่อน ยังเหลือด่าน '+m.join(' และ ')),row(...m.map((i,k)=>btn('เล่นด่าน '+i,()=>{ close(); if(document.body.classList.contains('playing')) $('quit').click(); $(i===1?'start':'start'+i).click(); },k?'':'go')),btn('ปิด',close))); return; }
 making=true; show(p('กำลังจัดทำเกียรติบัตร')); try{ const cv=[]; for(let i=0;i<STYLE.length;i++) cv.push(await draw(i,demo));
  const url=cv.map(c=>c.toDataURL('image/jpeg',.9)), blob=await Promise.all(cv.map(c=>new Promise(r=>c.toBlob(r,'image/jpeg',.93))));
  let at=get('trai-cert',0); if(!STYLE[at]) at=0;
  const im=el('img','ci'), note=p('ถ้าปุ่มบันทึกไม่ทำงาน ให้แตะค้างที่ภาพใหญ่ แล้วเลือกบันทึก'), pick=el('div','cpick');
  const choose=i=>{ at=i; put('trai-cert',i); im.src=url[i]; im.alt='เกียรติบัตรแบบ'+STYLE[i].t+'ของ'+(demo?SAMPLE:me).name; [...pick.children].forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i))); };
  STYLE.forEach((s,i)=>{ const b=btn('',()=>choose(i)), t=new Image(); t.src=url[i]; t.alt=''; b.append(t,el('span','',s.t)); pick.append(b); });
  const save=async()=>{ const b=blob[at], n='เกียรติบัตรจักรวาลไตรภูมิ '+(demo?SAMPLE:me).name.replace(/[^\u0E00-\u0E7Fa-zA-Z0-9 ]/g,'')+'.jpg', f=new File([b],n,{type:'image/jpeg'}); if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[f]})){ try{ await navigator.share({files:[f]}); return; }catch(e){ if(e.name==='AbortError') return; } } const a=el('a'); a.href=URL.createObjectURL(b); a.download=n; document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),9000); C.wrapTo('บันทึกแล้ว ดูได้ในโฟลเดอร์ดาวน์โหลด ถ้าไม่พบ ให้แตะค้างที่ภาพใหญ่แล้วเลือกบันทึก',note); };
  choose(at); show(C.wrapTo(demo?'ตัวอย่างเกียรติบัตร':'เกียรติบัตรของ '+me.name,el('h2')),p('แตะเลือกแบบที่ชอบ'),pick,im,note,row(btn('บันทึกเกียรติบัตร',save,'go'),demo?null:btn('ชื่อผิด แก้ชื่อ',rename),btn('ปิด',close))); hp.className='wide'; }catch(e){ show(el('h2','','จัดทำเกียรติบัตรไม่สำเร็จ'),row(btn('ลองใหม่',()=>cert(demo),'go'),btn('ปิด',close))); } making=false; }
/* แก้ตัวสะกดชื่อ โดยคะแนนเดิมตามไปด้วย */
function rename(){ const from=keyOf(me), old=mine(); sign(()=>{ const k=keyOf(me); if(k!==from){ const a=recs(); if(!a[k]){ a[k]={...old,n:me.name,r:me.room,no:me.no,s:{...old.s}}; delete a[from]; put('trai-rec',a); if(API){ put('trai-queue',[...get('trai-queue',[]),{act:'rename',dev:DEV,id:Date.now().toString(36)+'r',from,name:me.name,room:me.room,no:me.no}]); flush(); } } } cert(); }); }
$('mName').onclick=()=>sign(); $('mBoard').onclick=()=>board(); $('mCert').onclick=()=>cert(); paint(); flush(); if(DEMO) setTimeout(()=>cert(true),600);
C.records={board,cert,sign,flush,recs,get me(){return me}};
}
