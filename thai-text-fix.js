/* thai-text-fix.js
   แก้ข้อความไทยบนเกียรติบัตรเอียงขวา ล้นกรอบ หรือสีไล่โทนขึ้นไม่ครบตัวอักษร ใน iPad และ iPhone
   วิธีทำ: วัดความกว้างข้อความจากหน้าเว็บแทนค่าจาก canvas แล้ววาดจากขอบซ้ายที่คำนวณเอง
   ต้องเรียกไฟล์นี้ก่อนไฟล์อื่นของเกม  เปิดใช้เฉพาะเครื่อง Apple  (ทดสอบบนเครื่องอื่น ต่อท้ายลิงก์ด้วย ?textfix=1) */
(()=>{'use strict';
 const ua=navigator.userAgent||'',apple=/iP(ad|hone|od)/.test(ua)||(/Mac/.test(ua)&&(navigator.maxTouchPoints>1||/Apple/.test(navigator.vendor||'')));
 if(!apple&&!/[?&]textfix=1/.test(location.search))return;
 const C=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype;if(!C||C.__thaiFix)return;C.__thaiFix=1;
 const fill=C.fillText,stroke=C.strokeText,meas=C.measureText,TH=/[\u0E00-\u0E7F]/,NS='http://www.w3.org/2000/svg';
 let host,cache=new Map(),scale=new Map();
 // แยกค่า font เช่น "600 30px Sarabun, sans-serif"
 const parse=f=>{const m=/^(.*?)(\d*\.?\d+)px(?:\/\S+)?\s+(.+)$/.exec(f);if(!m)return null;const w=/\b([1-9]00|bold)\b/.exec(m[1]);return{px:+m[2],fam:m[3],w:w?(w[1]==='bold'?'700':w[1]):'400',it:/italic|oblique/.test(m[1])?'italic':'normal',pre:m[1]}};
 const key=p=>p.it+p.w+p.fam;
 // ความกว้างจริงที่ขนาด 100px วัดจากหน้าเว็บ และหักการขยายตัวอักษรของเครื่องออก
 const dom=(s,p)=>{const k=key(p)+'\n'+s;let v=cache.get(k);if(v!==undefined)return v;
  if(!host||!host.isConnected){if(!document.body)return null;host=document.createElement('div');host.setAttribute('aria-hidden','true');host.style.cssText='position:fixed;left:0;top:0;width:0;height:0;overflow:hidden;visibility:hidden;contain:layout style;pointer-events:none';document.body.append(host)}
  const e=document.createElement('span');e.style.cssText='all:initial;position:absolute;left:0;top:0;display:inline-block;white-space:pre;line-height:1;letter-spacing:0;word-spacing:0;-webkit-text-size-adjust:none;text-size-adjust:none';e.style.fontFamily=p.fam;e.style.fontWeight=p.w;e.style.fontStyle=p.it;e.style.fontSize='100px';e.textContent=s;
  const r=document.createElement('div');r.style.cssText='all:initial;position:absolute;display:block;width:1px;height:1em;font-size:100px;-webkit-text-size-adjust:none';host.append(e,r);const z=r.getBoundingClientRect().height/100||1;v=e.getBoundingClientRect().width/z;e.remove();r.remove();
  let ok=1;try{ok=document.fonts.check(p.it+' '+p.w+' 20px '+p.fam,s)}catch(x){}
  if(!(v>0))return null;if(ok&&cache.size<4000)cache.set(k,v);return v};
 // เทียบขนาดตัวอักษรที่ canvas วาดจริงกับที่ควรเป็น โดยนับจากจุดสีที่วาดออกมา
 const fit=p=>{const k=key(p);if(scale.has(k))return scale.get(k);let q=1;const T='กรมบทนาคม';try{const w=dom(T,p),c=document.createElement('canvas');c.width=1500;c.height=260;const g=c.getContext('2d',{willReadFrequently:true});g.font=p.pre+'100px '+p.fam;g.textAlign='left';fill.call(g,T,60,170);const d=g.getImageData(0,0,1500,260).data;let a=1e9,b=-1;for(let y=0;y<260;y+=2)for(let x=0;x<1500;x++)if(d[(y*1500+x)*4+3]>120){if(x<a)a=x;if(x>b)b=x}const ink=b-a;if(w&&ink>50){const r=w/ink;if(r<.93||r>1.16)q=Math.min(2,Math.max(.4,r*.97))}}catch(x){}
  let ok=1;try{ok=document.fonts.check(p.w+' 20px '+p.fam,T)}catch(x){}if(ok)scale.set(k,q);return q};
 const own=g=>g.letterSpacing&&parseFloat(g.letterSpacing)||g.direction==='rtl';
 C.measureText=function(s){const m=meas.call(this,s);s=String(s);if(!TH.test(s)||own(this))return m;const p=parse(this.font),w=p&&dom(s,p);if(!w)return m;const W=w*p.px/100;return new Proxy(m,{get:(o,k)=>k==='width'?W:typeof o[k]==='function'?o[k].bind(o):o[k]})};
 // สีไล่โทน: วาดตัวอักษรสีทึบบนแผ่นพักก่อน แล้วเทสีทับเฉพาะตัวอักษร สีจึงครบทุกตัว
 let pad;const tint=(g,base,sty,s,x,y)=>{const f=g[sty],c=g.canvas;if(typeof f==='string'||!c||!c.width||!g.getTransform)return base.call(g,s,x,y);
  pad=pad||document.createElement('canvas');pad.width=c.width;pad.height=c.height;const o=pad.getContext('2d'),m=g.getTransform();if(!o)return base.call(g,s,x,y);o.setTransform(m);o.font=g.font;o.textAlign='left';o.textBaseline=g.textBaseline;o.lineWidth=g.lineWidth;o.lineJoin=g.lineJoin;o.lineCap=g.lineCap;o.miterLimit=g.miterLimit;o[sty]='#000';base.call(o,s,x,y);
  o.globalCompositeOperation='source-in';o.fillStyle=f;const i=m.inverse(),W=c.width,H=c.height;o.beginPath();[[0,0],[W,0],[W,H],[0,H]].forEach(([a,b],n)=>{const q=new DOMPoint(a,b).matrixTransform(i);n?o.lineTo(q.x,q.y):o.moveTo(q.x,q.y)});o.closePath();o.fill();
  g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(pad,0,0);g.restore();pad.width=pad.height=1};
 const draw=(base,sty)=>function(s,x,y,mx){s=String(s);const p=TH.test(s)&&!own(this)&&parse(this.font),w=p&&dom(s,p);if(!w){const n=!own(this)&&/\S/.test(s)&&parse(this.font),q=n&&TH.test(s)===false&&scale.get(key(n))||1,f0=this.font;if(q!==1)this.font=n.pre+n.px*q+'px '+n.fam;mx===undefined?base.call(this,s,x,y):base.call(this,s,x,y,mx);if(q!==1)this.font=f0;return}
  let W=w*p.px/100,sx=1;if(mx>0&&W>mx){sx=mx/W;W=mx}const a=this.textAlign,left=a==='center'?x-W/2:a==='right'||a==='end'?x-W:x,q=fit(p);
  const f0=this.font;this.textAlign='left';if(q!==1)this.font=p.pre+p.px*q+'px '+p.fam;
  if(sx!==1){this.save();this.translate(left,y);this.scale(sx,1);tint(this,base,sty,s,0,0);this.restore()}else tint(this,base,sty,s,left,y);
  this.textAlign=a;if(q!==1)this.font=f0};
 C.fillText=draw(fill,'fillStyle');C.strokeText=draw(stroke,'strokeStyle');
})();
