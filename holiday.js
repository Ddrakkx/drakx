/* Святкове оформлення Zentra.
   Вмикається саме в межах дат нижче і саме вимикається, прибирати вручну не треба.
   Перегляд поза датами: ?xmas=1 сніжний день, ?xmas=4 день із зеленим, ?xmas=2 зимова ніч, ?xmas=3 різдвяний вечір, ?xmas=0 вимкнути. */
(()=>{
'use strict';
const FROM=new Date(2026,11,1);   // з 1 грудня
const TO=new Date(2027,0,8);      // до 7 січня включно
const NICK=new Date(2026,11,7);   // до 6 грудня включно підпис «від Миколая»
const NY=new Date(2027,0,1);      // до цієї миті йде відлік
const STYLE=1;                    // настрій для відвідувачів: 1 сніжний день, 4 день із зеленим, 2 зимова ніч, 3 різдвяний вечір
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
--xm-cap:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 24' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='.35' stop-color='%23fff'/%3E%3Cstop offset='1' stop-color='%23d3e1f1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath fill='url(%23g)' d='M6 12C6 5 14 3 24 4C40 0 70 1 96 3C130 0 170 0 204 3C232 1 262 0 278 4C288 3 294 6 294 12C294 17 288 18 282 17C276 16 272 22 266 21C260 20 262 15 252 15C236 15 228 19 212 18C204 17.5 204 24 196 23.5C189 23 192 17 180 16.5C160 16 140 19 118 18C108 17.5 110 21.5 102 21C95 20.5 98 16.5 86 16C66 15.5 52 19 36 18C28 17.5 28 22 21 21.5C12 21 6 18 6 12Z'/%3E%3C/svg%3E");
--xm-flake:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.8' stroke-linecap='round'%3E%3Cpath d='${FLAKE}'/%3E%3C/svg%3E")}
html.xm1{--bg:#dbe8f6;--xm-acc:#b3162b;--xm-btn:#c21a2e;--xm-btn2:#d32a3e;--xm-btnc:#fff;--xm-sh:170,20,40;
--xm-sky:linear-gradient(180deg,#cbe1f6 0%,#e0edf9 58%,#f1f7fd 100%);--xm-h1:#bcd6ee;--xm-h2:#fff;--xm-far:#8db3b6;--xm-pine:#1f6b4f;--xm-snow:#fff;--xm-trunk:#6b4a32;--xm-house:#8a5a3c;
--xm-kick:#b3162b;--xm-chipbg:#fff;--xm-chipc:#0b0b0b;--xm-chipln:rgba(194,26,46,.32);
--xm-band:linear-gradient(135deg,#cc1a33,#960a20);--xm-go:#fff;--xm-goc:#0b0b0b;--xm-fh:#d2e2f2}
html.xm2{--bg:#dde3f3;--xm-acc:#27397a;--xm-btn:#f0b429;--xm-btn2:#f7c443;--xm-btnc:#1a1405;--xm-sh:160,110,0;
--xm-sky:linear-gradient(180deg,#070d26 0%,#14204d 56%,#27397a 100%);--xm-h1:#2c3f7e;--xm-h2:#cdd9f3;--xm-far:#1b2b5c;--xm-pine:#123047;--xm-snow:#eef2fd;--xm-trunk:#2a2030;--xm-house:#3a2c3f;
--xm-kick:#f5cf6b;--xm-chipbg:rgba(255,255,255,.12);--xm-chipc:#fff;--xm-chipln:rgba(255,255,255,.26);
--xm-band:linear-gradient(135deg,#1b2a5c,#070d26);--xm-go:#f0b429;--xm-goc:#1a1405;--xm-fh:#d2d9ec}
html.xm3{--bg:#f1e7d6;--xm-acc:#0f5a41;--xm-btn:#b3162b;--xm-btn2:#c9263b;--xm-btnc:#fff;--xm-sh:150,20,35;
--xm-sky:linear-gradient(180deg,#0a2f22 0%,#12493a 60%,#1c6149 100%);--xm-h1:#226f53;--xm-h2:#fffaf0;--xm-far:#0d3a2a;--xm-pine:#0a3323;--xm-snow:#fffaf0;--xm-trunk:#3b2a1c;--xm-house:#5b3a26;
--xm-kick:#f5cf6b;--xm-chipbg:rgba(255,255,255,.12);--xm-chipc:#fff;--xm-chipln:rgba(245,207,107,.45);
--xm-band:linear-gradient(135deg,#14523a,#0a2f22);--xm-go:#f5cf6b;--xm-goc:#1a1405;--xm-fh:#e6dcc8}
html.xm4{--xm-acc:#0f5a41;--xm-pine:#14573d;--xm-band:linear-gradient(135deg,#17603f,#0a3a27);--xm-go:#c21a2e;--xm-goc:#fff}
html.xm4 .xm-band-in{box-shadow:0 24px 50px -28px rgba(10,58,39,.6)}

html.xm .pill.dark{color:var(--xm-btnc);--sh:var(--xm-sh);background:linear-gradient(180deg,rgba(255,255,255,.24),rgba(255,255,255,.05) 46%,rgba(255,255,255,0) 54%,rgba(255,255,255,.1)),var(--xm-btn)}
html.xm .pill.dark:hover{background:linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,.07) 46%,rgba(255,255,255,0) 54%,rgba(255,255,255,.12)),var(--xm-btn2)}

html.xm .hero{background:var(--xm-sky);padding-bottom:calc(max(150px,18.06vw)*.86 + 20px)}
html.xm1 .hero .grid{opacity:.45}
html.xm2 .hero .grid,html.xm3 .hero .grid{opacity:.16;filter:invert(1)}
html.xm2 .hero .copy,html.xm3 .hero .copy{color:#fff;--ink:#fff;--ink2:#e3e8f2;--muted:#c6cede;--line:rgba(255,255,255,.18)}
html.xm2 .hero .pill.light,html.xm3 .hero .pill.light{background:rgba(255,255,255,.14);color:#fff}
html.xm2 .hero .proof a,html.xm3 .hero .proof a{text-decoration-color:rgba(255,255,255,.4)}
html.xm .hero .copy .eyebrow{color:var(--xm-kick)}
.xm-sky{position:absolute;inset:0;z-index:-1;pointer-events:none}
html.xm1 .xm-sky{background:radial-gradient(38% 34% at 84% 12%,rgba(255,255,255,.95),transparent 72%)}
.xm-moon{position:absolute;top:clamp(84px,13vh,128px);right:max(7vw,18px);width:clamp(52px,7vw,96px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 36% 34%,#fffbe6,#f5e2a0);box-shadow:0 0 0 12px rgba(255,240,180,.07),0 0 70px 14px rgba(255,236,170,.34)}
.xm-scene{position:absolute;left:0;right:0;bottom:-1px;height:max(150px,18.06vw);z-index:-1;pointer-events:none}
.xm-scene svg,.xm-foot svg{display:block;width:100%;height:100%}
.xm-scene svg{overflow:visible}
.xm-scene .xm-l{transition:transform 1.1s var(--soft)}
.xm-l1{transform:translateX(calc(var(--mx,0)*10px))}.xm-l2{transform:translateX(calc(var(--mx,0)*22px))}.xm-l3{transform:translateX(calc(var(--mx,0)*38px))}
.xm-scene .h1{fill:var(--xm-h1)}.xm-scene .h2{fill:var(--xm-h2)}.xm-scene .h3{fill:var(--bg)}
.xm-pn{fill:var(--xm-pine)}.xm-sn{fill:var(--xm-snow)}.xm-tk{fill:var(--xm-trunk)}
.xm-far .xm-pn{fill:var(--xm-far)}.xm-far .xm-sn{fill:var(--xm-h2);opacity:.75}.xm-far .xm-tk{fill:var(--xm-far)}
.xm-hs{fill:var(--xm-house)}.xm-dr{fill:rgba(0,0,0,.4)}.xm-wn{fill:#ffd36b;filter:drop-shadow(0 0 3px #ffc84a)}
.xm-st{fill:#f5c542;filter:drop-shadow(0 0 2.5px #f5c542)}
.xm-lt{animation:xm-tw 2.4s ease-in-out infinite}
.xm-lt:nth-child(3n){animation-delay:.8s}.xm-lt:nth-child(3n+1){animation-delay:1.6s}

.xm-chip{display:inline-flex;align-items:center;gap:10px;max-width:100%;margin:0 0 16px;padding:10px 18px 10px 13px;border-radius:24px;background:var(--xm-chipbg);box-shadow:0 0 0 1.5px var(--xm-chipln),0 8px 22px rgba(0,0,0,.08);font-size:15px;font-weight:600;line-height:1.3;color:var(--xm-chipc);text-align:left;text-wrap:balance;animation:xm-in .7s var(--soft) .15s both}
.xm-chip svg{flex:none;width:20px;height:20px;color:var(--xm-kick)}
.xm-chip i{flex:none;font-style:normal;opacity:.5;transition:translate .3s var(--soft)}
.xm-chip:hover i{translate:3px 0}
@keyframes xm-in{from{opacity:0;translate:0 8px}}
@keyframes xm-tw{50%{opacity:.35}}

.xm-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40}

html.xm .nav::after{content:'';position:absolute;left:22px;right:22px;top:-9px;height:21px;pointer-events:none;background:var(--xm-cap) center/100% 100% no-repeat;filter:drop-shadow(0 1.5px 1px rgba(40,70,110,.22))}
.xm-gar{position:absolute;top:calc(100% - 2px);left:26px;right:26px;height:40px;pointer-events:none}
.xm-gar svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.xm-gar path{fill:none;stroke:var(--xm-wire);stroke-width:1.5;vector-effect:non-scaling-stroke}
.xm-gar .b{position:absolute;display:block;width:9px;height:12px;margin:3px 0 0 -4.5px;border-radius:50%/42% 42% 58% 58%;background:currentColor;box-shadow:0 0 9px currentColor;animation:xm-tw 2.6s ease-in-out infinite;animation-delay:var(--d)}
.xm-gar .b::before{content:'';position:absolute;left:50%;top:-4px;width:5px;height:5px;margin-left:-2.5px;border-radius:1px;background:var(--xm-wire)}
.xm-logo{display:block;width:auto;height:${LOGO_H}px}

html.xm :is(.plan,.flow,.term,.xm-band-in){position:relative}
html.xm :is(.plan,.flow,.term,.xm-band-in)::before{content:'';position:absolute;left:18px;right:18px;top:-14px;height:30px;pointer-events:none;background:var(--xm-cap) center/100% 100% no-repeat;filter:drop-shadow(0 2px 1.5px rgba(40,80,130,.3));transform-origin:50% 90%}
html.xm .xm-shed::before{animation:xm-shed 5.5s var(--soft) both}
@keyframes xm-shed{7%{transform:translateY(-4px) rotate(-1.6deg)}14%{transform:translateY(0) rotate(1.1deg)}24%,52%{transform:translateY(7px) scale(.94,.24);opacity:.45}100%{transform:none;opacity:1}}
html.xm .head::before{content:'';flex:none;width:26px;height:26px;background:var(--xm-acc);-webkit-mask:var(--xm-flake) center/contain no-repeat;mask:var(--xm-flake) center/contain no-repeat}

.xm-band{padding:clamp(80px,10vw,128px) 0 0}
.xm-band-in{isolation:isolate;display:grid;grid-template-columns:auto 1fr;align-items:center;gap:clamp(24px,4.4vw,60px);padding:clamp(28px,4.4vw,52px);border-radius:var(--r);background:var(--xm-band);color:#fff;box-shadow:0 24px 50px -28px rgba(var(--xm-sh),.55)}
.xm-band-bg{position:absolute;inset:0;z-index:-1;overflow:hidden;border-radius:inherit;pointer-events:none}
.xm-band-bg::before,.xm-band-bg::after{content:'';position:absolute;width:190px;height:190px;background:#fff;opacity:.09;-webkit-mask:var(--xm-flake) center/contain no-repeat;mask:var(--xm-flake) center/contain no-repeat}
.xm-band-bg::before{right:-44px;top:-52px;rotate:12deg}
.xm-band-bg::after{left:36%;bottom:-88px;width:150px;height:150px;rotate:-18deg}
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
.xm-foot div{height:max(96px,11.8vw)}
.xm-foot .f1{fill:var(--xm-fh)}.xm-foot .f2{fill:#fff}
html.xm footer{background:#fff}

.xm-sw{position:fixed;left:12px;bottom:12px;z-index:70;display:flex;flex-wrap:wrap;max-width:calc(100vw - 24px);gap:4px;padding:5px;border-radius:14px;background:#0b0b0b;color:#fff;font-size:13px;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.xm-sw a{padding:6px 10px;border-radius:10px;color:inherit;opacity:.65;white-space:nowrap}
.xm-sw a[aria-current]{background:#fff;color:#0b0b0b;opacity:1}
@media (max-width:760px){
  .xm-band-in{grid-template-columns:1fr}
  .xm-cd div{flex:1;min-width:0}
}
@media (max-width:700px){.xm-chip{font-size:14px}.xm-sw{bottom:78px}.xm-moon{top:76px}}
@media (prefers-reduced-motion: reduce){.xm-chip,.xm-gar .b,.xm-lt,.xm-shed::before{animation:none}.xm-scene .xm-l{transform:none}}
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
  const nb=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
  const cut=t=>t.replace(/\d{1,3}(?:[  ]\d{3})*/g,m=>nb(Math.round(+m.replace(/\D/g,'')*(100-pct)/10000)*100));
  const tag=OFFER?`−${pct}% до ${OFFER.until}`:`−${pct}% першому клієнтові`;
  document.querySelectorAll('#prices .cost').forEach(el=>{
    const old=el.textContent.trim();
    el.innerHTML=`<span class="xm-old"><s>${old}</s><em class="xm-tag">${tag}</em></span><span class="xm-new">${cut(old)}</span>`;
  });
  /* «на 1 500–2 500 грн дешевше, ніж окремо» теж рахуємо від нових цін */
  document.querySelectorAll('#prices .sets .was').forEach(el=>{el.textContent=cut(el.textContent)});
}
const SNOWFLAKE=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="${FLAKE}"/></svg>`;

/* зимовий пейзаж: пагорби, ялинки, хатинка */
const pine=(x,y,s,cls,deco)=>{
  let o='';
  for(const [a,b,hw,sy,n] of [[36,6,23,17,5],[50,23,18,33,4],[62,40,13,51,3]]){
    const sx=hw/(a-b)*(a-sy),st=2*sx/n;
    let d=`M0-${a} ${sx.toFixed(1)}-${sy}`;
    for(let i=0;i<n;i++)d+=`q${(-st/2).toFixed(2)} ${(st*.55).toFixed(2)} ${(-st).toFixed(2)} 0`;
    o+=`<path class="xm-pn" d="M0-${a} ${hw}-${b}H-${hw}z"/><path class="xm-sn" d="${d}z"/>`;
  }
  if(deco){
    const col=['#e5484d','#f2b233','#4d8fe8','#fff'];
    o+=[[-4,-45],[5,-43],[-9,-28],[2,-27],[11,-26],[-15,-10],[-5,-11],[6,-10],[16,-9]]
      .map(([cx,cy],i)=>`<circle class="xm-lt" cx="${cx}" cy="${cy}" r="2.1" fill="${col[i%4]}"/>`).join('');
    o+='<path class="xm-st" transform="translate(0 -66)" d="M0-7 1.76-2.43 6.66-2.16 2.85 .93 4.11 5.66 0 3-4.11 5.66-2.85 .93-6.66-2.16-1.76-2.43z"/>';
  }
  return `<g class="${cls}" transform="translate(${x} ${y.toFixed(1)}) scale(${s})"><rect class="xm-tk" x="-3" y="-8" width="6" height="10"/>${o}</g>`;
};
const house=(x,y,s)=>`<g transform="translate(${x} ${y.toFixed(1)}) scale(${s})"><rect class="xm-hs" x="9" y="-43" width="7" height="14"/><rect class="xm-sn" x="7.500" y="-45.500" width="10" height="4" rx="2"/><rect class="xm-hs" x="-20" y="-24" width="40" height="26"/><path class="xm-dr" d="M-28-20h56l-4 4h-48z"/><path class="xm-sn" d="M-29-20 0-45 29-20z"/><rect class="xm-wn" x="-14" y="-15" width="10" height="10" rx="1.500"/><rect class="xm-dr" x="4" y="-15" width="9" height="17" rx="1"/></g>`;
/* пагорби трохи ширші за кадр, щоб при русі мишкою не з'являлися краї */
const area=(f,H)=>{let d='M-96 '+H;for(let x=-96;x<=1536;x+=16)d+=`L${x} ${f(x).toFixed(1)}`;return d+`L1536 ${H}Z`};
const hb=x=>138+22*Math.sin(x/210+.6)+8*Math.sin(x/77);
const hm=x=>186+16*Math.sin(x/260+2.1)+6*Math.sin(x/95+1);
const hf=x=>230+11*Math.sin(x/300+4)+4*Math.sin(x/120);
const f1=x=>96+14*Math.sin(x/190+1)+6*Math.sin(x/70);
const f2=x=>138+10*Math.sin(x/240+3)+4*Math.sin(x/90);
const trees=(list,f,cls)=>list.map(([x,s])=>pine(x,f(x)+2,s,cls)).join('');

if(hero){
  const sky=$('div','xm-sky');sky.setAttribute('aria-hidden','true');
  if(base>1){
    const st=[];
    for(let i=0;i<46;i++)st.push(`radial-gradient(circle ${i%3?1.1:1.7}px at ${(Math.random()*100).toFixed(1)}% ${(Math.random()*60).toFixed(1)}%,${v===3?'#f7d77e':'#fff'} 0 60%,transparent 100%)`);
    if(v===3)st.push('radial-gradient(60% 46% at 50% 0,rgba(255,214,120,.2),transparent 70%)');
    sky.style.backgroundImage=st.join(',');
    if(v===2)sky.appendChild($('div','xm-moon'));
  }
  const sc=$('div','xm-scene',`<svg viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="xm-l xm-l1"><path class="h1" d="${area(hb,260)}"/>${trees([[90,.62],[150,.5],[330,.7],[395,.55],[640,.6],[1010,.7],[1075,.52],[1290,.66],[1350,.5]],hb,'xm-far')}</g><g class="xm-l xm-l2"><path class="h2" d="${area(hm,260)}"/>${house(585,hm(585)+3,1.25)}${trees([[40,1.25],[205,1],[262,1.35],[470,.95],[760,1.05],[1150,1.2],[1215,.95],[1395,1.3]],hm,'')}${pine(900,hm(900)+3,1.9,'',true)}</g><g class="xm-l xm-l3">${[[196,3.8],[56,6.2],[1242,3.6],[1386,6.4]].map(([x,k])=>pine(x,hf(x)+8,k,'')).join('')}<path class="h3" d="${area(hf,260)}"/></g></svg>`);
  const grid=hero.querySelector('.grid');
  hero.insertBefore(sc,grid?grid.nextSibling:hero.firstChild);
  hero.insertBefore(sky,sc);
  /* пейзаж живий: ближні пагорби й ялинки рухаються за мишкою сильніше, дальні слабше */
  if(!reduce){
    hero.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')sc.style.setProperty('--mx',(.5-e.clientX/innerWidth).toFixed(3))});
    hero.addEventListener('pointerleave',()=>sc.style.setProperty('--mx','0'));
  }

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
}

/* сніг на всю сторінку: справжні шестипроменеві сніжинки, курсор їх розганяє;
   сюди ж падають грудочки снігу, струшені з карток */
const snow=(()=>{
  const c=$('canvas','xm-snow');c.setAttribute('aria-hidden','true');document.body.appendChild(c);
  const g=c.getContext('2d');let w=0,h=0,d=1,fl=[],bits=[],raf=0,last=0,px=-1e4,py=-1e4;
  /* три види сніжинок, малюємо один раз; синюватий контур, щоб їх було видно і на білому */
  const S=64,R=S/2-6;
  const sprite=k=>{
    const s=$('canvas');s.width=s.height=S;
    const x=s.getContext('2d');x.translate(S/2,S/2);
    x.lineCap=x.lineJoin='round';x.strokeStyle='#fff';x.lineWidth=k===2?5.4:4.6;
    x.shadowColor='rgba(45,85,145,.75)';x.shadowBlur=4;
    const br=(at,len)=>{x.moveTo(0,-at);x.lineTo(-len,-at-len);x.moveTo(0,-at);x.lineTo(len,-at-len)};
    x.beginPath();
    for(let i=0;i<6;i++){
      x.moveTo(0,0);x.lineTo(0,-R);
      if(k===0)br(R*.5,R*.3);
      else if(k===1){br(R*.32,R*.2);br(R*.64,R*.19)}
      else{x.moveTo(-R*.26,-R*.66);x.lineTo(0,-R*.4);x.lineTo(R*.26,-R*.66)}
      x.rotate(Math.PI/3);
    }
    x.stroke();
    return s;
  };
  const sp=[sprite(0),sprite(1),sprite(2)];
  const mk=top=>{const s=11+Math.random()**1.6*15;return{x:Math.random()*w,y:top?-s:Math.random()*h,s,v:14+s*2.2,p:Math.random()*6.28,r:Math.random()*6.28,vr:(Math.random()-.5)*1.1,k:Math.random()*3|0,a:.55+Math.random()*.4,vx:0,vy:0}};
  const draw=()=>{
    g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
    for(const f of fl){
      const cs=Math.cos(f.r)*d,sn=Math.sin(f.r)*d;
      g.globalAlpha=f.a;g.setTransform(cs,sn,-sn,cs,(f.x+Math.sin(f.p)*10)*d,f.y*d);
      g.drawImage(sp[f.k],-f.s/2,-f.s/2,f.s,f.s);
    }
    if(bits.length){
      g.setTransform(d,0,0,d,0,0);g.fillStyle='#fff';g.strokeStyle='rgba(60,100,160,.4)';g.lineWidth=.8;
      for(const b of bits){g.globalAlpha=Math.max(0,b.a);g.beginPath();g.arc(b.x,b.y,b.r,0,6.283);g.fill();g.stroke()}
    }
    g.globalAlpha=1;
  };
  const size=()=>{
    d=Math.min(2,devicePixelRatio||1);w=c.clientWidth;h=c.clientHeight;
    c.width=Math.round(w*d);c.height=Math.round(h*d);
    const n=Math.round(Math.min(60,Math.max(16,w*h/20000)));
    while(fl.length<n)fl.push(mk(false));fl.length=n;draw();
  };
  const tick=t=>{
    raf=requestAnimationFrame(tick);
    if(t-last<33)return;
    const dt=Math.min(.1,(t-last)/1000);last=t;
    const damp=Math.exp(-2.4*dt);
    for(const f of fl){
      const dx=f.x-px,dy=f.y-py,q=dx*dx+dy*dy;
      if(q<16900&&q>1){const m=Math.sqrt(q),k=(1-m/130)*1500*dt/m;f.vx+=dx*k;f.vy+=dy*k}
      f.vx*=damp;f.vy*=damp;
      f.x+=f.vx*dt;f.y+=(f.v+f.vy)*dt;f.p+=dt*(.3+f.s*.03);f.r+=f.vr*dt;
      if(f.y>h+f.s||f.y<-80||f.x<-80||f.x>w+80)Object.assign(f,mk(true));
    }
    if(bits.length){
      const air=Math.exp(-1.4*dt);
      for(const b of bits){b.vy+=540*dt;b.vx*=air;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a-=dt*.3}
      bits=bits.filter(b=>b.y<h+10&&b.a>0);
    }
    draw();
  };
  const run=()=>{
    const on=!document.hidden&&!reduce;
    if(on&&!raf){last=performance.now();raf=requestAnimationFrame(tick)}
    else if(!on&&raf){cancelAnimationFrame(raf);raf=0}
  };
  size();
  new ResizeObserver(size).observe(c);
  document.addEventListener('visibilitychange',run);
  addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY},{passive:true});
  const away=()=>{px=py=-1e4};
  addEventListener('mouseout',e=>{if(!e.relatedTarget)away()});
  addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')away()});
  addEventListener('pointercancel',away);
  run();
  return{
    /* грудочки снігу злітають з верхнього краю картки і падають */
    burst(x0,x1,y){
      if(reduce)return;
      for(let i=0;i<34;i++)bits.push({x:x0+Math.random()*(x1-x0),y:y+Math.random()*10,vx:(Math.random()-.5)*120,vy:-30-Math.random()*160,r:1+Math.random()*2.4,a:1});
      if(bits.length>400)bits.splice(0,bits.length-400);
    }
  };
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
  const ft=$('div','xm-foot',`<p>Теплих свят і вдалого нового року</p><div aria-hidden="true"><svg viewBox="0 0 1440 170" preserveAspectRatio="xMidYMax slice"><path class="f1" d="${area(f1,170)}"/>${trees([[120,.9],[180,.65],[420,1],[640,.7],[700,.85],[760,1.15],[1040,.75],[1280,1.05],[1340,.7]],f1,'')}<path class="f2" d="${area(f2,170)}"/></svg></div>`);
  footer.before(ft);
}

/* сніг на картках: навести мишку або торкнутися, і він осипається, а за кілька секунд нападає знову */
document.querySelectorAll('.plan,.flow,.term,.xm-band-in').forEach(el=>{
  let t0=-1e5;
  const shed=()=>{
    const t=performance.now();if(t-t0<5600)return;t0=t;
    el.classList.remove('xm-shed');void el.offsetWidth;el.classList.add('xm-shed');
    const r=el.getBoundingClientRect();snow.burst(r.left+26,r.right-26,r.top-8);
  };
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')shed()});
  el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')shed()});
});

/* перемикач настроїв: лише на локальному перегляді */
if(q&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname)){
  const sw=$('nav','xm-sw');sw.setAttribute('aria-label','Варіанти оформлення');
  [['1','День'],['4','День + зелений'],['2','Ніч'],['3','Вечір'],['0','Без свята']].forEach(([n,t])=>{
    const a=$('a');a.textContent=t;a.href=location.pathname+'?xmas='+n;
    if(+n===v)a.setAttribute('aria-current','true');sw.appendChild(a);
  });
  document.body.appendChild(sw);
}
})();
