/* ด่าน 3 บินเก็บบุญ: บังคับสัตว์หิมพานต์บินขึ้นสวรรค์ 6 ชั้น เก็บกุศลกรรม หลบอกุศลกรรม แล้วตอบคำถามเปิดประตูสวรรค์ */
{
/* ---------- การกระทำในแต่ละช่วงบิน (ครูแก้ได้ที่นี่) g = ชื่อฝ่ายกุศล, b = ชื่อฝ่ายอกุศล, y = ตัวอย่างที่ควรเก็บ, n = ตัวอย่างที่ควรหลบ ---------- */
const WAVES=[
 {k:'catu',h:'กายกรรม',t:[
  {g:'ไม่เบียดเบียนสัตว์',b:'เบียดเบียนสัตว์',y:['พาแมวที่บาดเจ็บไปหาหมอ','แบ่งน้ำให้หมาข้างทาง'],n:['ขว้างหินใส่หมาเล่น','ขังแมวไว้ให้อดข้าว']},
  {g:'ไม่ลักทรัพย์',b:'ลักทรัพย์',y:['คืนกระเป๋าเงินที่เก็บได้','ขออนุญาตก่อนยืมของ'],n:['หยิบของเพื่อนไปใช้เลย','เอาของในร้านโดยไม่จ่าย']},
  {g:'ไม่ประพฤติผิดในกาม',b:'ประพฤติผิดในกาม',y:['ซื่อสัตย์ต่อคนรัก','ให้เกียรติเมื่อเขาปฏิเสธ'],n:['แอบคบซ้อนหลายคน','แย่งคนรักของเพื่อน']}]},
 {k:'dao',h:'วจีกรรม',t:[
  {g:'ไม่พูดเท็จ',b:'พูดเท็จ',y:['ยอมรับว่าทำแจกันแตก','บอกตามจริงว่าลืมการบ้าน'],n:['อ้างว่าป่วยทั้งที่สบายดี','โทษน้องทั้งที่ตัวเองทำ']},
  {g:'ไม่พูดส่อเสียด',b:'พูดส่อเสียด',y:['ช่วยพูดให้เพื่อนคืนดีกัน','ไม่นำคำนินทาไปเล่าต่อ'],n:['ยุให้เพื่อนผิดใจกัน','คาบคำนินทาไปบอกอีกฝ่าย']},
  {g:'ไม่พูดคำหยาบ',b:'พูดคำหยาบ',y:['เตือนเพื่อนด้วยคำสุภาพ','ขอโทษด้วยคำอ่อนโยน'],n:['ด่าเพื่อนที่เล่นเกมแพ้','พิมพ์คำหยาบใส่คนอื่น']},
  {g:'ไม่พูดเพ้อเจ้อ',b:'พูดเพ้อเจ้อ',y:['ตรวจข่าวให้แน่ก่อนส่งต่อ','พูดเรื่องที่มีประโยชน์'],n:['แชร์ข่าวลือโดยไม่ตรวจ','ชวนคุยเล่นตอนครูสอน']}]},
 {k:'yama',h:'มโนกรรม',t:[
  {g:'ไม่โลภอยากได้ของเขา',b:'โลภอยากได้ของเขา',y:['ยินดีเมื่อเพื่อนได้รางวัล','พอใจกับของที่ตนมี'],n:['คิดหาทางเอาของเพื่อนมา','จ้องอยากได้ของคนอื่น']},
  {g:'ไม่พยาบาท',b:'พยาบาท',y:['ให้อภัยคนที่ขอโทษแล้ว','แผ่เมตตาให้คนที่เคยโกรธ'],n:['คิดแก้แค้นคนที่ล้อเรา','แช่งให้คู่แข่งล้มเหลว']},
  {g:'เห็นชอบตามคลองธรรม',b:'เห็นผิด',y:['เชื่อว่าทำดีย่อมมีผลดี','คิดถึงผลก่อนลงมือทำ'],n:['คิดว่าโกงได้ถ้าไม่มีใครเห็น','คิดว่าพ่อแม่ไม่มีบุญคุณ']}]},
 {k:'dusit',h:'ศีล ฟังธรรม ภาวนา',t:[
  {g:'รักษาศีล',b:'ละเมิดศีล',y:['รักษาศีล 5 ในวันพระ','ปฏิเสธเมื่อเพื่อนชวนดื่ม'],n:['ดื่มเหล้าเพราะเพื่อนชวน','รับศีลแล้วตั้งใจละเมิด']},
  {g:'ฟังธรรม',b:'ไม่ใส่ใจธรรม',y:['ฟังธรรมแล้วนำมาคิดต่อ','เลือกฟังเรื่องที่สอนใจ'],n:['คุยเสียงดังตอนพระเทศน์','ล้อเลียนคนที่ฟังธรรม']},
  {g:'เจริญภาวนา',b:'ขาดสติ',y:['นั่งสมาธิก่อนอ่านหนังสือ','รู้ตัวว่าโกรธแล้วตั้งสติ'],n:['ปล่อยให้ความโกรธพาไป','เล่นเกมจนลืมหน้าที่']}]},
 {k:'nimma',h:'ทานและการช่วยเหลือ',t:[
  {g:'ให้ทาน',b:'ตระหนี่',y:['แบ่งข้าวกลางวันให้เพื่อน','บริจาคหนังสือที่อ่านจบแล้ว'],n:['ทิ้งอาหารแต่ไม่แบ่งใคร','หัวเราะเยาะคนยากไร้']},
  {g:'ช่วยงานส่วนรวม',b:'เอาเปรียบส่วนรวม',y:['ช่วยกันเก็บขยะริมคลอง','ทำกระถางจากขวดให้โรงเรียน'],n:['ทิ้งงานกลุ่มให้เพื่อนทำ','ขีดเขียนกำแพงวัดเล่น']},
  {g:'ยินดีในความดีของผู้อื่น',b:'ริษยาความดีของผู้อื่น',y:['ร่วมยินดีเมื่อเห็นคนทำดี','ชวนเพื่อนไปทำบุญด้วยกัน'],n:['เหน็บแนมคนที่ทำดี','ขัดขวางคนที่กำลังให้ทาน']}]},
 {k:'para',h:'กตัญญูและไม่ประมาท',t:[
  {g:'กตัญญู',b:'อกตัญญู',y:['ดูแลยายที่เดินไม่สะดวก','ช่วยพ่อแม่ทำงานบ้าน'],n:['ตะคอกแม่ที่มาปลุก','ปล่อยตาที่ป่วยไว้ลำพัง']},
  {g:'อ่อนน้อม',b:'ถือตัว ดูหมิ่นผู้อื่น',y:['ไหว้และขอบคุณลุงยาม','รับฟังคำเตือนของผู้ใหญ่'],n:['ดูถูกคนกวาดถนน','เถียงครูด้วยคำโอหัง']},
  {g:'ไม่ประมาท',b:'ประมาท',y:['ฝึกทำเองแม้มีคนทำให้','ทบทวนบทเรียนทุกสัปดาห์'],n:['รอให้คนอื่นทำให้ทุกอย่าง','ขับรถเร็วเพราะมั่นใจ']}]}
];
/* ---------- คำถามเปิดประตูสวรรค์ ชั้นละ 2 ข้อ สุ่มใช้ 1 ข้อ: ตัวเลือกแรกคือคำตอบ (เกมสลับตำแหน่งให้) ---------- */
const GATE={
 catu:{n:'จาตุมหาราชิกา',l:'รับผิดชอบหน้าที่ของตนอย่างสม่ำเสมอ และดูแลผู้ที่อ่อนแอกว่า',q:[
  ['ใครเฝ้ารักษาสวรรค์ชั้นนี้ทั้งสี่ทิศ',['ท้าวจตุโลกบาล','พระอินทร์','ท้าวสุยามะ'],'ท้าวจตุโลกบาลมี 4 องค์ ดูแลองค์ละทิศ'],
  ['ท้าวเวสสุวัณประจำทิศใด และปกครองหมู่ใด',['ทิศเหนือ หมู่ยักษ์','ทิศตะวันออก หมู่คนธรรพ์','ทิศใต้ หมู่กุมภัณฑ์'],'ท้าวธตรฐอยู่ทิศตะวันออก ท้าววิรุฬหกอยู่ทิศใต้ ท้าววิรูปักษ์อยู่ทิศตะวันตก']]},
 dao:{n:'ดาวดึงส์',l:'ร่วมมือกันทำประโยชน์ส่วนรวม ทำดีเพราะเห็นว่าดี ไม่ใช่เพราะมีคนมอง',q:[
  ['ชื่อ "ดาวดึงส์" หมายถึงสวรรค์ของเทพกี่องค์',['33 องค์','16 องค์','4 องค์'],'พระอินทร์กับเทพสหายรวมเป็น 33 องค์'],
  ['มฆมาณพกับสหายทำบุญใด จึงได้มาเกิดในชั้นนี้',['สร้างศาลาและทำถนนให้ส่วนรวม','รบชนะข้าศึกจนได้ครองเมือง','สะสมทองไว้มากที่สุดในเมือง'],'มฆมาณพได้เป็นพระอินทร์ ความดีที่ทำร่วมกันแผ่ไปได้กว้าง']]},
 yama:{n:'ยามา',l:'สร้างความสุขจากภายใน แล้วส่งต่อให้ผู้อื่นด้วยรอยยิ้มและกำลังใจ',q:[
  ['ชั้นยามาสว่างด้วยแสงจากสิ่งใด',['รัศมีของเทวดาเอง','ดวงอาทิตย์','ไฟจากเขาพระสุเมรุ'],'ชั้นนี้อยู่พ้นแสงอาทิตย์ จึงไม่มีกลางวันกลางคืน'],
  ['ยามาอยู่สูงพ้นสิ่งใดขึ้นมา',['ทางโคจรของดวงอาทิตย์และดวงจันทร์','สวรรค์ชั้นดุสิต','พรหมโลก'],'เมื่อพ้นแสงอาทิตย์แล้ว เทวดาจึงใช้รัศมีของตน']]},
 dusit:{n:'ดุสิต',l:'เลือกฟังและเลือกดูสิ่งที่ทำให้ใจงอกงาม คบหาผู้รู้และผู้มีคุณธรรม',q:[
  ['เทวดาชั้นดุสิตรอฟังธรรมจากใคร',['พระโพธิสัตว์','พญามาร','ท้าวจตุโลกบาล'],'พระโพธิสัตว์ประทับที่ชั้นนี้ ก่อนลงมาตรัสรู้เป็นพระพุทธเจ้า'],
  ['ความสุขของชั้นดุสิตมาจากสิ่งใด',['ความสงบและปัญญาจากการฟังธรรม','สมบัติที่เนรมิตขึ้นเอง','สมบัติที่ผู้อื่นเนรมิตให้'],'ดุสิตจึงต่างจากสองชั้นที่อยู่สูงขึ้นไป']]},
 nimma:{n:'นิมมานรดี',l:'ใช้ความคิดสร้างสรรค์สร้างความสุขด้วยตนเอง และเห็นคุณค่าของสิ่งที่มี',q:[
  ['เทวดาชั้นนิมมานรดีได้สิ่งที่ปรารถนาอย่างไร',['เนรมิตขึ้นเอง','ให้ผู้อื่นเนรมิตให้','ขอจากพระอินทร์'],'นิมมาน มาจากคำที่แปลว่า การเนรมิต'],
  ['ใครปกครองชั้นนิมมานรดี',['ท้าวสุนิมมิต','ท้าวสันดุสิต','ท้าวสุยามะ'],'สันดุสิตปกครองดุสิต ส่วนสุยามะปกครองยามา']]},
 para:{n:'ปรนิมมิตวสวัตดี',l:'อย่าพึ่งพาผู้อื่นจนลืมฝึกตน ระวังความสบายที่ทำให้ประมาท',q:[
  ['ปรนิมมิตวสวัตดีต่างจากนิมมานรดีอย่างไร',['มีเทวดาอื่นเนรมิตให้','ต้องเนรมิตขึ้นเอง','ไม่มีสมบัติทิพย์เลย'],'ปร แปลว่า ผู้อื่น ชั้นนี้จึงเสวยสมบัติที่ผู้อื่นเนรมิตให้'],
  ['ใครอาศัยอยู่ในสวรรค์ชั้นสูงสุดนี้ด้วย',['พญามาร','พญาครุฑ','พญายม'],'แม้อยู่ในความสุขก็ยังมีมาร ความสบายจึงทำให้ประมาทได้']]}
};
const C=COSMOS,G=C.gk,{T,$,camera,controls,scene,lin,calm,AV,hero,heroP,UP,DY}=C,{el,card,tone}=G,P=(x,y,z)=>new T.Vector3(x,y,z),cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const shuf=a=>{ a=a.slice(); for(let i=a.length;i-->1;){ const j=Math.random()*(i+1)|0; [a[i],a[j]]=[a[j],a[i]]; } return a; }, one=a=>a[Math.random()*a.length|0], wrap=(d,e=el('p'))=>{ C.wrapTo(d,e); return e; };
const YK={catu:31,dao:DY+4,yama:UP.yama.y+4,dusit:UP.dusit.y+4,nimma:UP.nimma.y+5,para:UP.para.y+5}, FAR=6, port=()=>innerWidth<innerHeight;
let S=null,old=null;
/* ---------- ของในฉาก ทั้งหมดวางเทียบกับกล้อง ---------- */
const rig=new T.Group(); rig.visible=false; scene.add(rig);
const sph=new T.SphereGeometry(1,36,24), orbs=[0,1,2].map(()=>{ const g=new T.Group(), a=new T.Mesh(sph,new T.MeshStandardMaterial({color:lin(0xffdf9e),roughness:.05,metalness:.3,transparent:true,opacity:.62,depthWrite:false,fog:false,emissive:lin(0xffb84a),emissiveIntensity:.3})), b=C.glow(3.4,0xffe6b8,.75), c=new T.Mesh(new T.TorusGeometry(1.12,.045,8,56),C.M.gold); a.renderOrder=11; b.renderOrder=10; g.add(b,a,c); g.userData={c,a}; rig.add(g); return g; });
/* ดอกบัวทิพย์: กลีบสามชั้น */
const petal=(()=>{ const pos=[],nor=[],idx=[],col=[]; let base=0; const v=P(0,0,0),n=P(0,0,0),m=new T.Matrix4(),q=new T.Euler(); for(const [k,r,tilt,s,tone0] of [[8,.5,1.12,1,.0],[8,.34,.72,.9,.35],[6,.18,.32,.78,.7]]) for(let i=0;i<k;i++){ const a=(i+(k===8&&r<.4?.5:0))/k*Math.PI*2, g=new T.SphereGeometry(1,8,8); g.scale(.23*s,.52*s,.07); g.translate(0,.46*s,0); g.rotateX(tilt); g.rotateY(a); g.translate(Math.sin(a)*r*.3,0,Math.cos(a)*r*.3); const p=g.attributes.position,N=g.attributes.normal; for(let j=0;j<p.count;j++){ pos.push(p.getX(j),p.getY(j),p.getZ(j)); nor.push(N.getX(j),N.getY(j),N.getZ(j)); const h=cl(p.getY(j)*1.1,0,1); const c=lin(0xffffff).lerp(lin(0xff6fa8),.42+h*.58-tone0*.2); col.push(c.r,c.g,c.b); } for(const j of g.index.array) idx.push(j+base); base+=p.count; } const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(pos,3)); g.setAttribute('normal',new T.Float32BufferAttribute(nor,3)); g.setAttribute('color',new T.Float32BufferAttribute(col,3)); g.setIndex(idx); return g; })();
const NL=24, lot=new T.InstancedMesh(petal,new T.MeshStandardMaterial({vertexColors:true,roughness:.4,emissive:lin(0xff8ab8),emissiveIntensity:.22,side:T.DoubleSide,fog:false}),NL); lot.frustumCulled=false; lot.renderOrder=9; scene.add(lot); lot.visible=false;
const puffs=Array.from({length:12},(_,i)=>{ const s=new T.Sprite(new T.SpriteMaterial({map:C.puffTex,transparent:true,opacity:0,depthWrite:false,fog:false})); s.userData={z:i/12,a:i*2.4}; rig.add(s); return s; });
const beads=Array.from({length:18},()=>{ const s=C.glow(1,0xffe08a,.95); s.visible=false; s.renderOrder=16; scene.add(s); return s; }), halo=C.glow(1,0xffe6a0,.0); halo.visible=false; scene.add(halo);
const say=(t,c)=>{ $('say').textContent=''; if(t) C.wrapTo(t,$('say')); $('say').className=c||''; };
function hud(){ $('sc').textContent=S.score; $('dots').textContent=''; WAVES.forEach((w,i)=>$('dots').append(el('i',i<S.i||(i===S.i&&S.open)||S.phase==='end'?'on':''))); const a=AV[C.getAvatar()], b=$('pw'); b.textContent='พลัง'+a[0]+': '+a[1]; b.disabled=!(S.power&&S.phase==='fly'&&S.w<S.wv.length); $('lotus').textContent='ดอกบัว '+S.lot; }
function open(){ if(old) return; old={q:$('quit').onclick,p:$('pw').onclick,t:document.querySelector('#hud .t').textContent}; $('quit').onclick=end; $('pw').onclick=power; document.querySelector('#hud .t').textContent='ด่าน 3 บินเก็บบุญ'; C.free=true; C.moodK='soar'; document.body.classList.add('s2','s3'); C.spin(false); C.setPlaying(true); }
function intro(){ open(); clear(); S={id:Math.random(),i:0,score:0,lot:0,wv:[],w:0,phase:'intro',beads:0,power:false}; C.fly('dao'); hud(); say('');
 const ul=el('ul','steps'); [['1 บินได้ 4 ทิศ',port()?'ลากนิ้วไปทางที่ต้องการ':'เลื่อนเมาส์ หรือกดลูกศร'],['2 เก็บบุญ','แถวละ 1 ดวง'],['3 หลบบาป','อ่านก่อนบินเข้าหา'],['4 เปิดประตู','ตอบถูกขึ้นชั้นต่อไป']].forEach(([a,b])=>{ const l=el('li'); l.append(el('b','',a),b); ul.append(l); });
 const row=el('div','s2row'); [['เต็ม 18 แถว',3,0],['สั้น 12 แถว',2,0],['เล่นทั้งห้อง ไม่จับเวลา',2,1]].forEach(([t,n,h],i)=>{ const b=el('button',i===0?'go':'',t); b.onclick=()=>begin(n,h); row.append(b); });
 card(el('div','k','ด่าน 3 · สวรรค์ 6 ชั้น'),wrap('พาสัตว์หิมพานต์บินขึ้นสวรรค์ทีละชั้น ด้วยแสงแห่งกุศลกรรม',el('h2')),ul,wrap('สัตว์บินไปข้างหน้าเอง บินซ้ายขวาเพื่อเลือกดวงบุญ บินขึ้นลงเพื่อเก็บดอกบัวทิพย์ ครบ 25 ดอก ได้ใช้พลังอีก 1 ครั้ง'),row); }
function begin(n,hold){ S={id:Math.random(),i:0,n,hold:!!hold||calm,cls:!!hold,score:0,lot:0,beads:0,good:0,miss:[],power:true,dbl:false,phase:'',x:0,tx:0,y:HY(),ty:HY(),gates:0,wv:[],w:0}; tone([392,523,659],.18); $('qc').style.display='none'; leg(); }
/* เส้นทางบินเข้าหาสวรรค์แต่ละชั้น: โค้งเข้าจากระยะไกล */
const cp=P(0,0,0),ct=P(0,0,0),c0=P(0,0,0),t0=P(0,0,0),v=P(0,0,0),tq=new T.Quaternion(),ob=new T.Object3D();
function pose(i,p,o,l){ const y=YK[WAVES[i].k], f=port()?1.45:1, a=.9+i*1.15-.55*p, r=(148-84*p)*f, h=y+(i?-16+24*p:9+3*p); o.set(Math.sin(a)*r,h,Math.cos(a)*r); l.set(0,y,0); const D=o.distanceTo(l); l.y-=D*.1; l.sub(o).normalize().multiplyScalar(40).add(o); }
function leg(){ const L=WAVES[S.i], T0=S.hold?6:7.4-S.i*.26; S.open=false; S.phase='lead'; S.lt=0; S.clock=0; S.w=0; S.go=false; S.T=T0; S.LA=T0*.88; S.x=S.tx=0; S.y=S.ty=HY(); c0.copy(camera.position); t0.copy(controls.target);
 S.wv=shuf(L.t).slice(0,S.n).map((th,j)=>{ const bad=shuf([...shuf(th.n).slice(0,1).map(x=>({x,b:th.b,g:th.g})),...shuf(L.t.filter(o=>o!==th).flatMap(o=>o.n.map(x=>({x,b:o.b,g:o.g})))).slice(0,1)]); return {th,ta:T0*(j+1)+.6,it:shuf([{x:one(th.y),ok:true,g:th.g},...bad])}; });
 S.lo=[]; S.wv.forEach((w,j)=>{ const ph=Math.random()*6, am=.55+Math.random()*.45, up=Math.random()<.5?-1:1, [lo,hi]=YR(); for(let e=0;e<6;e++) S.lo.push({ta:w.ta-T0*.72+e*.42,x:cl(Math.sin(ph+e*.55)*am,-1,1),y:lo+(hi-lo)*(.5+up*.46*Math.sin((e-2.5)*.62))}); });
 S.end=S.wv[S.wv.length-1].ta+1.1; controls.enabled=false; $('slots').textContent=''; $('qc').style.display='none'; C.setPlaying(true); hud(); say('บินสู่ชั้นที่ '+(S.i+1)+' '+GATE[L.k].n+' · ช่วงนี้คือ '+L.h); wavUI(); }
function wavUI(){ $('slots').textContent=''; const w=S.wv[S.w]; orbs.forEach((o,j)=>o.visible=!!w); if(!w) return; w.it.forEach((it,j)=>{ const b=el('button','deed',it.x); b.style.opacity=0; b.onclick=e=>{ e.stopPropagation(); pick(j-1); }; $('slots').append(b); it.e=b; }); }
function pick(x){ if(!S||S.phase!=='fly') return; S.tx=cl(x,-1,1); if(S.hold&&near()) S.go=true; }
const near=()=>{ const w=S.wv[S.w]; return w&&w.ta-S.clock<S.LA*.62; }, laneX=()=>innerWidth>760?.5:.665;
/* เมื่อบินถึงแถวของการกระทำ */
function hit(){ const w=S.wv[S.w], j=cl(Math.round(S.x),-1,1)+1, it=w.it[j]; S.go=false; const at=hero.position;
 if(it.ok&&!it.cut){ const pt=S.dbl?20:10; S.score+=pt; S.good++; S.beads++; tone([659,784,988,1319],.11); C.flash(at.clone(),0xffe08a,11,700); if(!calm) C.petals(1.2); say('เก็บบุญได้ +'+pt+' · '+it.g,'ok'); }
 else { S.miss.push(w); S.beads=Math.max(0,S.beads-1); tone([233,196,155],.2,'sawtooth',.05); C.shakeIt(.35); C.flash(at.clone(),0x6a4a9a,11,600); say(it.cut?'ช่องนี้ว่าง บุญของแถวนี้คือ '+w.th.g:'พลาดแล้ว นี่เป็นฝ่ายอกุศล: '+it.b,'no'); }
 S.dbl=false; S.said=S.clock; S.w++; wavUI(); hud(); }
function arrive(){ const L=WAVES[S.i],g=GATE[L.k]; S.phase='gate'; $('slots').textContent=''; say(''); clear(true); C.steer=null; controls.enabled=true; C.setPlaying(true); C.fly(L.k); const q=one(g.q), id=S.id; S.tries=0; S.q=q; hud(); setTimeout(()=>{ if(!S||S.id!==id||S.phase!=='gate') return; const o=el('div','o'); shuf(q[1].map((t,i)=>[t,i])).forEach(([t,i])=>{ const b=el('button','',t); b.dataset.a=i?0:1; b.onclick=()=>gate(b,!i); o.append(b); }); card(el('div','k','ประตูสวรรค์ชั้นที่ '+(S.i+1)+' '+g.n),wrap(q[0],el('h2')),o); },calm?50:900); }
function gate(b,ok){ if(S.phase!=='gate'||S.open) return; if(!ok){ S.tries++; b.className='no'; b.disabled=true; tone([220,185],.2,'sawtooth',.06); G.note('ยังไม่ใช่ ลองดูอีกครั้ง'); return; }
 const L=WAVES[S.i],g=GATE[L.k],pt=[10,5][S.tries]||0; G.note(''); b.className='ok'; S.open=true; S.score+=pt; if(!S.tries) S.gates++; say(''); tone([523,659,784,1047,1319],.16); C.flash(P(0,YK[L.k]+3,0),0xffe6a0,70,1600); C.petals(5); document.querySelectorAll('#qc .o button').forEach(x=>{ x.disabled=true; }); const r=el('p'); r.append(el('b','','ประตูเปิดแล้ว +'+pt+' ')); C.wrapTo(S.q[2],r,1); const t=el('p','s2t'); t.append(el('b','','ข้อคิด: ')); C.wrapTo(g.l,t,1); const n=el('button','go',S.i<5?'บินสู่ชั้นที่ '+(S.i+2)+' '+GATE[WAVES[S.i+1].k].n:'ดูผลการเดินทาง'); n.onclick=()=>{ if(!S||S.phase!=='gate') return; if(S.i<5){ S.i++; leg(); } else finish(); }; $('qc').append(r,t,n); n.scrollIntoView({block:'nearest'}); hud(); }
function power(){ if(!S||!S.power||S.phase!=='fly') return; const w=S.wv[S.w]; if(!w) return; const a=AV[C.getAvatar()][1]; S.power=false; tone([880,1175,1568],.12); if(a==='ตัดตัวเลือก'){ const it=one(w.it.filter(i=>!i.ok&&!i.cut)); it.cut=true; it.e.classList.add('cut'); say('ตัดบาปออกไป 1 ดวง'); } else if(a==='คะแนนทวีคูณ'){ S.dbl=true; say('แถวนี้ได้คะแนน 2 เท่า'); } else { w.it.find(i=>i.ok).e.classList.add('hint'); say('ดวงที่เปล่งแสงคือบุญ'); } S.said=S.clock; hud(); }
function finish(){ finale(); if(C.result) C.result(3,S.score,S.n*60+60,S.cls); }
function finale(){ S.phase='end'; say(''); const n=S.n*6, max=n*10+60, st=S.score>=max*.8?3:S.score>=max*.5?2:1; C.goto(P(0,96,0),P(70,14,158),2600); C.spin(!calm); C.petals(10); tone([523,659,784,1047,1319],.22); WAVES.forEach((w,i)=>setTimeout(()=>{ if(S&&S.phase==='end') C.flash(P(0,YK[w.k],0),[0xffe08a,0xffc070,0xffa080,0x9ac8ff,0x8affd0,0xffa8e8][i],58,1500); },500+i*380));
 const row=el('div','s2row'), a=el('button','go','เล่นอีกครั้ง'), x=el('button','','กลับไปชมจักรวาล'); a.onclick=intro; x.onclick=end; row.append(a,x); const m=el('div'), seen=[]; S.miss.forEach(w=>{ if(!seen.includes(w.th)) seen.push(w.th); }); if(seen.length){ m.append(el('div','k','ควรทบทวน '+seen.length+' เรื่อง')); const d=el('dl','s2dl'); seen.forEach(t=>d.append(el('dt','',t.g),wrap('เช่น '+t.y[0],el('dd')))); m.append(d); } else m.append(wrap('เก็บบุญได้ครบทุกแถว'));
 card(el('div','k','ด่าน 3 สำเร็จ'),wrap('ได้ '+S.score+' คะแนน จาก '+max+' · ดาว '+st+' ดวง · เก็บบุญ '+S.good+' จาก '+n+' · ดอกบัว '+S.lot+' ดอก',el('h2')),wrap('เทวดาหมดบุญแล้วก็ต้องจุติ สวรรค์จึงยังไม่ใช่ที่สุดของการเดินทาง ความดีต้องทำอย่างสม่ำเสมอ'),m,row); hud(); }
function clear(keep){ rig.visible=lot.visible=false; if(!keep){ beads.forEach(b=>b.visible=false); halo.visible=false; } }
function end(){ S=null; clear(); C.steer=null; controls.enabled=true; say(''); $('qc').style.display='none'; $('slots').textContent=''; if(old){ $('quit').onclick=old.q; $('pw').onclick=old.p; document.querySelector('#hud .t').textContent=old.t; old=null; } C.free=false; C.moodK=null; document.body.classList.remove('s2','s3'); C.setPlaying(false); C.fly('overview'); }
/* ---------- การบังคับ ---------- */
let dn=false; const fy=e=>cl(1-e.clientY/innerHeight*2+(e.pointerType==='mouse'?0:.16),...YR()), onL=e=>e.target.closest&&e.target.closest('.deed'), fx=e=>cl((e.clientX/innerWidth*2-1)/laneX(),-1,1), ui=e=>e.target.closest&&e.target.closest('#hud button,#qc');
addEventListener('pointerdown',e=>{ if(!S||S.phase!=='fly'||S.go||ui(e)) return; dn=true; S.tx=fx(e); if(!onL(e)) S.ty=fy(e); });
addEventListener('pointermove',e=>{ if(!S||S.phase!=='fly'||S.go||ui(e)||(e.pointerType!=='mouse'&&!dn)) return; S.tx=fx(e); S.ty=fy(e); }); addEventListener('pointerup',()=>dn=false); addEventListener('pointercancel',()=>dn=false);
addEventListener('keydown',e=>{ if(!S||S.phase!=='fly'||S.go) return; const k=e.key; if(k==='ArrowUp'||k==='w'||k==='ArrowDown'||k==='s'){ S.ty=cl(S.ty+(k==='ArrowUp'||k==='w'?.15:-.15),...YR()); e.preventDefault(); return; } if(k==='ArrowLeft'||k==='a'||k==='ArrowRight'||k==='d'){ S.tx=cl(Math.round(S.tx)+(k==='ArrowLeft'||k==='a'?-1:1),-1,1); e.preventDefault(); } else if('123'.includes(k)&&k) pick(+k-2); else if((k==='Enter'||k===' ')&&S.hold){ pick(Math.round(S.tx)); e.preventDefault(); } });
/* ---------- เดินเวลา ---------- */
function adv(dt){ if(S.phase==='lead'){ S.lt+=dt/(calm?.1:1.9); if(S.lt>=1){ S.phase='fly'; S.said=0; hud(); } return; }
 if(S.phase!=='fly') return; const w=S.wv[S.w], wait=S.hold&&w&&!S.go&&w.ta-S.clock<S.LA*.5; if(!wait) S.clock+=dt*(S.go?1.7:1); else if(!w.told){ w.told=true; say('อ่านทั้ง 3 ดวง แล้วแตะดวงที่เป็นบุญ'); const id=S.id,q=S.w; setTimeout(()=>{ if(S&&S.id===id&&S.w===q&&S.phase==='fly') say(''); },2600); S.said=1e9; }
 S.x+=(S.tx-S.x)*(1-Math.exp(-dt*8)); S.y+=(S.ty-S.y)*(1-Math.exp(-dt*8)); if(S.clock-S.said>2.6&&S.said<1e9){ say(''); S.said=1e9; }
 for(const l of S.lo) if(!l.d&&l.ta<=S.clock){ l.d=1; if(Math.abs(l.x-S.x)<.36&&Math.abs(l.y-S.y)<.19){ l.got=1; S.lot++; tone([1047+((S.lot-1)%6)*110],.07,'sine',.05); if(S.lot%25===0&&!S.power){ S.power=true; say('ดอกบัวครบ 25 ดอก ใช้พลังได้อีกครั้ง'); S.said=S.clock; } hud(); } }
 if(w&&S.clock>=w.ta) hit(); if(S.phase==='fly'&&S.clock>=S.end) arrive(); }
const put=(o,nx,ny,D,s)=>{ const tn=Math.tan(camera.fov*Math.PI/360); o.position.set(nx*camera.aspect*tn*D,ny*tn*D,-D); if(s!==undefined) o.scale.setScalar(s*tn*D); };
const HY=()=>port()?-.42:-.46, HZ=.2, YR=()=>port()?[-.74,-.06]:[-.68,-.1];
const tick0=C.tick; C.tick=(t,dt)=>{ tick0(t,dt); if(!S) return; adv(C.paused?0:dt); if(!S) return; const fly=S.phase==='fly'||S.phase==='lead';
 if(fly){ const p=cl(S.clock/S.end,0,1); pose(S.i,p,cp,ct); if(S.phase==='lead'){ const e=cl(S.lt,0,1), k=e*e*(3-2*e); cp.lerpVectors(c0,cp,k); ct.lerpVectors(t0,ct,k); cp.y+=Math.sin(k*Math.PI)*7; } camera.position.copy(cp); controls.target.copy(ct); camera.lookAt(ct); if(!calm) camera.rotateZ((S.x-S.tx)*.05); if(camera.view&&camera.view.enabled) camera.clearViewOffset(); camera.updateMatrixWorld(); C.steer={x:S.tx*laneX(),y:S.ty,s:port()?.27:.36};
  rig.visible=lot.visible=true; rig.position.copy(camera.position); rig.quaternion.copy(camera.quaternion); lot.position.copy(rig.position); lot.quaternion.copy(rig.quaternion);
  const D0=16.8, R=ta=>1+FAR*(ta-S.clock)/S.LA, dep=r=>D0*(1+.9*(1-1/r)), sy=(r,y=S.y)=>HZ+(y-HZ)/r, sx=(x,r)=>x*laneX()*(1-.22*(1-1/r)), show=S.phase==='fly', w=S.wv[S.w];
  if(w){ const r=Math.max(.6,R(w.ta)), b0=Math.min(.19,.3*camera.aspect), al=show?cl((FAR+1.2-r)/.8,0,1):0, aim=cl(Math.round(S.tx),-1,1)+1, W=innerWidth,H=innerHeight, oy=sy(r,HY()+(S.y-HY())*cl((2.4-r)/1.4,0,1)), ly=sy(r,HY()); w.it.forEach((it,j)=>{ const o=orbs[j], nx=sx(j-1,r), bob=calm?0:Math.sin(t*1.7+j*2)*.012; o.visible=al>0&&!it.cut; const s=b0/Math.pow(r,.62); put(o,nx,oy+bob,dep(r),s*(.3+.7*al)); o.userData.c.rotation.set(1.2,t*.9+j,0); o.userData.a.material.opacity=.62; const e=it.e; if(e){ e._h=e._h||e.offsetHeight; const lw=e._w||(e._w=e.offsetWidth); const X=cl((( j-1)*laneX()+1)/2*W-lw/2,4,W-lw-4), Y=(1-(ly+s))/2*H-e._h-6; e.style.transform='translate('+X.toFixed(1)+'px,'+Math.max(W>760?112:166,Y).toFixed(1)+'px)'; e.style.opacity=it.cut?.25:al; e.classList.toggle('aim',j===aim); } }); } else orbs.forEach(o=>o.visible=false);
  let n=0; for(const l of S.lo){ const r=R(l.ta); if(l.got||r<.55||r>FAR+1||n>=NL||!show) continue; put(ob,sx(l.x,r),sy(r,l.y),dep(r),(port()?.115:.135)/Math.pow(r,.6)*cl((FAR+1-r)*1.5,0,1)); ob.rotation.set(.55,t*1.6+l.ta*3,0); ob.updateMatrix(); lot.setMatrixAt(n++,ob.matrix); } lot.count=n; lot.instanceMatrix.needsUpdate=true;
  puffs.forEach((s,i)=>{ const u=s.userData; u.z-=dt*(calm?0:.3); if(u.z<0){ u.z+=1; u.a+=1.9; } const r=1+u.z*5, a=u.a, nx=Math.cos(a)*1.55/r, ny=.1+Math.sin(a)*1.35/r; put(s,nx,ny,dep(r)); s.scale.set(10,5.4,1).multiplyScalar(1.5/r); s.material.opacity=calm?0:.42*Math.sin(Math.PI*cl(u.z*1.05,0,1)); }); }
 /* แสงบุญที่เก็บได้ โคจรรอบตัวสัตว์หิมพานต์ */
 const hs=heroP.scale.y, on=S.phase!=='intro'; halo.visible=on; halo.position.copy(hero.position); halo.scale.setScalar(hs*(1.5+S.beads*.075)); halo.material.opacity=cl(.12+S.beads*.035,0,.6);
 beads.forEach((b,i)=>{ b.visible=on&&i<S.beads; if(!b.visible) return; const a=(calm?0:t*1.1)+i/Math.max(1,S.beads)*Math.PI*2, k=.62+.1*(i%3); v.set(Math.cos(a)*hs*k,Math.sin(a)*hs*k*.42-hs*.06+(i%3-1)*hs*.1,Math.sin(a)*hs*.3).applyQuaternion(camera.quaternion); b.position.copy(hero.position).add(v); b.scale.setScalar(hs*.17*(1+.2*Math.sin(t*5+i))); }); };
$('start3').onclick=intro; C.game3={hud,intro,begin,end,adv,pick,WAVES,GATE,get S(){return S}};
}
