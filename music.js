/* ดนตรีไทยแต่งใหม่สำหรับเกม 9 เพลง บันทึกเป็นไฟล์เสียงไว้ล่วงหน้า (mus_*.js) เล่นวนต่อกันสนิท
   การเล่นอยู่ในระบบเสียงของเครื่องทั้งหมด ภาพจะหนักแค่ไหนเสียงก็ไม่ขาด */
window.MUSIC=(()=>{
const LEN={"land": 43.52, "grand": 61.44, "heaven": 51.2, "brahma": 53.76, "hell": 38.4, "ghost": 43.52, "judge": 26.88, "soar": 40.96, "play": 37.12}, PRE=.5;
const PLACE=k=>/^h\d$|^hell$/.test(k)?'hell':/^(preta|asura|fish)$/.test(k)?'ghost':/^(catu|dao|era|fa|yama|dusit|nimma|para)$/.test(k)?'heaven':/^(rupa|arupa)$/.test(k)?'brahma':/^(jambu|uttara|pubba|amara|himma|tiracchan)$/.test(k)?'land':'grand';
const wait={}, raw=k=>wait[k]=wait[k]||new Promise((ok,no)=>{ const s=document.createElement('script'); s.src='mus_'+k+'.js'; s.onload=()=>{ const b=atob(MUSB[k]), u=new Uint8Array(b.length); for(let i=0;i<b.length;i++) u[i]=b.charCodeAt(i); delete MUSB[k]; s.remove(); ok(u); }; s.onerror=()=>{ delete wait[k]; no(k); }; document.head.append(s); });
const bufs=new Map(), get=async(a,k)=>{ if(bufs.has(k)){ const b=bufs.get(k); bufs.delete(k); bufs.set(k,b); return b; } const u=await raw(k), b=await new Promise((ok,no)=>{ const p=a.decodeAudioData(u.buffer.slice(0),ok,no); if(p&&p.catch) p.catch(no); }); bufs.set(k,b); while(bufs.size>4) bufs.delete(bufs.keys().next().value); return b; };
let a=null,on=false,want='',cur='',now=null,busy=false;
const fade=(n,v,s)=>{ const t=a.currentTime,g=n.g.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value,t); g.linearRampToValueAtTime(v,t+s); };
const drop=(n,s)=>{ if(!n) return; fade(n,0,s); n.src.stop(a.currentTime+s+.05); };
async function go(){ if(busy||!on||want===cur) return; busy=true; const k=want; try{ const b=await get(a,k); if(on&&want===k){ const src=a.createBufferSource(), g=a.createGain(); src.buffer=b; src.loop=true; src.loopStart=PRE*.5; src.loopEnd=PRE*.5+LEN[k]; g.gain.value=0; src.connect(g).connect(a.destination); src.start(a.currentTime+.02,PRE*.5); const n={src,g}; drop(now,1.4); now=n; fade(n,.92,cur?1.4:.5); cur=k; } }catch(e){ if(want===k) want=cur; } busy=false; if(on&&want!==cur) go(); }
return {LEN,PLACE,on:()=>on,get cur(){return cur},mood:k=>{ if(k===want) return; want=k; go(); },start(ac,k){ a=ac; if(on) return; on=true; want=k; cur=''; go(); },stop(){ on=false; if(a) drop(now,.25); now=null; cur=''; }}; })();
