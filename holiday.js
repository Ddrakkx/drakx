/* Святкове оформлення Zentra.
   Вмикається саме в межах дат нижче і саме вимикається, прибирати вручну не треба.
   Перегляд поза датами: ?xmas=1 сніг, ?xmas=2 гірлянда, ?xmas=3 зимова ніч, ?xmas=0 вимкнути. */
(()=>{
'use strict';
const FROM=new Date(2026,11,1);   // з 1 грудня
const TO=new Date(2027,0,8);      // до 7 січня включно
const NICK=new Date(2026,11,7);   // до 6 грудня включно підпис «від Миколая»
const STYLE=1;                    // оформлення для відвідувачів: 1 сніг, 2 гірлянда, 3 зимова ніч
const OFFER=null;                 // окрема святкова знижка, наприклад {pct:10,until:'7 січня'}; null = без неї

const q=/[?&]xmas=(\d)/.exec(location.search);
const now=new Date();
const v=q?+q[1]:(now>=FROM&&now<TO?STYLE:0);
if(!v||v>3)return;

const root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hero=document.querySelector('.hero');
root.classList.add('xm','xm'+v);

const css=document.createElement('style');
css.textContent=`
.xm-chip{display:inline-flex;align-items:center;gap:10px;max-width:100%;margin:0 0 16px;padding:9px 16px 9px 12px;border-radius:22px;background:var(--card);box-shadow:0 0 0 1px var(--line),0 6px 18px rgba(0,0,0,.06);font-size:15px;font-weight:500;line-height:1.3;color:var(--ink);text-align:left;text-wrap:balance;animation:xm-in .7s var(--soft) .15s both}
.xm-chip svg{flex:none;width:20px;height:20px;color:#c8102e}
.xm-chip i{flex:none;font-style:normal;opacity:.45;transition:translate .3s var(--soft)}
.xm-chip:hover i{translate:3px 0}
@keyframes xm-in{from{opacity:0;translate:0 8px}}
.xm-snow{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1}
.xm-snow.fx{position:fixed;z-index:40}
.xm-gar{position:absolute;top:calc(100% - 2px);left:26px;right:26px;height:40px;pointer-events:none}
.xm-gar svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.xm-gar path{fill:none;stroke:#3a3a3a;stroke-width:1.5;vector-effect:non-scaling-stroke}
.xm-gar .b{position:absolute;display:block;width:9px;height:12px;margin:3px 0 0 -4.5px;border-radius:50%/42% 42% 58% 58%;background:currentColor;box-shadow:0 0 9px currentColor;animation:xm-tw 2.6s ease-in-out infinite;animation-delay:var(--d)}
.xm-gar .b::before{content:'';position:absolute;left:50%;top:-4px;width:5px;height:5px;margin-left:-2.5px;border-radius:1px;background:#3a3a3a}
@keyframes xm-tw{50%{opacity:.4}}
html.xm3 .hero{background:#0b1220;color:#fff;--ink:#fff;--ink2:#dfe5ee;--muted:#aab4c3;--line:rgba(255,255,255,.16);border-radius:0 0 var(--r) var(--r)}
html.xm3 .hero .grid{opacity:.18;filter:invert(1)}
html.xm3 .hero .pill.dark{background:#fff;color:#0b0b0b}
html.xm3 .hero .pill.light{background:rgba(255,255,255,.12);color:#fff}
html.xm3 .hero .proof a{text-decoration-color:rgba(255,255,255,.35)}
html.xm3 .hero .xm-chip{background:rgba(255,255,255,.1);color:#fff}
html.xm3 .hero .xm-chip svg{color:#ff8f9c}
.xm-sw{position:fixed;left:12px;bottom:12px;z-index:70;display:flex;gap:4px;padding:5px;border-radius:14px;background:#0b0b0b;color:#fff;font-size:13px;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.xm-sw a{padding:6px 10px;border-radius:10px;color:inherit;opacity:.65}
.xm-sw a[aria-current]{background:#fff;color:#0b0b0b;opacity:1}
@media (max-width:700px){.xm-chip{font-size:14px}.xm-sw{bottom:92px}}
@media (prefers-reduced-motion: reduce){.xm-chip,.xm-gar .b{animation:none}}
`;
document.head.appendChild(css);

/* плашка з подарунком у першому екрані */
const copy=hero&&hero.querySelector('.copy');
if(copy){
  const who=now<NICK?'Подарунок від Миколая':'Новорічний подарунок';
  const first=document.getElementById('first');
  let text='Новий рік із новим сайтом: прототип безкоштовно';
  if(OFFER)text=`${who}: знижка ${OFFER.pct}% на сайт або бота до ${OFFER.until}`;
  else if(first&&!first.hidden)text=`${who}: знижка 20% першому клієнтові у вашій ніші`;
  const cta=document.getElementById('cta');
  const a=document.createElement('a');
  a.className='xm-chip';a.target='_blank';a.rel='noopener';
  a.href=cta?cta.href.replace(/_hero\b/,'_xmas'):'https://t.me/ZentraUa_bot?start=auto_xmas';
  a.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M12 6 9.8 4M12 6l2.2-2M12 18l-2.2 2M12 18l2.2 2"/></svg><span></span><i aria-hidden="true">&rarr;</i>';
  a.querySelector('span').textContent=text;
  copy.prepend(a);
}

/* піксельний сніг */
function snow(host,fixed,dens,color,min,plus){
  const c=document.createElement('canvas');
  c.className='xm-snow'+(fixed?' fx':'');c.setAttribute('aria-hidden','true');
  if(fixed)host.appendChild(c);else host.insertBefore(c,host.querySelector('.grid')?.nextSibling||host.firstChild);
  const g=c.getContext('2d');let w=0,h=0,d=1,fl=[],raf=0,last=0,seen=true;
  const mk=top=>({x:Math.random()*w,y:top?-8:Math.random()*h,s:min+Math.floor(Math.random()*3),v:14+Math.random()*26,p:Math.random()*6.28,a:.55+Math.random()*.45});
  const draw=()=>{
    g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
    for(const f of fl){
      const x=Math.round(f.x+Math.sin(f.p)*6),y=Math.round(f.y);
      g.globalAlpha=f.a;g.fillStyle=color;
      if(plus){g.fillRect(x+f.s,y,f.s,f.s*3);g.fillRect(x,y+f.s,f.s*3,f.s)}
      else g.fillRect(x,y,f.s,f.s);
    }
  };
  const size=()=>{
    d=Math.min(2,devicePixelRatio||1);w=c.clientWidth;h=c.clientHeight;
    c.width=Math.round(w*d);c.height=Math.round(h*d);
    const n=Math.round(Math.min(90,Math.max(16,w*h/dens)));
    while(fl.length<n)fl.push(mk(false));fl.length=n;draw();
  };
  const tick=t=>{
    raf=requestAnimationFrame(tick);
    if(t-last<33)return;
    const dt=Math.min(.1,(t-last)/1000);last=t;
    for(const f of fl){f.y+=f.v*dt;f.p+=dt*(.5+f.s*.15);if(f.y>h+8)Object.assign(f,mk(true))}
    draw();
  };
  const run=()=>{
    const on=seen&&!document.hidden&&!reduce;
    if(on&&!raf){last=performance.now();raf=requestAnimationFrame(tick)}
    else if(!on&&raf){cancelAnimationFrame(raf);raf=0}
  };
  size();
  new ResizeObserver(size).observe(c);
  document.addEventListener('visibilitychange',run);
  if(!fixed)new IntersectionObserver(e=>{seen=e[0].isIntersecting;run()}).observe(c);
  run();
}

/* гірлянда висить на шапці й їде разом із нею */
function garland(){
  const nav=document.querySelector('.nav');if(!nav)return;
  const el=document.createElement('div');el.className='xm-gar';el.setAttribute('aria-hidden','true');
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

if(v===1)snow(document.body,true,13000,'#7d9bc6',1,true);
if(v===2)garland();
if(v===3&&hero)snow(hero,false,9000,'#fff',2,false);

/* перемикач варіантів: лише на локальному перегляді */
if(q&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname)){
  const sw=document.createElement('nav');sw.className='xm-sw';sw.setAttribute('aria-label','Варіанти оформлення');
  [['1','Сніг'],['2','Гірлянда'],['3','Зимова ніч'],['0','Без свята']].forEach(([n,t])=>{
    const a=document.createElement('a');a.textContent=t;a.href=location.pathname+'?xmas='+n;
    if(+n===v)a.setAttribute('aria-current','true');sw.appendChild(a);
  });
  document.body.appendChild(sw);
}
})();
