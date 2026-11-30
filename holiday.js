/* Святкове оформлення Zentra.
   Вмикається саме в межах дат нижче і саме вимикається, прибирати вручну не треба.
   Перегляд поза датами: ?xmas=3 різдвяний вечір (основний), ?xmas=1 сніжний день, ?xmas=4 день із зеленим, ?xmas=2 зимова ніч, ?xmas=0 вимкнути. */
(()=>{
'use strict';
const FROM=new Date(2026,10,30);  // з 30 листопада
const TO=new Date(2027,0,8);      // до 7 січня включно
const NICK=new Date(2026,11,7);   // до 6 грудня включно підпис «від Миколая»
const NY=new Date(2027,0,1);      // до цієї миті йде відлік
const STYLE=3;                    // настрій для відвідувачів: 3 різдвяний вечір, 1 сніжний день, 4 день із зеленим, 2 зимова ніч
const OFFER=null;                 // окрема святкова знижка, наприклад {pct:10,until:'7 січня'}; null = без неї
const LOGO='';                    // святковий логотип: шлях до файла, наприклад '/img/logo-xmas.svg'; '' = звичайний
const LOGO_H=24;                  // висота святкового логотипа в шапці, px

const q=/[?&]xmas=(\d)/.exec(location.search);
const now=new Date();
const v=q?+q[1]:(now>=FROM&&now<TO?STYLE:0);
if(!v||v>4)return;
const base=v===4?1:v;             // 4 = той самий день, лише з зеленим замість частини червоного

const root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hero=document.querySelector('.hero');
const $=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html)e.innerHTML=html;return e};
root.classList.add('xm','xm'+base);
if(v===4)root.classList.add('xm4');

const FLAKE='M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M12 6 9.8 4M12 6l2.2-2M12 18l-2.2 2M12 18l2.2 2';
const css=document.createElement('style');
css.textContent=`
html.xm{--xm-wire:#7c8494;
--xm-flake:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.8' stroke-linecap='round'%3E%3Cpath d='${FLAKE}'/%3E%3C/svg%3E")}
html.xm1{--bg:#dbe8f6;--xm-acc:#b3162b;--xm-btn:#c21a2e;--xm-btn2:#d32a3e;--xm-btnc:#fff;--xm-sh:170,20,40;
--xm-sky:linear-gradient(180deg,#cbe1f6 0%,#e0edf9 58%,#f1f7fd 100%);
--xm-kick:#b3162b;--xm-chipbg:#fff;--xm-chipc:#0b0b0b;--xm-chipln:rgba(194,26,46,.32);
--xm-band:linear-gradient(135deg,#cc1a33,#960a20);--xm-go:#fff;--xm-goc:#0b0b0b;--xm-fh:#d2e2f2}
html.xm2{--bg:#dde3f3;--xm-acc:#27397a;--xm-btn:#f0b429;--xm-btn2:#f7c443;--xm-btnc:#1a1405;--xm-sh:160,110,0;
--xm-sky:linear-gradient(180deg,#070d26 0%,#14204d 56%,#27397a 100%);
--xm-kick:#f5cf6b;--xm-chipbg:rgba(255,255,255,.12);--xm-chipc:#fff;--xm-chipln:rgba(255,255,255,.26);
--xm-band:linear-gradient(135deg,#1b2a5c,#070d26);--xm-go:#f0b429;--xm-goc:#1a1405;--xm-fh:#d2d9ec}
html.xm3{--bg:#e6efe9;--xm-acc:#0f5a41;--xm-btn:#b3162b;--xm-btn2:#c9263b;--xm-btnc:#fff;--xm-sh:150,20,35;
--xm-sky:linear-gradient(180deg,#0a2f22 0%,#12493a 60%,#1c6149 100%);
--xm-kick:#f5cf6b;--xm-chipbg:rgba(255,255,255,.12);--xm-chipc:#fff;--xm-chipln:rgba(245,207,107,.45);
--xm-band:linear-gradient(135deg,#14523a,#0a2f22);--xm-go:#f5cf6b;--xm-goc:#1a1405;--xm-fh:#d2e1d8}
html.xm4{--xm-acc:#0f5a41;--xm-band:linear-gradient(135deg,#17603f,#0a3a27);--xm-go:#c21a2e;--xm-goc:#fff}
html.xm4 .xm-band-in{box-shadow:0 24px 50px -28px rgba(10,58,39,.6)}

html.xm .pill.dark{color:var(--xm-btnc);--sh:var(--xm-sh);background:linear-gradient(180deg,rgba(255,255,255,.24),rgba(255,255,255,.05) 46%,rgba(255,255,255,0) 54%,rgba(255,255,255,.1)),var(--xm-btn)}
html.xm .pill.dark:hover{background:linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,.07) 46%,rgba(255,255,255,0) 54%,rgba(255,255,255,.12)),var(--xm-btn2)}

html.xm .hero{--xm-b:clamp(170px,20vw,300px);background:var(--xm-sky);padding-bottom:calc(var(--xm-b)*.62 + 24px)}
@media (max-width:640px){html.xm .hero{padding-bottom:calc(var(--xm-b)*1.08 + 20px)}}
html.xm1 .hero .grid{opacity:.45}
html.xm2 .hero .grid,html.xm3 .hero .grid{opacity:.12;filter:invert(1)}
html.xm2 .hero .copy,html.xm3 .hero .copy{color:#fff;--ink:#fff;--ink2:#e3e8f2;--muted:#c6cede;--line:rgba(255,255,255,.18)}
html.xm2 .hero .pill.light,html.xm3 .hero .pill.light{background:rgba(255,255,255,.14);color:#fff}
html.xm2 .hero .proof a,html.xm3 .hero .proof a{text-decoration-color:rgba(255,255,255,.4)}
html.xm2 .hero .proof b,html.xm3 .hero .proof b{color:#fff}
html.xm .hero .copy .eyebrow{color:var(--xm-kick)}
.xm-sky{position:absolute;inset:0;z-index:-1;pointer-events:none}
html.xm1 .xm-sky{background:radial-gradient(38% 34% at 84% 12%,rgba(255,255,255,.95),transparent 72%)}
html.xm2 .xm-sky{background:radial-gradient(50% 40% at 82% 14%,rgba(150,175,255,.16),transparent 70%)}
html.xm3 .xm-sky{background:radial-gradient(60% 46% at 50% 0,rgba(190,255,228,.11),transparent 70%),radial-gradient(70% 26% at 50% 80%,rgba(225,255,240,.09),transparent 72%)}
.xm-moon{position:absolute;top:clamp(84px,13vh,128px);right:max(7vw,18px);width:clamp(52px,7vw,96px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 36% 34%,#fffbe6,#f5e2a0);box-shadow:0 0 0 12px rgba(255,240,180,.07),0 0 70px 14px rgba(255,236,170,.34)}
.xm-scene{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.xm-scene canvas{display:block}
.xm-ly{position:absolute;bottom:0;will-change:transform}
.xm-ly>canvas{position:absolute;left:0;bottom:0}
.xm-dyn{position:absolute;left:0;top:0}
.xm-li{position:absolute;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:currentColor;box-shadow:0 0 6px 2px currentColor;animation:xm-tw 2.2s ease-in-out infinite;animation-delay:var(--d)}
.xm-sg{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(255,222,140,.6),rgba(255,205,100,0) 66%);animation:xm-pulse 3.2s ease-in-out infinite}
.xm-gl{position:absolute;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;opacity:0;background:radial-gradient(circle,currentColor 0 1px,transparent 2.2px),linear-gradient(currentColor,currentColor) 50%/1px 100% no-repeat,linear-gradient(currentColor,currentColor) 50%/100% 1px no-repeat;animation:xm-gl 6s ease-in-out infinite;animation-delay:var(--d)}
@keyframes xm-pulse{50%{opacity:.5;transform:scale(.86)}}
@keyframes xm-gl{0%,84%,100%{opacity:0;transform:scale(.3)}91%{opacity:1;transform:scale(1)}}

.xm-chip{display:inline-flex;align-items:center;gap:10px;max-width:100%;margin:0 0 16px;padding:10px 18px 10px 13px;border-radius:24px;background:var(--xm-chipbg);box-shadow:0 0 0 1.5px var(--xm-chipln),0 8px 22px rgba(0,0,0,.08);font-size:15px;font-weight:600;line-height:1.3;color:var(--xm-chipc);text-align:left;text-wrap:balance;animation:xm-in .7s var(--soft) .15s both}
.xm-chip svg{flex:none;width:20px;height:20px;color:var(--xm-kick)}
.xm-chip i{flex:none;font-style:normal;opacity:.5;transition:translate .3s var(--soft)}
.xm-chip:hover i{translate:3px 0}
@keyframes xm-in{from{opacity:0;translate:0 8px}}
@keyframes xm-tw{50%{opacity:.35}}

.xm-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40}

.xm-gar{position:absolute;top:calc(100% - 2px);left:26px;right:26px;height:40px;pointer-events:none}
.xm-gar svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.xm-gar path{fill:none;stroke:var(--xm-wire);stroke-width:1.5;vector-effect:non-scaling-stroke}
.xm-gar .b{position:absolute;display:block;width:9px;height:12px;margin:3px 0 0 -4.5px;border-radius:50%/42% 42% 58% 58%;background:currentColor;box-shadow:0 0 9px currentColor;animation:xm-tw 2.6s ease-in-out infinite;animation-delay:var(--d)}
.xm-gar .b::before{content:'';position:absolute;left:50%;top:-4px;width:5px;height:5px;margin-left:-2.5px;border-radius:1px;background:var(--xm-wire)}
.xm-logo{display:block;width:auto;height:${LOGO_H}px}

html.xm :is(.plan,.flow,.term,.xm-band-in){position:relative}
.xm-cap{position:absolute;left:0;width:100%;pointer-events:none;z-index:3;transform-origin:50% 100%}
.xm-cap.jolt{animation:xm-jolt .6s var(--soft)}
@keyframes xm-jolt{18%{transform:translateY(-4px) rotate(-.6deg)}40%{transform:translateY(1px) rotate(.4deg)}62%{transform:translateY(-1px) rotate(-.15deg)}}
html.xm .head::before{content:'';flex:none;width:26px;height:26px;background:var(--xm-acc);-webkit-mask:var(--xm-flake) center/contain no-repeat;mask:var(--xm-flake) center/contain no-repeat}

.xm-band{padding:clamp(80px,10vw,128px) 0 0}
.xm-band-in{isolation:isolate;display:grid;grid-template-columns:auto 1fr;align-items:center;gap:clamp(24px,4.4vw,60px);padding:clamp(28px,4.4vw,52px);border-radius:var(--r);background:var(--xm-band);color:#fff;box-shadow:0 24px 50px -28px rgba(var(--xm-sh),.55)}
.xm-band-bg{position:absolute;inset:0;z-index:-1;overflow:hidden;border-radius:inherit;pointer-events:none;background:radial-gradient(55% 90% at 90% -10%,rgba(255,222,140,.2),transparent 62%),radial-gradient(45% 80% at 0% 115%,rgba(255,255,255,.09),transparent 60%)}
.xm-eb{font:500 13px/1.4 var(--mono);letter-spacing:.1em;text-transform:uppercase;opacity:.85;margin-bottom:12px}
.xm-cd{display:flex;gap:8px}
.xm-cd div{min-width:74px;padding:14px 8px 11px;border-radius:16px;background:rgba(255,255,255,.14);box-shadow:inset 0 0 0 1px rgba(255,255,255,.2);text-align:center}
.xm-cd b{display:block;font:600 clamp(26px,3vw,36px)/1 var(--mono);font-variant-numeric:tabular-nums;letter-spacing:-.02em}
.xm-cd span{display:block;margin-top:7px;font-size:12px;opacity:.85}
.xm-band h2{font-size:clamp(26px,3.2vw,40px);line-height:1.1;letter-spacing:-.025em;text-wrap:balance}
.xm-band-c p{margin-top:10px;font-size:clamp(16px,1.4vw,19px);line-height:1.45;opacity:.92;max-width:46ch;text-wrap:pretty}
.xm-band-c .pill{margin-top:20px;background:var(--xm-go);color:var(--xm-goc);font-weight:600}
.xm-band.ny .xm-band-in{grid-template-columns:1fr;text-align:center;justify-items:center}

.xm-old{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin-bottom:4px;font-size:.56em;font-weight:500;letter-spacing:-.01em;color:var(--muted)}
.xm-old s{text-decoration-color:var(--xm-btn);text-decoration-thickness:2px}
.xm-new{display:block;color:var(--xm-acc)}
.xm-tag{padding:4px 9px;border-radius:99px;background:var(--xm-btn);color:var(--xm-btnc);font-size:12px;font-style:normal;font-weight:600;letter-spacing:0;line-height:1.2;white-space:nowrap}

.xm-foot{margin-top:clamp(56px,8vw,96px);pointer-events:none}
.xm-foot p{text-align:center;padding:0 16px 14px;font-size:clamp(20px,2.4vw,28px);font-weight:600;letter-spacing:-.02em;color:var(--ink);text-wrap:balance}
.xm-foot div{position:relative;height:max(96px,11.8vw)}
.xm-foot canvas{position:absolute;inset:0;width:100%;height:100%}
html.xm footer{background:#fff}

.xm-sw{position:fixed;left:12px;bottom:12px;z-index:70;display:flex;flex-wrap:wrap;max-width:calc(100vw - 24px);gap:4px;padding:5px;border-radius:14px;background:#0b0b0b;color:#fff;font-size:13px;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.xm-sw a{padding:6px 10px;border-radius:10px;color:inherit;opacity:.65;white-space:nowrap}
.xm-sw a[aria-current]{background:#fff;color:#0b0b0b;opacity:1}
@media (max-width:760px){
  .xm-band-in{grid-template-columns:1fr}
  .xm-cd div{flex:1;min-width:0}
}
@media (max-width:700px){.xm-chip{font-size:14px}.xm-sw{bottom:78px}.xm-moon{top:76px}}
@media (prefers-reduced-motion: reduce){.xm-chip,.xm-gar .b,.xm-li,.xm-sg,.xm-cap{animation:none}.xm-gl{animation:none;opacity:.6;transform:none}}
`;
document.head.appendChild(css);

const meta=document.querySelector('meta[name="theme-color"]');
if(meta)meta.content=['#cbe1f6','#070d26','#0a2f22'][base-1];

/* посилання на бота з міткою свята; мітку сторінки вже проставив основний скрипт */
const cta=document.getElementById('cta');
const bot=cta?cta.href.replace(/_hero\b/,'_xmas'):'https://t.me/ZentraUa_bot?start=auto_xmas';
const who=now<NICK?'Подарунок від Миколая':'Новорічний подарунок';
const first=document.getElementById('first');
const hasFirst=!!(first&&!first.hidden);

/* ціни: справжня ціна закреслена, нижче та сама мінус знижка.
   Лише там, де знижка справді діє: 20% першому клієнтові в ніші або OFFER */
const pct=OFFER?OFFER.pct:hasFirst?20:0;
if(pct){
  /* у HTML тисячі розділені &nbsp; (U+00A0), тому ловимо будь-який пробіл */
  const nb=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
  const cut=t=>t.replace(/\d{1,3}(?:[\s  ]\d{3})*/g,m=>nb(Math.round(+m.replace(/\D/g,'')*(100-pct)/10000)*100));
  const tag=OFFER?`−${pct}% до ${OFFER.until}`:`−${pct}% першому клієнтові`;
  document.querySelectorAll('#prices .cost').forEach(el=>{
    const old=el.textContent.trim();
    el.innerHTML=`<span class="xm-old"><s>${old}</s><em class="xm-tag">${tag}</em></span><span class="xm-new">${cut(old)}</span>`;
  });
  /* «на 1 500–2 500 грн дешевше, ніж окремо» теж рахуємо від нових цін */
  document.querySelectorAll('#prices .sets .was').forEach(el=>{el.textContent=cut(el.textContent)});
}
const SNOWFLAKE=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="${FLAKE}"/></svg>`;

/* ===== спільне для снігу, пейзажу і пташки ===== */
const RNG=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rand=Math.random;
const lerp=(a,b,t)=>a+(b-a)*t;
const cl=(x,a,b)=>x<a?a:x>b?b:x;
const sstep=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const noise=R=>{const a=Array.from({length:256},R);return x=>{const i=Math.floor(x),f=x-i;return lerp(a[i&255],a[i+1&255],f*f*(3-2*f))}};
const fbm=R=>{const n=noise(R);return x=>n(x)*.52+n(x*2.13+17)*.26+n(x*4.37+31)*.14+n(x*8.9+5)*.08-.5};
const rgba=(h,a)=>`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`;
const DPR=m=>Math.min(m,devicePixelRatio||1);
let T=0;                                                 // час анімації, с
const wind=()=>10+18*Math.sin(T*.21)+30*Math.max(0,Math.sin(T*.09+2))**6;   // вітер із поривами, px/с
const P={x:-1e4,y:-1e4,vx:0,vy:0,t:0,mouse:true};        // курсор і його швидкість
const live=[];                                           // видимі снігові шапки на картках

const PAL={
  1:{mb:'#c3d7ea',mbs:'#f3f7fc',mf:'#a9c3db',mfs:'#f8fbfe',fog:'#e2edf8',far:'#86a9b0',fars:'#e8f0f6',hill:'#f5f9fd',hills:'#cfdeee',mid:'#2d6b55',mids:'#ffffff',near:'#1e5b45',snow:'#ffffff',shade:'#d3e1ef',wall:'#8a5a3c',log:'#64402a',roof:'#4a3122',win:'#ffd36b',star:'',edge:'rgba(45,85,145,.55)',capsh:'rgba(40,70,110,.26)',smk:'#9aaabb',gl:'#5f9bd6'},
  2:{mb:'#2b4182',mbs:'#8a9fd6',mf:'#213469',mfs:'#b3c2ea',fog:'#27397a',far:'#1a2a5a',fars:'#6a7eb6',hill:'#c6d1ee',hills:'#8d9ccb',mid:'#13294a',mids:'#e6ecfb',near:'#0b1d33',snow:'#eef2fd',shade:'#c1cbe7',wall:'#4a3530',log:'#2d201c',roof:'#241915',win:'#ffd36b',star:'#ffffff',edge:'rgba(30,45,100,.55)',capsh:'rgba(20,30,80,.3)',smk:'#d4dcf2',gl:'#a9c4ff'},
  3:{mb:'#1d6650',mbs:'#73a892',mf:'#165741',mfs:'#9ec7b3',fog:'#1c6149',far:'#134a36',fars:'#5f927b',hill:'#d6e6dc',hills:'#a2c1b0',mid:'#0c3a29',mids:'#eef4ee',near:'#082a1d',snow:'#fbfefc',shade:'#cddfd4',wall:'#5b3a26',log:'#3d2619',roof:'#2e1d13',win:'#ffd36b',star:'#f7d77e',edge:'rgba(15,60,45,.55)',capsh:'rgba(10,45,30,.28)',smk:'#e8f1ec',gl:'#e4f7ee'}
}[base];
if(v===4)Object.assign(PAL,{mid:'#14573d',near:'#0f4a33'});
const sprite=(n,f)=>{const s=$('canvas');s.width=s.height=n;f(s.getContext('2d'),n);return s};
const glow=(col,a)=>(x,n)=>{const r=n/2,g=x.createRadialGradient(r,r,0,r,r,r);g.addColorStop(0,rgba(col,a));g.addColorStop(.3,rgba(col,a*.8));g.addColorStop(1,rgba(col,0));x.fillStyle=g;x.fillRect(0,0,n,n)};
const SOFT=sprite(32,glow('#ffffff',1));
const SMOKE=sprite(32,glow(PAL.smk,1));
const BOKEH=sprite(48,(x,n)=>{const g=x.createRadialGradient(24,24,0,24,24,24);g.addColorStop(0,'rgba(255,255,255,.6)');g.addColorStop(.72,'rgba(255,255,255,.42)');g.addColorStop(.88,'rgba(255,255,255,.16)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,n,n)});
/* близькі сніжинки: тонкі кристали з різними гілочками */
const CRYS=[0,1,2].map(k=>sprite(64,(x,n)=>{
  const R=n/2-6;x.translate(n/2,n/2);x.lineCap=x.lineJoin='round';
  x.strokeStyle='#fff';x.lineWidth=k===1?3.3:2.9;x.shadowColor=PAL.edge;x.shadowBlur=3.5;
  const br=(a,l)=>{x.moveTo(0,-a);x.lineTo(-l*.75,-a-l);x.moveTo(0,-a);x.lineTo(l*.75,-a-l)};
  x.beginPath();
  for(let i=0;i<6;i++){
    x.moveTo(0,0);x.lineTo(0,-R);
    if(k===0){br(R*.34,R*.22);br(R*.58,R*.18);br(R*.8,R*.1)}
    else if(k===1){br(R*.5,R*.3);x.moveTo(-R*.14,-R*.2);x.lineTo(0,-R*.3);x.lineTo(R*.14,-R*.2)}
    else{br(R*.28,R*.12);br(R*.48,R*.2);br(R*.68,R*.14);br(R*.86,R*.07)}
    x.rotate(Math.PI/3);
  }
  x.stroke();
  x.shadowBlur=0;x.fillStyle='#fff';x.beginPath();
  for(let i=0;i<6;i++){const a=i*Math.PI/3;x.lineTo(Math.sin(a)*R*.15,-Math.cos(a)*R*.15)}
  x.closePath();x.fill();
}));

/* ялинка ярусами: кінчики гілок звисають, у кожної свій малюнок */
const spruce=(R,x,y,h,wr)=>{
  const n=cl(Math.round(h/12),4,13),w=h*wr,top=y-h,tk=Math.max(1,h*.045),p=new Path2D(),tips=[];
  const side=()=>{
    const s=[];let px=0,py=top;
    for(let i=0;i<n;i++){
      const f=(i+1)/n,ty=top+h*(.05+.85*f)+h/n*.25*(R()-.5),tw=w/2*(.12+.88*f**.95)*(.86+.28*R());
      s.push({c:[lerp(px,tw,.55),lerp(py,ty,.2)-h/n*.12],p:[tw,ty]});
      const last=i===n-1,ix=last?tk:tw*(.28+.14*R()),iy=last?y-h*.06:ty-h/n*(.42+.25*R());
      s.push({c:[lerp(tw,ix,.4),ty+h/n*.08],p:[ix,iy]});
      px=ix;py=iy;
    }
    return s;
  };
  const r=side(),l=side(),e=l[l.length-1].p;
  p.moveTo(x,top);
  for(const s of r)p.quadraticCurveTo(x+s.c[0],s.c[1],x+s.p[0],s.p[1]);
  p.lineTo(x+tk,y);p.lineTo(x-tk,y);p.lineTo(x-e[0],e[1]);
  for(let j=l.length-1;j>=0;j--){const to=j?l[j-1].p:[0,top];p.quadraticCurveTo(x-l[j].c[0],l[j].c[1],x-to[0],to[1])}
  p.closePath();
  for(let i=0;i<r.length;i+=2)tips.push([x+r[i].p[0],r[i].p[1]],[x-l[i].p[0],l[i].p[1]]);
  return{p,tips,top,w};
};
/* сніг лягає на верхні краї гілок: заливаємо силует снігом, а поверх той самий силует, зсунутий трохи вниз */
const tree=(g,R,x,y,h,o)=>{
  const t=spruce(R,x,y,h,o.wr||.42),s=Math.max(1,h*(o.k||.03));
  g.fillStyle=o.s;g.fill(t.p);
  g.save();g.clip(t.p);
  g.translate(0,s);g.fillStyle=o.c;g.fill(t.p);
  if(o.dots!=null){g.translate(0,s*1.7);g.fillStyle='rgba(0,0,0,.2)';g.fill(t.p);g.translate(0,-s*1.7)}
  g.translate(0,-s);
  if(o.lit!==false){
    const gr=g.createLinearGradient(x-t.w/2,0,x+t.w/2,0);
    gr.addColorStop(0,'rgba(255,255,255,.08)');gr.addColorStop(.5,'rgba(255,255,255,0)');gr.addColorStop(.52,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.2)');
    g.fillStyle=gr;g.fillRect(x-t.w/2-4,t.top,t.w+8,h);
  }
  if(o.dots){
    g.fillStyle=o.s;
    for(let i=0,m=Math.round(h*h*o.dots/900);i<m;i++){
      const yy=t.top+h*.95*R()**.8,hw=t.w/2*((yy-t.top)/h);
      g.globalAlpha=.5+R()*.45;g.beginPath();g.arc(x+(R()*2-1)*hw,yy,.5+R()*h/170,0,6.283);g.fill();
    }
    g.globalAlpha=1;
  }
  g.restore();
  return t;
};

/* снігур: сіра спинка, червоні груди, чорна шапочка, хвіст і крила з білою смужкою */
const BD={back:'#6e7783',red:'#e2553f',blk:'#17171b',bar:'#c9ced5',vent:'#eceeed'};
const ell=(g,x,y,rx,ry,r)=>{g.beginPath();g.ellipse(x,y,rx,ry,r||0,0,6.283)};
const wing=(g,a,far)=>{
  g.save();if(far){g.translate(1.6,.4);g.globalAlpha*=.85}
  const tx=-5.5+2*Math.abs(a),ty=-11.5-10.5*a;
  g.fillStyle=far?'#0e0e12':BD.blk;g.beginPath();g.moveTo(3.6,-12.2);g.quadraticCurveTo(.5,-13-7*a,tx,ty);g.quadraticCurveTo(-3.6,-10.6-4*a,-3.4,-9.4);g.closePath();g.fill();
  if(!far){g.strokeStyle=BD.bar;g.lineWidth=1.1;g.beginPath();g.moveTo(2,-12.2-1.5*a);g.lineTo(lerp(2,tx,.45),lerp(-12.2,ty,.45)+.6);g.stroke()}
  g.restore();
};
const drawBird=(g,x,y,s,f,o)=>{
  g.save();g.translate(x,y);g.scale(f*s,s);if(o.tilt)g.rotate(o.tilt);
  g.save();g.translate(-6.2,-9);g.rotate(o.tl||0);g.fillStyle=BD.blk;g.beginPath();g.moveTo(.5,-1.8);g.lineTo(-9.5,-1.1);g.quadraticCurveTo(-10.6,.4,-9.6,1.6);g.lineTo(.5,1.6);g.fill();g.restore();
  const open=o.fly&&!o.tuck;
  if(open)wing(g,o.wing,1);
  ell(g,0,-9.6,8.3,6.5*(o.br||1),-.1);g.fillStyle=BD.back;g.fill();
  g.save();g.clip();ell(g,2.4,-5.4,8.8,5.8,-.28);g.fillStyle=BD.red;g.fill();ell(g,-5.8,-4.2,3.6,2.6,.3);g.fillStyle=BD.vent;g.fill();g.restore();
  ell(g,-6.6,-11.4,2.3,1.6,-.25);g.fillStyle=BD.vent;g.fill();
  if(open)wing(g,o.wing,0);
  else{
    g.fillStyle=BD.blk;g.beginPath();g.moveTo(4,-12.6);g.quadraticCurveTo(-2.5,-14.2,-9,-9.4);g.quadraticCurveTo(-3.6,-6.4,3.2,-8.8);g.closePath();g.fill();
    g.strokeStyle=BD.bar;g.lineWidth=1.2;g.beginPath();g.moveTo(2.4,-11.6);g.quadraticCurveTo(-1.2,-12,-3.8,-10);g.stroke();
  }
  g.save();g.translate(4.6,-12.6);if(o.hd)g.rotate(o.hd);
  ell(g,2,-1.6,4.8,4.7);g.fillStyle=BD.red;g.fill();
  g.save();g.clip();
  ell(g,3.6,-3.9,4.7,4.3,.2);g.fillStyle=BD.blk;g.fill();ell(g,5.6,.9,1.8,1.4);g.fill();
  ell(g,-2.4,-.6,2.6,4.4);g.fillStyle=BD.back;g.fill();
  g.restore();
  g.fillStyle='#2a2a30';g.beginPath();g.moveTo(6.3,-2.9);g.quadraticCurveTo(9.4,-2.3,8.9,-.5);g.lineTo(6.5,.5);g.closePath();g.fill();
  ell(g,4.3,-2.6,.95,.95);g.fillStyle='#000';g.fill();ell(g,4.6,-2.95,.36,.36);g.fillStyle='rgba(255,255,255,.9)';g.fill();
  g.restore();
  if(!o.fly){g.strokeStyle='#3b302b';g.lineWidth=.9;g.lineCap='round';g.beginPath();g.moveTo(-1.2,-3.6);g.lineTo(-1.6,0);g.lineTo(.4,0);g.moveTo(1.6,-3.6);g.lineTo(1.8,0);g.lineTo(3.6,0);g.stroke()}
  g.restore();
};

/* ===== сніг на всю сторінку: рідкі близькі сніжинки, грудочки і сніговий пил ===== */
const ov=reduce?null:(()=>{
  const c=$('canvas','xm-snow');c.setAttribute('aria-hidden','true');document.body.appendChild(c);
  const g=c.getContext('2d'),fl=[],bits=[];let w=0,h=0,d=1;
  const mk=(f,top)=>{
    const z=rand(),bo=rand()<.16;
    return Object.assign(f,{bo,z,x:rand()*(w+120)-60,y:top?-30:rand()*h,
      s:bo?18+z*14:7+z**1.3*13,v:bo?30+z*16:26+z*40,a:bo?.12+z*.12:.5+z*.42,
      amp:6+rand()*16,ph:rand()*6.28,fr:.35+rand()*.7,r:rand()*6.28,vr:(rand()-.5)*.9,tp:rand()*6.28,tf:.5+rand()*1.3,k:rand()*3|0,vx:0,vy:0});
  };
  const size=()=>{
    d=DPR(1.5);w=c.clientWidth;h=c.clientHeight;c.width=Math.round(w*d);c.height=Math.round(h*d);
    const n=Math.round(cl(w*h/50000,8,26));while(fl.length<n)fl.push(mk({},false));fl.length=n;
  };
  size();new ResizeObserver(size).observe(c);
  const add=b=>{if(bits.length<520)bits.push(b)};
  const api={
    clump:(x,y,vx,vy,r)=>add({k:0,x,y,vx,vy,r,a:1,ro:rand()*6.28,vr:(rand()-.5)*9}),
    powder:(x,y,vx,vy)=>add({k:1,x,y,vx,vy,r:.6+rand()*1.1,a:.85,fa:.45+rand()*.5}),
    step(dt){
      const wd=wind(),damp=Math.exp(-1.6*dt),RR=110;
      for(const f of fl){
        const fx=f.x+Math.sin(f.ph)*f.amp,dx=fx-P.x,dy=f.y-P.y;
        /* курсор тягне сніжинки за собою, як потік повітря */
        if(dx<RR&&dx>-RR&&dy<RR&&dy>-RR){const m=Math.sqrt(dx*dx+dy*dy);if(m<RR){const k=(1-m/RR)**2*7*dt;f.vx+=(P.vx*.55-f.vx)*k;f.vy+=(P.vy*.55-f.vy)*k}}
        f.vx*=damp;f.vy*=damp;
        const oy=f.y;
        f.x+=(wd*(.5+.5*f.z)+f.vx)*dt;f.y+=(f.v+f.vy)*dt;f.ph+=f.fr*dt;f.r+=f.vr*dt;f.tp+=f.tf*dt;
        /* сніжинка, що долетіла до шапки на картці, лягає на неї */
        if(!f.bo){
          const x=f.x+Math.sin(f.ph)*f.amp;
          for(const k of live){const r=k.r;if(k.o.catch&&x>r.left+8&&x<r.right-8){const tp=r.top-k.at(x-r.left);if(oy<tp&&f.y>=tp){k.dep(x-r.left,1.2+f.z*1.2);mk(f,true);break}}}
        }
        if(f.y>h+30||f.y<-60)mk(f,true);
        else if(f.x>w+70)f.x-=w+140;else if(f.x<-70)f.x+=w+140;
      }
      for(let i=bits.length-1;i>=0;i--){
        const b=bits[i];
        if(b.k){b.vx+=(wd*.9-b.vx)*(1-Math.exp(-1.4*dt));b.vy+=(45-b.vy)*(1-Math.exp(-1.8*dt));b.a-=dt*b.fa}
        else{
          b.vy+=900*dt;b.vx*=Math.exp(-.6*dt);b.ro+=b.vr*dt;b.a-=dt*.6;
          if(b.a<.45){for(let j=0;j<3;j++)api.powder(b.x,b.y,b.vx*.3+(rand()-.5)*40,b.vy*.15);b.a=0}
        }
        b.x+=b.vx*dt;b.y+=b.vy*dt;
        if(b.a<=0||b.y>h+20){bits[i]=bits[bits.length-1];bits.pop()}
      }
    },
    draw(){
      g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);
      for(const f of fl){
        const x=(f.x+Math.sin(f.ph)*f.amp)*d,y=f.y*d,s=f.s*d;
        g.globalAlpha=f.a;
        if(f.bo){g.setTransform(1,0,0,1,x,y);g.drawImage(BOKEH,-s/2,-s/2,s,s);continue}
        /* сніжинка крутиться в повітрі: стискаємо її по ширині, ніби повертається боком */
        const cs=Math.cos(f.r),sn=Math.sin(f.r),k=.3+.7*Math.abs(Math.cos(f.tp));
        g.setTransform(cs*k,sn*k,-sn,cs,x,y);g.drawImage(CRYS[f.k],-s/2,-s/2,s,s);
      }
      for(const b of bits){
        g.globalAlpha=Math.max(0,b.a);
        if(b.k){g.setTransform(d,0,0,d,0,0);g.drawImage(SOFT,b.x-b.r*2,b.y-b.r*2,b.r*4,b.r*4);continue}
        const cs=Math.cos(b.ro),sn=Math.sin(b.ro),r=b.r;
        g.setTransform(cs*d,sn*d,-sn*d,cs*d,b.x*d,b.y*d);
        for(const[e,col]of[[.7,PAL.edge],[0,'#fff']]){
          g.fillStyle=col;g.beginPath();g.arc(0,0,r+e,0,6.283);g.moveTo(r*1.35+e,-r*.25);g.arc(r*.7,-r*.25,r*.65+e,0,6.283);g.moveTo(-r*.1+e,r*.3);g.arc(-r*.6,r*.3,r*.5+e,0,6.283);g.fill();
        }
      }
      g.globalAlpha=1;
    }
  };
  return api;
})();

/* ===== перший екран: живий зимовий краєвид ===== */
const scene=hero&&(()=>{
  const PAD=48;
  const sky=$('div','xm-sky');sky.setAttribute('aria-hidden','true');
  if(base===2)sky.appendChild($('div','xm-moon'));
  const sc=$('div','xm-scene');sc.setAttribute('aria-hidden','true');
  const els=[$('div','xm-ly'),$('div','xm-ly'),$('div','xm-ly')],cvs=[$('canvas'),$('canvas'),$('canvas')];
  els.forEach((e,i)=>e.appendChild(cvs[i]));
  const dyn=$('canvas','xm-dyn'),dg=dyn.getContext('2d');
  sc.append(els[0],els[1],dyn,els[2]);
  const grid=hero.querySelector('.grid');
  hero.insertBefore(sc,grid?grid.nextSibling:hero.firstChild);
  hero.insertBefore(sky,sc);

  let W=0,H=0,B=0,dd=1,pw=0,ph=0,mt=null,stars=[],perch=[],chim=null,mxs=0,vis=true,shoot=null,nextShoot=5,puff=0;
  const flakes=[],smoke=[],off=[{x:0,y:0},{x:0,y:0},{x:0,y:0}];

  const layer=(i,h)=>{
    const d=DPR(2),w=W+2*PAD,el=els[i],cv=cvs[i];
    el.style.left=-PAD+'px';el.style.width=w+'px';el.style.height=h+'px';
    cv.width=Math.round(w*d);cv.height=Math.round(h*d);cv.style.width=w+'px';cv.style.height=h+'px';
    const g=cv.getContext('2d');g.setTransform(d,0,0,d,PAD*d,h*d);return g;
  };

  const paint=()=>{
    const R=RNG(2026+base),sm=W<700,x0=-PAD,x1=W+PAD;
    B=cl(innerWidth*.2,170,300);perch=[];
    /* --- далеко: гори зі снігом, туман, дальній ліс --- */
    const h0=Math.min(H,Math.round(B*2.4));let g=layer(0,h0);
    /* по центру долина, щоб гори не лізли під текст */
    const vf=x=>lerp(sm?.5:.56,1,sstep(.06,.4,Math.abs(x/W-.5)));
    const range=(lv,a,b)=>{
      const pk=[],n=Math.ceil((x1-x0)/(B*1.15))+2,fb=fbm(R);
      for(let i=0;i<n;i++)pk.push([lerp(x0-B*.4,x1+B*.4,(i+.15+R()*.7)/n),lerp(a,b,R()),lerp(.62,1.05,R())]);
      const smo=x=>{let m=lv;for(const p of pk)m=Math.max(m,p[1]-Math.abs(x-p[0])/B*p[2]);return m*vf(x)};
      return{smo,f:x=>-(smo(x)+fb(x/(B*.2))*.08+fb(x/(B*.05)+40)*.02)*B};
    };
    const mount=(m,col,sn,sl)=>{
      const st=3,pts=[];for(let x=x0;x<=x1+st;x+=st)pts.push([x,m.f(x)]);
      const sil=new Path2D();sil.moveTo(x0,1);for(const p of pts)sil.lineTo(p[0],p[1]);sil.lineTo(x1+st,1);sil.closePath();
      g.fillStyle=sn;g.fill(sil);
      /* сніг лише вище снігової лінії, донизу збігає жолобами */
      const fb=fbm(R),fj=fbm(R),rk=new Path2D();rk.moveTo(x0,1);
      for(const[x,y]of pts){const d=Math.max(0,m.smo(x)-sl)*B*(.25+1.3*cl(fb(x/(B*.07))+.5,0,1)**1.4);rk.lineTo(x,y+1.4+d*(1+fj(x/4)*.5))}
      rk.lineTo(x1+st,1);rk.closePath();
      g.save();g.clip(sil);g.fillStyle=col;g.fill(rk);
      g.fillStyle='rgba(0,0,0,.13)';g.beginPath();
      for(let i=0;i<pts.length-1;i++)if(m.smo(pts[i][0]+st)<m.smo(pts[i][0]))g.rect(pts[i][0],pts[i][1]-2,st+.6,-pts[i][1]+4);
      g.fill();g.restore();
    };
    const fog=(y0,y1,a)=>{const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,rgba(PAL.fog,0));gr.addColorStop(1,rgba(PAL.fog,a));g.fillStyle=gr;g.fillRect(x0,y0,x1-x0,y1-y0);g.fillStyle=rgba(PAL.fog,a);g.fillRect(x0,y1,x1-x0,-y1+1)};
    const rb=range(.62,.95,1.45),rf=range(.5,.72,1.08);
    mount(rb,PAL.mb,PAL.mbs,.9);fog(-B*1.1,-B*.62,.5);
    mount(rf,PAL.mf,PAL.mfs,.74);fog(-B*.85,-B*.5,.55);
    mt=x=>Math.min(rb.f(x),rf.f(x));
    const yF=x=>-B*(.6+.045*Math.sin(x/B*1.7+.5)+.035*Math.sin(x/B*4.1+2));
    g.fillStyle=PAL.far;g.beginPath();g.moveTo(x0,1);for(let x=x0;x<=x1;x+=6)g.lineTo(x,yF(x));g.lineTo(x1,1);g.fill();
    for(let x=x0;x<x1;x+=lerp(3,8,R())*B/220){const th=B*lerp(.055,.15,R()**1.6);tree(g,R,x,yF(x)+th*.1,th,{c:PAL.far,s:PAL.fars,k:.06,wr:.34,lit:false})}
    fog(-B*.62,-B*.36,.55);

    /* --- середина: засніжений пагорб, ялинки, хатинка з вогником --- */
    const h1=Math.round(B*1.25);g=layer(1,h1);
    const yM=x=>-B*(.43+.05*Math.sin(x/B*1.1+1.3)+.03*Math.sin(x/B*2.9));
    const hill=new Path2D();hill.moveTo(x0,1);for(let x=x0;x<=x1;x+=5)hill.lineTo(x,yM(x));hill.lineTo(x1,1);hill.closePath();
    let gr=g.createLinearGradient(0,-B*.52,0,0);gr.addColorStop(0,PAL.hill);gr.addColorStop(1,PAL.hills);g.fillStyle=gr;g.fill(hill);
    const cx=W*(sm?.2:.14),cw=B*(sm?.5:.44),cy=yM(cx)+B*.03;
    const cabin=()=>{
      const x=cx,y=cy,s=cw,wh=s*.42,rh=s*.34,ov=s*.1,t=s*.075,lw=Math.max(1,s*.014);
      g.save();g.globalCompositeOperation='lighter';
      const sp=g.createRadialGradient(x,y+s*.04,0,x,y+s*.04,s*.95);sp.addColorStop(0,rgba(PAL.win,.24));sp.addColorStop(1,rgba(PAL.win,0));
      g.fillStyle=sp;g.fillRect(x-s,y-s*.7,s*2,s);g.restore();
      const chx=x+s*.22,chy=y-wh-rh*1.02;
      g.fillStyle=PAL.wall;g.fillRect(x-s/2,y-wh,s,wh);
      g.beginPath();g.moveTo(x-s/2,y-wh);g.lineTo(x,y-wh-rh);g.lineTo(x+s/2,y-wh);g.closePath();g.fill();
      g.strokeStyle=PAL.log;g.lineWidth=lw;g.beginPath();
      for(let i=1;i<7;i++){const yy=y-wh*i/7;g.moveTo(x-s/2,yy);g.lineTo(x+s/2,yy)}
      for(let i=-3;i<=3;i++){const xx=x+i*s*.068;g.moveTo(xx,y-wh);g.lineTo(xx,y-wh-rh*(1-Math.abs(xx-x)/(s/2)))}
      g.stroke();
      const win=(wx,wy,ww,wv)=>{
        g.save();g.shadowColor=PAL.win;g.shadowBlur=s*.14;g.fillStyle=PAL.win;g.fillRect(wx-ww/2,wy-wv/2,ww,wv);g.restore();
        g.strokeStyle=PAL.roof;g.lineWidth=Math.max(1,s*.02);g.strokeRect(wx-ww/2,wy-wv/2,ww,wv);
        g.beginPath();g.moveTo(wx,wy-wv/2);g.lineTo(wx,wy+wv/2);g.moveTo(wx-ww/2,wy);g.lineTo(wx+ww/2,wy);g.stroke();
      };
      win(x-s*.22,y-wh*.5,s*.17,s*.15);win(x,y-wh-rh*.4,s*.1,s*.1);
      g.fillStyle=PAL.roof;g.fillRect(x+s*.1,y-wh*.8,s*.16,wh*.8);
      g.fillStyle=PAL.win;g.globalAlpha=.8;g.fillRect(x+s*.225,y-wh*.42,s*.02,s*.02);g.globalAlpha=1;
      const rf=new Path2D();rf.moveTo(x-s/2-ov,y-wh+ov*.55);rf.lineTo(x,y-wh-rh-t*.2);rf.lineTo(x+s/2+ov,y-wh+ov*.55);
      g.lineJoin='round';g.lineCap='round';g.strokeStyle=PAL.roof;g.lineWidth=t;g.stroke(rf);
      g.save();g.translate(0,-t*.62);g.strokeStyle=PAL.snow;g.lineWidth=t*1.05;g.stroke(rf);g.restore();
      g.fillStyle=PAL.log;g.fillRect(chx-s*.05,chy,s*.1,rh*.5);
      g.fillStyle=PAL.roof;g.fillRect(chx-s*.062,chy,s*.124,s*.03);
      g.fillStyle=PAL.snow;
      g.beginPath();g.ellipse(chx-s*.05,chy+rh*.5,s*.045,s*.022,0,0,6.283);g.fill();
      for(const k of[-1,1]){g.beginPath();g.arc(x+k*(s/2+ov*.7),y-wh+ov*.55-t*.1,t*.55,0,6.283);g.fill()}
      g.beginPath();g.ellipse(chx,chy,s*.075,s*.035,0,0,6.283);g.fill();
      g.beginPath();g.moveTo(x-s*.66,y+2);for(let i=0;i<=10;i++){const xx=x-s*.66+s*1.32*i/10;g.lineTo(xx,y-s*.02-Math.sin(i/10*Math.PI)*s*.035-R()*s*.02)}g.lineTo(x+s*.66,y+2);g.closePath();g.fill();
      chim={x:chx,y:chy-s*.03};
      perch.push({x,y:y-wh-rh-t*1.15,L:1},{x:chx,y:chy-s*.035,L:1});
    };
    const ts=[];
    for(let x=x0;x<x1;x+=B*lerp(.05,.13,R())){
      const e=sstep(.1,.34,Math.abs(x/W-.5));
      if(R()>.2+.8*e||Math.abs(x-cx)<cw*.62)continue;
      ts.push([x,yM(x)+B*.015+R()*B*.035,B*lerp(.13,.34,R())*(.55+.45*e)]);
    }
    ts.sort((a,b)=>a[1]-b[1]);
    let done=false;
    for(const[x,y,h]of ts){
      if(!done&&y>cy){cabin();done=true}
      const t=tree(g,R,x,y,h,{c:PAL.mid,s:PAL.mids,k:.035,dots:.5});
      if(h>B*.2&&Math.abs(x/W-.5)>.24&&x>12&&x<W-12)perch.push({x,y:t.top+1,L:1});
    }
    if(!done)cabin();

    /* --- близько: замети, великі ялини, прикрашена ялинка --- */
    const h2=Math.min(H,Math.round(B*1.85));g=layer(2,h2);
    els[2].querySelectorAll('i').forEach(e=>e.remove());
    const yN=x=>-B*(.2+.05*Math.sin(x/B*.9+2)+.03*Math.sin(x/B*2.3+.4));
    g.fillStyle=PAL.shade;g.beginPath();g.moveTo(x0,1);for(let x=x0;x<=x1;x+=5)g.lineTo(x,yN(x)-B*(.05+.03*Math.sin(x/B*1.6+1)));g.lineTo(x1,1);g.fill();
    const k2=sm?.72:1;
    for(const[f,k]of[[sm?-.01:.03,1.5],[sm?.12:.1,1.02],[sm?1:.975,1.45]]){
      const x=W*f,t=tree(g,R,x,yN(x)+B*.06,B*k*k2,{c:PAL.near,s:PAL.snow,k:.024,dots:.7,wr:.46});
      if(x>10&&x<W-10)perch.push({x,y:t.top+1,L:2});
    }
    const dx=W*(sm?.84:.87),dh=B*1.18*k2,dt=tree(g,R,dx,yN(dx)+B*.06,dh,{c:PAL.near,s:PAL.snow,k:.02,dots:.4,wr:.48});
    dt.tips.forEach(([tx,ty],i)=>{
      if(i<2||i%3===1)return;
      const r=Math.max(2,dh*.021),bx=tx+(tx<dx?r*.7:-r*.7),by=ty+r*.9;
      g.fillStyle=['#d4202f','#e9b23a','#c8162b','#f3efe6'][i%4];g.beginPath();g.arc(bx,by,r,0,6.283);g.fill();
      g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.arc(bx-r*.35,by-r*.35,r*.3,0,6.283);g.fill();
    });
    const sr=dh*.06,sx=dx,sy=dt.top-dh*.01;
    g.save();g.shadowColor='rgba(255,210,110,.9)';g.shadowBlur=sr*1.2;g.fillStyle='#f6c945';g.beginPath();
    for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?sr*.45:sr;g.lineTo(sx+Math.cos(a)*r,sy+Math.sin(a)*r)}
    g.closePath();g.fill();g.restore();
    const add=(cls,x,y,st)=>{const e=$('i',cls);e.style.cssText=`left:${(x+PAD).toFixed(1)}px;top:${(h2+y).toFixed(1)}px;${st}`;els[2].appendChild(e)};
    add('xm-sg',sx,sy,`width:${sr*5}px;height:${sr*5}px;margin:${-sr*2.5}px 0 0 ${-sr*2.5}px`);
    const LC=['#ffd36b','#ff5a4a','#fff3cf','#ffae3b'];let li=0;
    for(let s=0;s<4;s++){
      const f0=.2+s*.19,f1=f0+.1,m=5+s*2;
      for(let j=0;j<m;j++){
        const t=(j+.5)/m,f=lerp(f0,f1,s%2?1-t:t)+.035*Math.sin(t*Math.PI),hw=dt.w/2*(.12+.88*cl((f-.05)/.85,0,1))*.74;
        add('xm-li',dx+lerp(-hw,hw,t),dt.top+dh*f,`color:${LC[li%4]};--d:${(-(li*.37)%2.2).toFixed(2)}s`);li++;
      }
    }
    const gp=new Path2D();gp.moveTo(x0,1);for(let x=x0;x<=x1;x+=4)gp.lineTo(x,yN(x));gp.lineTo(x1,1);gp.closePath();
    gr=g.createLinearGradient(0,-B*.3,0,0);gr.addColorStop(0,PAL.snow);gr.addColorStop(.45,PAL.snow);gr.addColorStop(1,getComputedStyle(root).getPropertyValue('--bg').trim()||'#ffffff');
    g.fillStyle=gr;g.fill(gp);
    for(let i=0,n=sm?8:16;i<n;i++){const x=lerp(W*.06,W*.94,R());add('xm-gl',x,yN(x)+B*lerp(.02,.16,R()),`color:${PAL.gl};--d:${(-R()*6).toFixed(2)}s`)}
    for(const f of[.3,.4,.62,.72])perch.push({x:W*f,y:yN(W*f)+1,L:2,g:1});
  };

  /* зірки лише над горами, падають у тому ж повітрі, що й сніг */
  const resize=()=>{
    const w=hero.clientWidth,h=hero.clientHeight;if(!w||!h)return;
    const re=w!==pw||Math.abs(h-ph)>40||!mt;W=w;H=h;
    if(re){pw=w;ph=h;paint();if(bird.st==='perch')bird.st='away',bird.ret=T+.3}
    dd=DPR(1.5);dyn.width=Math.round(W*dd);dyn.height=Math.round(H*dd);dyn.style.width=W+'px';dyn.style.height=H+'px';
    stars=[];
    if(base>1){const R=RNG(9);for(let i=0,n=Math.round(W*H/16000);i<n;i++){const x=R()*W,y=R()*H*.8;if(y-H<mt(x)-14)stars.push({x,y,r:R()<.15?1.5:.6+R()*.6,a:.45+R()*.5,f:.6+R()*2.2,p:R()*6.28})}}
    const n=Math.round(cl(W*H/7500,40,180));while(flakes.length<n)flakes.push(mkf({},false));flakes.length=n;
    if(reduce){if(perch.length)Object.assign(bird,{st:'perch',p:perch[perch.length-3]||perch[0]});draw()}
  };
  const mkf=(f,top)=>{const z=rand()**1.3;return Object.assign(f,{z,x:rand()*W,y:top?-8:rand()*H,r:.8+z*2.3,v:14+z*44+rand()*8,a:.28+z*.6,amp:3+z*12,ph:rand()*6.28,fr:.4+rand()*.9,vx:0,vy:0})};

  /* снігур: сидить, роззирається, стрибає, клює сніг, перелітає; від курсора тікає */
  const bird={st:'away',x:-40,y:0,f:1,p:null,dx:0,ret:1.2,leave:0,act:'idle',at:0,ad:1,hd:0,tl:0,hop:0,br:1,fl:null,fp:0,wing:0,tuck:false,tilt:0,bob:0};
  const pos=p=>[p.x+off[p.L].x+(p===bird.p?bird.dx:0),H+p.y+off[p.L].y];
  const fly=(to,land)=>{const[x1,y1]=Array.isArray(to)?to:pos(to);bird.fl={x0:bird.x,y0:bird.y,to,land,t:0,el:0,len:Math.hypot(x1-bird.x,y1-bird.y)+40};bird.st='fly';bird.p=null;bird.dx=0;bird.hop=0};
  const go=()=>{
    const o=perch.filter(p=>p!==bird.p);if(!o.length)return;
    const p=o[rand()*o.length|0];
    if(rand()<.3){fly([lerp(W*.15,W*.85,rand()),H*lerp(.12,.4,rand())],false);bird.fl.next=p}
    else fly(p,true);
  };
  const flee=(px,py)=>{
    if(rand()<.35||perch.length<2){fly([px<bird.x?W+60:-60,H*lerp(.1,.45,rand())],false);bird.fl.away=true;return}
    let best=null,bd=-1;
    for(const p of perch){if(p===bird.p)continue;const[x,y]=pos(p),d=Math.hypot(x-px,y-py)+rand()*80;if(d>bd){bd=d;best=p}}
    fly(best,true);
  };
  const ACT=g=>{const r=rand()*(g?11:9);return r<3?'idle':r<5?'look':r<6.5?'tail':r<7.5?'turn':r<9?'hop':'peck'};
  const birdStep=(dt,hx,hy)=>{
    const b=bird;
    if(b.st==='away'){
      if(T>b.ret&&perch.length){const s=rand()<.5;b.x=s?-40:W+40;b.y=H*lerp(.15,.5,rand());fly(perch[rand()*perch.length|0],true)}
      return;
    }
    if(b.st==='perch'){
      const[x,y]=pos(b.p);b.x=x;b.y=y;
      if(P.mouse&&performance.now()-P.t<500&&Math.hypot(hx-x,hy-y+12)<110){flee(hx,hy);return}
      if(T>b.leave){go();return}
      b.at+=dt;
      if(b.at>b.ad){b.act=ACT(b.p.g);b.at=0;b.ad=b.act==='idle'?.8+rand()*1.6:b.act==='hop'?.32:b.act==='turn'?.25:b.act==='peck'?1:.7;if(b.act==='hop')b.hd2=rand()<.5?-1:1}
      const u=b.at/b.ad;b.hd=.05*Math.sin(T*1.3);b.tl=0;b.hop=0;b.br=1+.025*Math.sin(T*3.1);
      if(b.act==='look')b.hd=-.3*Math.sin(u*Math.PI);
      else if(b.act==='peck')b.hd=(b.p.g?.75:.45)*Math.max(0,Math.sin(u*Math.PI*3));
      else if(b.act==='tail')b.tl=-.5*Math.sin(u*Math.PI*2);
      else if(b.act==='turn'){if(u>.5&&!b.tn){b.f=-b.f;b.tn=1}}
      else if(b.act==='hop'){b.hop=7*Math.sin(u*Math.PI);if(b.p.g)b.dx=cl(b.dx+b.hd2*40*dt,-30,30)}
      if(b.act!=='turn')b.tn=0;
      return;
    }
    const f=b.fl,[ex,ey]=Array.isArray(f.to)?f.to:pos(f.to);
    f.el+=dt;
    const rem=(1-f.t)*f.len;let k=Math.min(1,.35+f.el/.3);
    if(f.land)k*=cl(rem/90,.3,1);
    f.t=Math.min(1,f.t+250*k*dt/f.len);
    const lift=30+Math.abs(ex-f.x0)*.18,hy0=Math.min(f.y0,ey)-lift;
    const t=f.t,m=1-t,c1x=lerp(f.x0,ex,.25),c2x=lerp(f.x0,ex,.75);
    const nx=m*m*m*f.x0+3*m*m*t*c1x+3*m*t*t*c2x+t*t*t*ex,ny=m*m*m*f.y0+3*m*m*t*hy0+3*m*t*t*(hy0+lift*.2)+t*t*t*ey;
    const vx=nx-b.x,vy=ny-b.y;
    if(Math.abs(vx)>.3)b.f=vx>0?1:-1;
    b.tilt=cl(Math.atan2(vy,Math.abs(vx)+.01)*.35,-.4,.4);
    b.x=nx;b.y=ny;
    b.fp+=dt;const cy=b.fp%.6;
    if(f.land&&rem<55){b.tuck=false;b.wing=.85;b.bob=0}
    else if(cy<.34){b.tuck=false;b.wing=Math.sin(b.fp*Math.PI*2*11);b.bob=-4*Math.sin(cy/.34*Math.PI)}
    else{b.tuck=true;b.bob=0}
    if(f.t>=1){
      b.bob=0;b.tilt=0;
      if(f.land){Object.assign(b,{st:'perch',p:f.to,dx:0,leave:T+5+rand()*9,act:'idle',at:0,ad:.6});b.f=rand()<.5?1:-1}
      else if(f.away){b.st='away';b.ret=T+8+rand()*7}
      else fly(f.next,true);
    }
  };

  const draw=()=>{
    dg.setTransform(dd,0,0,dd,0,0);dg.clearRect(0,0,W,H);
    if(stars.length){
      dg.fillStyle=PAL.star;
      for(const s of stars){dg.globalAlpha=s.a*(.6+.4*Math.sin(T*s.f+s.p));dg.beginPath();dg.arc(s.x+off[0].x*.3,s.y+off[0].y*.3,s.r,0,6.283);dg.fill()}
    }
    if(shoot){
      const p=shoot.t/shoot.d,len=W*.16,x=shoot.x+shoot.dx*len*p,y=shoot.y+len*.45*p,tl=80*Math.sin(Math.PI*p);
      const gr=dg.createLinearGradient(x,y,x-shoot.dx*tl,y-tl*.45);gr.addColorStop(0,'rgba(255,248,220,.95)');gr.addColorStop(1,'rgba(255,248,220,0)');
      dg.globalAlpha=Math.sin(Math.PI*p);dg.strokeStyle=gr;dg.lineWidth=1.5;dg.beginPath();dg.moveTo(x,y);dg.lineTo(x-shoot.dx*tl,y-tl*.45);dg.stroke();
    }
    for(const s of smoke){dg.globalAlpha=.32*Math.sin(Math.PI*Math.min(1,s.age/s.life));const x=s.x+off[1].x,y=H+s.y+off[1].y;dg.drawImage(SMOKE,x-s.r*2,y-s.r*2,s.r*4,s.r*4)}
    const pass=(a,b)=>{for(const f of flakes)if(f.z>=a&&f.z<b){dg.globalAlpha=f.a;const r=f.r*1.6;dg.drawImage(SOFT,f.x+Math.sin(f.ph)*f.amp-r,f.y-r,r*2,r*2)}};
    pass(0,.55);
    dg.globalAlpha=1;
    if(bird.st!=='away')drawBird(dg,bird.x,bird.y-bird.hop+bird.bob,cl(W*.026,24,36)/30,bird.f,{fly:bird.st==='fly',wing:bird.wing,tuck:bird.tuck,hd:bird.hd,tl:bird.tl,tilt:bird.tilt,br:bird.br});
    pass(.55,2);
    dg.globalAlpha=1;
  };

  const step=dt=>{
    const r=hero.getBoundingClientRect();
    /* глибина: дальнє рухається за мишкою слабше, ближнє сильніше; при прокрутці гори відстають */
    const inH=P.mouse&&P.y>r.top&&P.y<r.bottom;
    mxs+=((inH?.5-P.x/innerWidth:0)-mxs)*(1-Math.exp(-2.2*dt));
    const sy=Math.max(0,-r.top);
    [[10,.3],[22,.15],[40,0]].forEach(([kx,ky],i)=>{
      const o=off[i],nx=mxs*kx,ny=sy*ky;
      if(Math.abs(nx-o.x)>.05||Math.abs(ny-o.y)>.05){o.x=nx;o.y=ny;els[i].style.transform=`translate3d(${nx.toFixed(2)}px,${ny.toFixed(2)}px,0)`}
    });
    const hx=P.x-r.left,hy=P.y-r.top,wd=wind(),damp=Math.exp(-1.5*dt),RR=95;
    for(const f of flakes){
      const dx=f.x-hx,dy=f.y-hy;
      if(dx<RR&&dx>-RR&&dy<RR&&dy>-RR){const m=Math.sqrt(dx*dx+dy*dy);if(m<RR){const k=(1-m/RR)**2*6*dt;f.vx+=(P.vx*.6-f.vx)*k;f.vy+=(P.vy*.6-f.vy)*k}}
      f.vx*=damp;f.vy*=damp;
      f.x+=(wd*(.15+.85*f.z)+f.vx)*dt;f.y+=(f.v+f.vy)*dt;f.ph+=f.fr*dt;
      if(f.y>H+6||f.y<-40)mkf(f,true);else if(f.x>W+12)f.x-=W+24;else if(f.x<-12)f.x+=W+24;
    }
    if(chim){
      puff-=dt;if(puff<0&&smoke.length<34){puff=.2;smoke.push({x:chim.x+(rand()-.5)*3,y:chim.y,vy:-15-rand()*7,r:B*.012,age:0,life:4+rand()*1.5})}
      for(let i=smoke.length-1;i>=0;i--){const s=smoke[i];s.age+=dt;s.x+=wd*.35*Math.min(1,s.age/1.5)*dt;s.y+=s.vy*dt;s.r+=B*.014*dt;if(s.age>s.life)smoke.splice(i,1)}
    }
    if(base>1){
      nextShoot-=dt;
      if(nextShoot<0&&!shoot){shoot={x:lerp(.15,.85,rand())*W,y:lerp(.05,.28,rand())*H,dx:rand()<.5?-1:1,t:0,d:.9};nextShoot=9+rand()*14}
      if(shoot&&(shoot.t+=dt)>shoot.d)shoot=null;
    }
    birdStep(dt,hx,hy);
    draw();
  };

  resize();
  let tm=0;new ResizeObserver(()=>{clearTimeout(tm);tm=setTimeout(resize,120)}).observe(hero);
  new IntersectionObserver(e=>{vis=e[0].isIntersecting},{rootMargin:'60px'}).observe(hero);
  hero.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'||bird.st!=='perch')return;
    const r=hero.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    if(Math.hypot(x-bird.x,y-bird.y+12)<150)flee(x,y);
  });

  /* плашка з подарунком у першому екрані */
  const copy=hero.querySelector('.copy');
  if(copy){
    let text='Новий рік із новим сайтом: прототип безкоштовно';
    if(OFFER)text=`${who}: знижка ${OFFER.pct}% на сайт або бота до ${OFFER.until}`;
    else if(hasFirst)text=`${who}: знижка 20% першому клієнтові у вашій ніші`;
    const a=$('a','xm-chip',SNOWFLAKE+'<span></span><i aria-hidden="true">&rarr;</i>');
    a.target='_blank';a.rel='noopener';a.href=bot;
    a.querySelector('span').textContent=text;
    copy.prepend(a);
  }
  return{step(dt){if(vis&&W)step(dt)}};
})();

/* шапка: гірлянда висить знизу і їде разом із нею; за бажання святковий логотип */
const nav=document.querySelector('.nav');
if(nav){
  const el=$('div','xm-gar');el.setAttribute('aria-hidden','true');
  const col=['#e5484d','#f2b233','#2f9e6e','#3d7fe0'],SAG=17;
  let seg=0;
  const build=()=>{
    const n=Math.max(3,Math.round(el.clientWidth/130));
    if(n===seg)return;seg=n;
    const sw=100/seg;let d='M0 0',b='',k=0;
    for(let i=0;i<seg;i++){
      const x0=i*sw;d+=` Q${(x0+sw/2).toFixed(2)} ${SAG*2} ${(x0+sw).toFixed(2)} 0`;
      for(const t of [1/6,.5,5/6]){
        b+=`<i class="b" style="left:${(x0+sw*t).toFixed(2)}%;top:${(4*t*(1-t)*SAG).toFixed(1)}px;color:${col[k%4]};--d:${(k%4*.65).toFixed(2)}s"></i>`;k++;
      }
    }
    el.innerHTML=`<svg viewBox="0 0 100 40" preserveAspectRatio="none"><path d="${d}"/></svg>${b}`;
  };
  nav.appendChild(el);build();
  new ResizeObserver(build).observe(el);
}
if(LOGO){
  const mark=document.querySelector('.logo svg');
  if(mark){const im=new Image();im.alt='';im.className='xm-logo';im.onload=()=>mark.replaceWith(im);im.src=LOGO}
}

/* святковий блок перед цінами: відлік до Нового року і кнопка */
const prices=document.getElementById('prices');
if(prices){
  const pl=(n,a,b,c)=>{const m=n%100,k=n%10;return m>10&&m<15?c:k===1?a:k>1&&k<5?b:c};
  const U=[['день','дні','днів'],['година','години','годин'],['хвилина','хвилини','хвилин'],['секунда','секунди','секунд']];
  let text='Прототип безкоштовно: спершу дивитесь, потім вирішуєте.';
  if(OFFER)text=`${who}: знижка ${OFFER.pct}% на сайт або бота до ${OFFER.until}. Прототип безкоштовно.`;
  else if(hasFirst)text=`${who}: розробка на 20% дешевше для першого клієнта у вашій ніші. Прототип безкоштовно.`;
  const band=$('section','xm-band',`<div class="wrap"><div class="xm-band-in"><div class="xm-band-bg" aria-hidden="true"></div><div class="xm-band-t"><p class="xm-eb">До Нового року</p><div class="xm-cd" role="timer">${U.map(()=>'<div><b>0</b><span></span></div>').join('')}</div></div><div class="xm-band-c"><h2 id="xm-h">Новий рік із новим сайтом</h2><p></p><a class="pill" target="_blank" rel="noopener">Хочу прототип</a></div></div></div>`);
  band.setAttribute('aria-labelledby','xm-h');
  band.querySelector('.xm-band-c p').textContent=text;
  band.querySelector('.pill').href=bot;
  prices.before(band);
  const cells=[...band.querySelectorAll('.xm-cd div')];
  let timer=0;
  const tick=()=>{
    const s=Math.floor((NY-new Date())/1000);
    if(s<=0){
      clearInterval(timer);
      band.classList.add('ny');band.querySelector('.xm-band-t').remove();
      band.querySelector('h2').textContent='З Новим роком!';
      return;
    }
    [Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60].forEach((n,i)=>{
      cells[i].firstChild.textContent=i?String(n).padStart(2,'0'):n;
      cells[i].lastChild.textContent=pl(n,...U[i]);
    });
  };
  timer=setInterval(tick,1000);tick();
}

/* зимовий краєвид і побажання перед підвалом */
const footer=document.querySelector('footer');
if(footer){
  const ft=$('div','xm-foot','<p>Теплих свят і вдалого нового року</p><div aria-hidden="true"><canvas></canvas></div>');
  footer.before(ft);
  const box=ft.querySelector('div'),cv=box.querySelector('canvas');let fw=0;
  new ResizeObserver(()=>{
    const w=box.clientWidth,h=box.clientHeight;if(!w||w===fw)return;fw=w;
    const d=DPR(2),R=RNG(77),g=cv.getContext('2d');cv.width=Math.round(w*d);cv.height=Math.round(h*d);g.setTransform(d,0,0,d,0,h*d);
    const yb=x=>-h*(.5+.08*Math.sin(x/h*1.3+1)+.05*Math.sin(x/h*3.1));
    g.fillStyle=getComputedStyle(root).getPropertyValue('--xm-fh').trim()||'#d2e1d8';
    g.beginPath();g.moveTo(0,1);for(let x=0;x<=w+5;x+=5)g.lineTo(x,yb(x));g.lineTo(w+5,1);g.fill();
    for(let x=-10;x<w+10;x+=h*lerp(.12,.5,R())){const e=sstep(.05,.3,Math.abs(x/w-.5));if(R()>.15+.85*e)continue;const th=h*lerp(.28,.7,R())*(.6+.4*e);tree(g,R,x,yb(x)+th*.08,th,{c:PAL.mid,s:'#ffffff',k:.035,dots:.4})}
    const yf=x=>-h*(.22+.05*Math.sin(x/h*1.1+3)+.03*Math.sin(x/h*2.7));
    g.fillStyle='#fff';g.beginPath();g.moveTo(0,1);for(let x=0;x<=w+5;x+=5)g.lineTo(x,yf(x));g.lineTo(w+5,1);g.fill();
  }).observe(box);
}

/* ===== сніг лежить на шапці й картках: нападає, його можна розгорнути курсором або струсити ===== */
const COL=3,CH=48,OV=12;
const caps=[],capOf=new WeakMap();
let raf=0,last=0;
const capIO=new IntersectionObserver(es=>es.forEach(e=>{const k=capOf.get(e.target);if(k){k.vis=e.isIntersecting;if(k.vis&&!raf&&k.dirty)k.draw()}}),{rootMargin:'100px 0px'});
const capRO=new ResizeObserver(es=>es.forEach(e=>{const k=capOf.get(e.target);if(k){k.size();if(!raf&&k.dirty)k.draw()}}));
const addCap=(el,o)=>{
  const c=$('canvas','xm-cap');c.setAttribute('aria-hidden','true');c.style.top=(OV-CH)+'px';c.style.height=CH+'px';el.appendChild(c);
  const g=c.getContext('2d'),R=RNG(rand()*1e9|0),nz=noise(R);
  const k={el,o,vis:false,r:null,w:0,n:0,d:1,h:null,tg:null,mx:null,bs:null,lumps:[],dirty:false,uns:false,acc:0,t0:-1e5};
  k.size=()=>{
    const w=el.offsetWidth,eh=el.offsetHeight;if(!w||(w===k.w&&k.h))return;
    const rad=Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius)||0,w/2,eh/2);
    const n=Math.ceil(w/COL)+1,oh=k.h,on=k.n;
    k.w=w;k.n=n;k.d=DPR(2);c.width=Math.round(w*k.d);c.height=Math.round(CH*k.d);
    k.h=new Float32Array(n);k.tg=new Float32Array(n);k.mx=new Float32Array(n);k.bs=new Float32Array(n);
    for(let i=0;i<n;i++){
      const x=Math.min(i*COL,w),e=Math.min(x,w-x),env=sstep(1,rad*.85+8,e);
      k.bs[i]=CH-OV+(e<rad?rad-Math.sqrt(Math.max(0,rad*rad-(rad-e)**2)):0);
      k.mx[i]=env*o.max;
      k.tg[i]=env*Math.max(2,o.base+o.var*(nz(x/42)*2-1)+o.var*.5*(nz(x/11+50)*2-1));
      k.h[i]=Math.min(k.mx[i],oh?oh[Math.round(i*(on-1)/Math.max(1,n-1))]:k.tg[i]);
    }
    k.lumps=[];
    if(o.lumps)for(let x=rad+20;x<w-rad-20;x+=lerp(40,110,R()))k.lumps.push([Math.round(x/COL),lerp(2.2,4.2,R())]);
    k.sp=[];for(let x=rad;x<w-rad;x+=lerp(5,16,R()))k.sp.push([Math.round(x/COL),lerp(.25,.85,R()),R()<.3]);
    k.dirty=true;
  };
  k.draw=()=>{
    k.dirty=false;const{h,bs,n,w}=k;
    g.setTransform(k.d,0,0,k.d,0,0);g.clearRect(0,0,w,CH);
    const p=new Path2D();let x0=0,y0=bs[0]-h[0];p.moveTo(0,bs[0]);p.lineTo(0,y0);
    for(let i=1;i<n;i++){const x=Math.min(i*COL,w),y=bs[i]-h[i];p.quadraticCurveTo(x0,y0,(x0+x)/2,(y0+y)/2);x0=x;y0=y}
    p.lineTo(x0,y0);
    for(let i=n-1;i>=0;i--)p.lineTo(Math.min(i*COL,w),bs[i]+Math.min(2.5,h[i]*.22));
    p.closePath();
    for(const[i,r]of k.lumps){const s=r*cl(h[i]/(o.base*.9),0,1.15);if(s>1){const x=i*COL,y=bs[i]+s*.45;p.moveTo(x+s*1.3,y);p.ellipse(x,y,s*1.3,s,0,0,6.283)}}
    const gr=g.createLinearGradient(0,CH-OV-o.base*1.3,0,CH-OV+3);gr.addColorStop(0,'#fff');gr.addColorStop(.45,PAL.snow);gr.addColorStop(1,PAL.shade);
    g.shadowColor=PAL.capsh;g.shadowBlur=o.lumps?7:4;g.shadowOffsetY=o.lumps?3:1.5;g.fillStyle=gr;g.fill(p);g.shadowColor='transparent';
    /* зернистість: дрібні тіні й іскри в товщі снігу */
    for(const[i,f,hi]of k.sp){const hh=h[i];if(hh<4)continue;const x=Math.min(i*COL,w),y=bs[i]-hh*f;
      g.fillStyle=hi?'rgba(255,255,255,.95)':'rgba(105,130,160,.24)';g.fillRect(x,y,hi?1.4:1.1,hi?1.4:1.1)}
  };
  k.at=xl=>k.h[cl(Math.round(xl/COL),0,k.n-1)];
  k.dep=(xl,a)=>{const i0=xl/COL;for(let j=Math.max(0,Math.floor(i0-4));j<=Math.min(k.n-1,Math.ceil(i0+4));j++){const e=(j-i0)/2;k.h[j]=Math.min(k.mx[j],k.h[j]+a*Math.exp(-e*e))}k.dirty=k.uns=true};
  /* сніг не тримається крутою гіркою: зайве осипається в сусідні місця */
  k.relax=()=>{
    const{h,mx,n}=k;let ch=false;
    for(let it=0;it<4;it++)for(let i=0;i<n-1;i++){const d=h[i]-h[i+1];if(d>1.6||d<-1.6){const m=(d-(d>0?1.6:-1.6))*.5;h[i]-=m;h[i+1]+=m;ch=true}}
    for(let i=0;i<n;i++)if(h[i]>mx[i]){h[i]=mx[i];ch=true}
    k.uns=ch;if(ch)k.dirty=true;
  };
  /* курсор, що проходить крізь сніг, розгортає його, грудки летять у бік руху */
  k.dig=()=>{
    const r=k.r,xl=P.x-r.left;if(xl<-4||xl>k.w+4)return;
    const i0=cl(Math.round(xl/COL),0,k.n-1),sy=r.top-k.h[i0];
    if(P.y<sy-7||P.y>r.top+4)return;
    const sp=Math.hypot(P.vx,P.vy);if(sp<60)return;
    const amt=Math.min(9,sp*.012);let got=0;
    for(let j=Math.max(0,i0-5);j<=Math.min(k.n-1,i0+5);j++){const e=(j-i0)/2.5,m=Math.min(k.h[j],amt*Math.exp(-e*e));k.h[j]-=m;got+=m}
    if(got>.5&&ov){
      k.dirty=k.uns=true;const x=r.left+xl;
      for(let j=0,m=Math.min(4,got/5+1);j<m;j++)ov.clump(x+(rand()-.5)*10,sy+rand()*4,P.vx*.35+(rand()-.5)*60,Math.min(-40,P.vy*.3)-rand()*120,.9+rand()*1.6);
      for(let j=0;j<4;j++)ov.powder(x+(rand()-.5)*14,sy,P.vx*.25+(rand()-.5)*50,-20-rand()*60);
    }
  };
  k.shake=()=>{
    if(!ov||!o.shake)return;const t=performance.now();if(t-k.t0<3000)return;
    const{h,n}=k;let s=0;for(let i=0;i<n;i++)s+=h[i];if(s<n*o.base*.25)return;k.t0=t;
    c.classList.remove('jolt');void c.offsetWidth;c.classList.add('jolt');
    const r=k.r||el.getBoundingClientRect();
    for(let i=0;i<n;i++)h[i]*=.18+.2*rand();
    const m=Math.min(42,Math.round(k.w/16));
    for(let j=0;j<m;j++)ov.clump(r.left+12+rand()*(k.w-24),r.top-3-rand()*8,(rand()-.5)*130,-60-rand()*200,1+rand()*2.2);
    for(let j=0;j<m*2;j++)ov.powder(r.left+rand()*k.w,r.top-rand()*10,(rand()-.5)*90,-30-rand()*90);
    k.acc=-2.5;k.dirty=k.uns=true;
  };
  /* потроху знову нападає */
  k.step=dt=>{
    const{h,tg,n}=k;k.acc+=dt;
    if(k.acc>.2){const f=1-Math.exp(-k.acc/o.grow);k.acc=0;let ch=false;for(let i=0;i<n;i++)if(h[i]<tg[i]){h[i]+=(tg[i]-h[i])*f*(.5+R());ch=true}if(ch)k.dirty=k.uns=true}
    if(P.mouse&&performance.now()-P.t<60)k.dig();
    if(k.uns)k.relax();
  };
  capOf.set(el,k);caps.push(k);k.size();capIO.observe(el);capRO.observe(el);
  if(o.shake){
    el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')k.shake()});
    el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')k.shake()});
  }
};
if(nav)addCap(nav,{max:12,base:7,var:2.2,grow:9,catch:false,shake:false,lumps:false});
document.querySelectorAll('.plan,.flow,.term,.xm-band-in').forEach(el=>addCap(el,{max:24,base:13,var:4,grow:14,catch:true,shake:true,lumps:true}));

/* один цикл анімації на все; на прихованій вкладці стоїть, при «менше руху» не запускається */
addEventListener('pointermove',e=>{
  const t=performance.now();
  if(P.x>-1e3&&t-P.t<120){const dt=Math.max(.008,(t-P.t)/1000);P.vx=lerp(P.vx,cl((e.clientX-P.x)/dt,-2500,2500),.5);P.vy=lerp(P.vy,cl((e.clientY-P.y)/dt,-2500,2500),.5)}
  P.x=e.clientX;P.y=e.clientY;P.t=t;P.mouse=e.pointerType==='mouse';
},{passive:true});
const away=()=>{P.x=P.y=-1e4;P.vx=P.vy=0};
addEventListener('mouseout',e=>{if(!e.relatedTarget)away()});
addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')away()});
addEventListener('pointercancel',away);
const frame=t=>{
  raf=requestAnimationFrame(frame);
  const dt=Math.min(.05,Math.max(0,(t-last)/1000));last=t;T+=dt;
  const dk=Math.exp(-5*dt);P.vx*=dk;P.vy*=dk;
  live.length=0;for(const k of caps)if(k.vis){k.r=k.el.getBoundingClientRect();live.push(k)}
  for(const k of live)k.step(dt);
  if(ov)ov.step(dt);
  if(scene)scene.step(dt);
  for(const k of live)if(k.dirty)k.draw();
  if(ov)ov.draw();
};
const run=()=>{
  const on=!document.hidden&&!reduce;
  if(on&&!raf){last=performance.now();raf=requestAnimationFrame(frame)}
  else if(!on&&raf){cancelAnimationFrame(raf);raf=0}
};
document.addEventListener('visibilitychange',run);
run();

/* перемикач настроїв: лише на локальному перегляді */
if(q&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname)){
  const sw=$('nav','xm-sw');sw.setAttribute('aria-label','Варіанти оформлення');
  [['3','Вечір'],['1','День'],['4','День + зелений'],['2','Ніч'],['0','Без свята']].forEach(([n,t])=>{
    const a=$('a');a.textContent=t;a.href=location.pathname+'?xmas='+n;
    if(+n===v)a.setAttribute('aria-current','true');sw.appendChild(a);
  });
  document.body.appendChild(sw);
}
})();
