/* หน้าจอแบบโล่ง: ปุ่มเริ่มเล่นปุ่มเดียว เมนู 3 ขีด ป้ายชื่อขึ้นเมื่อแตะฉาก */
{
const $=id=>document.getElementById(id), B=document.body, el=(t,c,x)=>{ const e=document.createElement(t); if(c) e.className=c; if(x!==undefined) e.textContent=x; return e; };
const css=el('style'); css.textContent=`
#top{flex-direction:row!important;align-items:center}#top p,#tools{display:none!important}
#play,#me,#pick,#side,#who{display:none!important}
#foot{left:0!important;padding:14px 8px 5px!important;font-size:11px}
#uiBtn{position:fixed;right:12px;top:10px;width:46px;height:46px;padding:0;font-size:22px;background:rgba(16,12,40,.86);z-index:4}
#uiPlay{position:fixed;left:50%;bottom:38px;transform:translateX(-50%);min-width:190px;background:var(--gold);color:#1a1206;border-color:#fff2c8;font-size:18px;box-shadow:0 6px 18px rgba(0,0,0,.45);white-space:nowrap;z-index:2}
.playing #uiBtn,.playing #uiPlay,.playing .uiL,.touring #uiBtn,.touring #uiPlay,.touring .uiL,.ui-pick #uiPlay,.ui-side #uiPlay,.ui-card #uiPlay{display:none!important}
.uiL{position:fixed;z-index:6;background:#171338;border:2px solid var(--gold);box-shadow:0 10px 34px rgba(0,0,0,.6);display:none}
.uiL.on{display:block}
#uiMenu{inset:0;border:0;overflow:auto;padding:10px max(12px,calc(50vw - 240px)) 24px}
#uiStages{left:50%;transform:translateX(-50%);bottom:0;width:min(480px,100vw);border-radius:20px 20px 0 0;padding:12px 14px 18px}
.uiH{display:flex;justify-content:space-between;align-items:center;gap:8px;font:500 20px Mitr,sans-serif;color:var(--gold)}
.uiL h3{margin:14px 0 6px;font:500 14px Mitr,sans-serif;color:var(--gold)}
.uiG{display:grid;grid-template-columns:1fr 1fr;gap:8px}.uiG button{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:8px 6px}
#uiStages .st{display:block;width:100%;margin-top:8px;background:var(--gold);color:#1a1206;font-size:17px}
.ui-pick #pick{display:flex!important;flex-wrap:wrap;justify-content:center;left:8px!important;right:8px!important;bottom:36px!important;background:#171338;border:2px solid var(--gold);border-radius:18px;padding:12px 8px;z-index:5;overflow:visible}
.ui-side #side,.ui-card #side{display:flex!important;left:8px!important;right:8px!important;bottom:8px!important;width:auto!important;z-index:5!important;background:#171338}
.ui-side #side{top:64px!important;height:auto!important}
.ui-side #list{display:block!important}.ui-side #card{display:none!important}
.ui-card #side{top:auto!important;height:auto!important;max-height:60vh}.ui-card #list{display:none!important}.ui-card #card{display:block!important;max-height:none;border:0;overflow:auto}
#side #toggle{display:none!important}
@media(min-width:761px){.ui-side #side,.ui-card #side{left:50%!important;right:auto!important;width:420px!important;transform:translateX(-50%)}}
#uiX{right:14px;z-index:7;background:#171338;border-color:var(--gold);position:fixed;bottom:12px;display:none;min-width:96px}
.ui-pick #uiX,.ui-side #uiX,.ui-card #uiX{display:block}
.ui-pick #uiX{bottom:auto;top:64px}.ui-side #uiX,.ui-card #uiX{bottom:auto;top:12px;right:66px}
#uiInfo{position:fixed;left:50%;bottom:92px;transform:translateX(-50%);max-width:86vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:rgba(16,12,40,.86);display:none;z-index:2}
#uiInfo.on{display:block}.playing #uiInfo,.touring #uiInfo,.ui-card #uiInfo,.ui-side #uiInfo,.ui-pick #uiInfo{display:none}
.ui-who:not(.playing):not(.touring) #who{display:block!important;top:64px!important;right:8px;pointer-events:none}
#uiMore{min-width:44px;padding:4px 10px;font-size:20px}
#gsnd,#gfx,#quit{display:none!important}
#uiShade{position:fixed;inset:0;z-index:7;background:rgba(6,4,22,.45);display:none}#uiShade.on{display:block}
#uiPlayMenu{position:absolute;left:50%;transform:translateX(-50%);bottom:0;width:min(480px,100vw);max-height:80vh;overflow:auto;background:#171338;border:2px solid var(--gold);border-radius:20px 20px 0 0;padding:12px 14px 20px}
#uiPlayMenu .uiG{margin-top:10px}#uiPlayMenu button.off{opacity:.55;font-size:12.5px;white-space:normal}#uiPlayMenu button.out{border-color:#ff9a9a}#uiPlayMenu ul{margin:12px 0 0;padding-left:20px;font-size:15px;line-height:1.55}
.playing.ui-pick #pick{bottom:12px!important;z-index:8}.playing.ui-pick #uiX{z-index:9;top:64px}
#qc.ui-fold .steps,#qc.ui-fold .steps~p{display:none}
.uiHow{font-size:14px;padding:6px 14px;margin:0 0 2px}
@media(max-width:760px){#hud{flex-wrap:nowrap!important;gap:8px!important;padding:8px!important}#hud .t{display:none}#hud .r{flex-wrap:wrap;justify-content:flex-end}#pw{font-size:0!important}#pw::after{content:"✦ ใช้พลัง";font-size:14px}}
`; B.append(css);

const click=id=>{ const b=$(id); if(b) b.click(); };
const menuBtn=el('button','','☰'); menuBtn.id='uiBtn'; menuBtn.setAttribute('aria-label','เมนู');
const play=el('button','','▶ เริ่มเล่น'); play.id='uiPlay';
const info=el('button'); info.id='uiInfo';
const shut=el('button','','ปิด'); shut.id='uiX';
const menu=el('div','uiL'); menu.id='uiMenu'; const stages=el('div','uiL'); stages.id='uiStages';
B.append(menuBtn,play,info,shut,menu,stages);
const close=()=>{ menu.classList.remove('on'); stages.classList.remove('on'); B.classList.remove('ui-pick','ui-side','ui-card'); };
shut.onclick=()=>{ close(); if(B.classList.contains('playing')) resume(); };
const head=t=>{ const h=el('div','uiH',t), x=el('button','','✕'); x.setAttribute('aria-label','ปิด'); x.onclick=close; h.append(x); return h; };

/* เลือกด่าน */
play.onclick=()=>{ close(); stages.textContent=''; stages.append(head('เลือกด่าน')); [['start','ด่าน 1 แกนจักรวาล'],['start2','ด่าน 2 พิพากษากรรม'],['start3','ด่าน 3 บินเก็บบุญ']].forEach(([id,t])=>{ const b=el('button','st',t); b.onclick=()=>{ close(); click(id); }; stages.append(b); }); stages.classList.add('on'); };

/* ป้ายชื่อ: ปิดไว้ก่อน แตะฉากแล้วขึ้น 6 วินาที */
const labels=$('labels'); let pinned=false, lt=0;
click('lbl');
const peek=()=>{ if(pinned||B.classList.contains('playing')||B.classList.contains('touring')) return; labels.style.display=''; clearTimeout(lt); lt=setTimeout(()=>{ if(!pinned) labels.style.display='none'; },6000); };
let down=null; $('stage').addEventListener('pointerdown',e=>{ down=[e.clientX,e.clientY]; },true);
$('stage').addEventListener('pointerup',e=>{ if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<10) peek(); down=null; },true);
labels.addEventListener('click',()=>{ clearTimeout(lt); peek(); },true);

/* เมนู */
function draw(){
 menu.textContent=''; menu.append(head('เมนู'));
 const on=id=>$(id).getAttribute('aria-pressed')==='true';
 const group=(t,items)=>{ const g=el('div','uiG'); items.forEach(([label,fn,stay])=>{ const b=el('button','',label); b.onclick=()=>{ if(!stay) close(); fn(); if(stay) draw(); }; g.append(b); }); menu.append(el('h3','',t),g); };
 group('ผลงานของฉัน',[[$('mName').textContent||'ใส่ชื่อผู้เล่น',()=>click('mName')],['เลือกอวตาร',()=>B.classList.add('ui-pick')],['ลีดเดอร์บอร์ด',()=>click('mBoard')],['เกียรติบัตร',()=>click('mCert')]]);
 group('สำรวจจักรวาล',[['ทัวร์ 31 ภูมิ',()=>click('tour')],['บินไปยังภูมิ',()=>{ $('side').classList.remove('closed'); B.classList.add('ui-side'); }],['ดูสาธิต',()=>click('demo')],[$('sec').textContent,()=>click('sec')]]);
 group('มุมกล้อง',[['ภาพรวม',()=>click('home')],['ทั้งจักรวาล',()=>click('full')],[on('spin')?'หมุนเอง : เปิด':'หมุนเอง : ปิด',()=>click('spin'),1],[$('ql').textContent,()=>click('ql'),1]]);
 group('ตั้งค่า',[[on('snd')?'ดนตรี : เปิด':'ดนตรี : ปิด',()=>click('snd'),1],[pinned?'ป้ายชื่อ : แสดง':'ป้ายชื่อ : เมื่อแตะ',()=>{ pinned=!pinned; clearTimeout(lt); if((labels.style.display!=='none')!==pinned) click('lbl'); },1],[$('sky').textContent,()=>click('sky'),1]]);
}
menuBtn.onclick=()=>{ close(); draw(); menu.classList.add('on'); };
addEventListener('keydown',e=>{ if(e.key==='Escape') close(); });
$('pick').addEventListener('click',e=>{ if(!e.target.closest('button')) return; B.classList.remove('ui-pick'); if(B.classList.contains('playing')){ resume(); const g=B.classList.contains('s3')?COSMOS.game3:B.classList.contains('s2')?COSMOS.game2:COSMOS.game; if(g.S&&g.S.phase!=='intro') g.hud(); } });
$('list').addEventListener('click',e=>{ if(!e.target.closest('button')) return; B.classList.remove('ui-side'); setTimeout(()=>{ info.textContent='อ่านเรื่อง '+$('ct').textContent; info.classList.add('on'); },60); });
info.onclick=()=>{ close(); B.classList.add('ui-card'); };
$('home').addEventListener('click',()=>info.classList.remove('on'));
$('hellgo').addEventListener('click',close);

/* กล่องพลังอวตาร แสดง 3 วินาทีเมื่อเปลี่ยนตัว */
let wt=0, last=$('wn').textContent;
new MutationObserver(()=>{ const n=$('wn').textContent; if(n===last) return; last=n; B.classList.add('ui-who'); clearTimeout(wt); wt=setTimeout(()=>B.classList.remove('ui-who'),3000); }).observe($('who'),{childList:true,subtree:true,characterData:true});

/* ตอนเล่น: เมนู ⋯ (หยุดเวลาขณะเปิด) */
const C=COSMOS, more=el('button','','⋯'); more.id='uiMore'; more.setAttribute('aria-label','เมนูขณะเล่น'); $('quit').parentNode.append(more);
const shade=el('div'); shade.id='uiShade'; const pm=el('div'); pm.id='uiPlayMenu'; shade.append(pm); B.append(shade);
const HOW=[['ตอบคำถามจากเนื้อเรื่อง แล้วจะได้ชิ้นส่วนจักรวาล','แตะป้ายสีทองเพื่อวางให้ถูกที่','ตอบถูกครั้งแรกได้ 10 วางถูกครั้งแรกได้ 5'],
 ['อ่านบันทึกกรรมของดวงวิญญาณ','แตะภูมิที่ตรงกับกรรม หรือเปิดสมุดนิรยบาลช่วย','ถูกครั้งแรกได้ 10 ตอบเร็วโดยไม่เปิดสมุดได้โบนัส 5'],
 ['ลากนิ้วหรือเลื่อนเมาส์เพื่อบิน 4 ทิศ','เก็บดวงบุญแถวละ 1 ดวง หลบดวงบาป','ตอบคำถามที่ประตูเพื่อขึ้นสวรรค์ชั้นต่อไป']];
const stage=()=>B.classList.contains('s3')?2:B.classList.contains('s2')?1:0, game=()=>[C.game,C.game2,C.game3][stage()];
let since=0;
const resume=()=>{ const S=C.game2&&C.game2.S; if(C.paused&&S&&S.t0) S.t0+=performance.now()-since; C.paused=false; };
const shut2=()=>{ shade.classList.remove('on'); B.classList.remove('ui-pick'); resume(); };
function playMenu(){
 const n=stage(), S=game().S, can=S&&(S.power||S.phase==='intro');
 pm.textContent=''; const h=el('div','uiH','พักเกม'), x=el('button','','✕'); x.setAttribute('aria-label','เล่นต่อ'); x.onclick=shut2; h.append(x); pm.append(h);
 const g=el('div','uiG'); pm.append(g);
 const add=(t,fn)=>{ const b=el('button','',t); b.onclick=fn; g.append(b); return b; };
 const on=id=>$(id).getAttribute('aria-pressed')==='true';
 add(on('gsnd')?'ดนตรี : เปิด':'ดนตรี : ปิด',()=>{ click('gsnd'); playMenu(); });
 add(on('gfx')?'เสียง : เปิด':'เสียง : ปิด',()=>{ click('gfx'); playMenu(); });
 add($('ql').textContent,()=>{ click('ql'); playMenu(); });
 if(n<2) add('จัดมุมกล้องใหม่',()=>{ shut2(); game().view(); });
 add('วิธีเล่น',()=>{ if(pm.querySelector('ul')) return; const u=el('ul'); HOW[n].forEach(t=>u.append(el('li','',t))); pm.append(u); });
 add(can?'เปลี่ยนอวตาร':'ใช้พลังแล้ว เปลี่ยนอวตารไม่ได้',()=>{ if(!can){ return; } pm.textContent=''; const h2=el('div','uiH','เลือกอวตาร'), y=el('button','','✕'); y.onclick=shut2; h2.append(y); pm.append(h2); shade.classList.remove('on'); B.classList.add('ui-pick'); }).classList.toggle('off',!can);
 add('ออกจากด่าน',()=>{ shut2(); click('quit'); }).classList.add('out');
}
more.onclick=()=>{ if(!C.paused){ since=performance.now(); C.paused=true; } playMenu(); shade.classList.add('on'); };
shade.onclick=e=>{ if(e.target===shade) shut2(); };
let was=false; new MutationObserver(()=>{ const p=B.classList.contains('playing'); if(p&&!was) close(); if(!p&&was) shut2(); was=p; }).observe(B,{attributes:true,attributeFilter:['class']});
/* หน้าเริ่มด่าน: พับวิธีเล่นไว้ */
const qc=$('qc');
new MutationObserver(()=>{ const u=qc.querySelector('.steps'); if(!u){ qc.classList.remove('ui-fold'); return; } if(qc.querySelector('.uiHow')) return; qc.classList.add('ui-fold'); const b=el('button','uiHow','วิธีเล่น'); b.onclick=()=>qc.classList.toggle('ui-fold'); u.before(b); }).observe(qc,{childList:true});
}
