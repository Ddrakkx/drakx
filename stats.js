/* Статистика Zentra: Microsoft Clarity (заходи, глибина прокрутки, кліки, записи сесій).
   Працює лише на zentra.com.ua, щоб локальні перевірки не псували цифри.
   Мітки для сплиту A/B у розсилці:
     ab=B, biz, niche: сторінка /w/ (?b=назва&n=ніша);
     ab=A: інші сторінки, якщо в посиланні є ?r=<номер ліда> (так парсер позначає посилання з повідомлень);
     lead: номер ліда з ?r=, якщо є.
   Мітки зберігаються на всю вкладку, тож перехід із /beauty/ на демо лишається в тій самій групі.
   Подія bot_click і мітка bot (start-мітка) при натисканні на посилання в Telegram. */
(()=>{
'use strict';
const ID='zmuxmoeur6';  // ID проєкту Clarity (Settings → Overview → Project ID)
if(!ID||location.hostname!=='zentra.com.ua')return;
(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,'clarity','script',ID);
const set=(k,v)=>{if(v)clarity('set',k,String(v).slice(0,80));};
const q=new URLSearchParams(location.search),path=location.pathname,w=path.startsWith('/w/');
let tags={};
if(w)tags={ab:'B',biz:q.get('b'),niche:q.get('n'),lead:q.get('r')};
else if(q.get('r'))tags={ab:'A',lead:q.get('r')};
try{
  if(tags.ab)sessionStorage.setItem('zentra_ab',JSON.stringify(tags));
  else tags=JSON.parse(sessionStorage.getItem('zentra_ab')||'{}');
}catch(e){}
for(const k in tags)set(k,tags[k]);
set('page',w?'w':(path.split('/').filter(Boolean).slice(0,2).join('/')||'home'));
document.addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('a[href*="t.me/"]');
  if(!a)return;
  const m=/[?&]start=([\w-]+)/.exec(a.href);
  set('bot',m?m[1]:'bot');
  clarity('event','bot_click');
},true);
})();
