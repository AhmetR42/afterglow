/* "What's new": the release notes, read from CHANGELOG.md and shown in a panel above the page */
"use strict";
(()=>{
const btn=document.getElementById('newsbtn');if(!btn)return;
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const inline=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`(.+?)`/g,'<code>$1</code>');
function md(t){let h='',open=false;const close=()=>{if(open){h+='</ul>';open=false;}};
 for(const line of t.split('\n')){
  if(line.startsWith('## ')){close();h+=`<h3>${inline(line.slice(3))}</h3>`;}
  else if(line.startsWith('- ')){if(!open){h+='<ul>';open=true;}h+=`<li>${inline(line.slice(2))}</li>`;}
  else if(line.trim()&&!line.startsWith('# ')&&!line.startsWith('The version')){close();h+=`<p>${inline(line)}</p>`;}}
 close();return h;}
let box=null,back=null;
async function show(){back=document.activeElement;
 if(!box){box=document.createElement('div');box.className='news';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-labelledby','newsh');
  box.innerHTML=`<div class="newsbox"><div class="newshead"><h2 id="newsh">${esc(btn.textContent)}</h2><button type="button" class="dx" aria-label="Close">×</button></div><div class="newsbody" tabindex="0"><p class="newsload">…</p></div></div>`;
  document.body.appendChild(box);
  box.addEventListener('click',e=>{if(e.target===box||e.target.closest('.dx'))hide();});
  try{const r=await fetch('CHANGELOG.md',{cache:'no-cache'});box.querySelector('.newsbody').innerHTML=md(await r.text());}
  catch(e){box.querySelector('.newsbody').innerHTML='<p><a href="https://github.com/AhmetR42/afterglow/blob/main/CHANGELOG.md" rel="noopener">CHANGELOG.md</a></p>';}}
 box.hidden=false;void box.offsetWidth;box.classList.add('in');document.documentElement.classList.add('locked');box.querySelector('.dx').focus({preventScroll:true});}
function hide(){if(!box)return;box.classList.remove('in');document.documentElement.classList.remove('locked');setTimeout(()=>{if(!box.classList.contains('in'))box.hidden=true;},400);if(back&&back.focus)back.focus({preventScroll:true});}
btn.addEventListener('click',show);
addEventListener('keydown',e=>{if(e.key==='Escape'&&box&&!box.hidden)hide();});
})();

/* installable app: keep the page's own files on the device so it opens offline */
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));

/* calm look: fewer moving parts, remembered on this device. The page reloads so every animation starts in the new mode */
(()=>{const b=document.getElementById('calmbtn');if(!b)return;const on=document.documentElement.classList.contains('calm');b.setAttribute('aria-pressed',on);b.classList.toggle('on',on);
 b.addEventListener('click',()=>{try{localStorage.setItem('afterglow-calm',on?'0':'1');}catch(e){}location.reload();});})();
/* install button: Android/desktop Chrome offer a real install prompt; iPhone gets the steps */
(()=>{const btns=[...document.querySelectorAll('[data-install]')];if(!btns.length)return;
 const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;if(standalone)return;
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);let ask=null;
 const show=()=>btns.forEach(b=>{b.hidden=false;const w=b.closest('.instwrap');if(w)w.hidden=false;});
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;show();});
 addEventListener('appinstalled',()=>btns.forEach(b=>{b.hidden=true;const w=b.closest('.instwrap');if(w)w.hidden=true;}));
 if(ios)show();
 btns.forEach(b=>b.addEventListener('click',async()=>{if(ask){ask.prompt();await ask.userChoice.catch(()=>{});ask=null;return;}
  let tip=document.getElementById('installtip');if(!tip){tip=document.createElement('p');tip.id='installtip';tip.className='installtip';tip.setAttribute('role','status');tip.setAttribute('data-i','insthelp');}
  tip.textContent=(window.AGAPP&&AGAPP.txt)?AGAPP.txt('insthelp'):tip.textContent;b.closest('.mkbtns,.ofoot')?.after(tip);}));})();

/* keyboard shortcuts: space plays or pauses, arrows move between songs, M changes the meter in Now playing, ? shows the list */
(()=>{const S={en:{title:'Keyboard shortcuts',play:'Play or pause',next:'Next song',prev:'Previous song',help:'Show this list',meter:'Change the meter style in Now playing',zen:'Full screen in Now playing',close:'Close'},
 nl:{title:'Sneltoetsen',play:'Afspelen of pauzeren',next:'Volgend nummer',prev:'Vorig nummer',help:'Deze lijst tonen',meter:'Wissel de meterstijl in Nu speelt',zen:'Volledig scherm in Nu speelt',close:'Sluiten'}};
 const T=k=>(S[(window.AGAPP&&AGAPP.lang)||'en']||S.en)[k];
 const busy=e=>e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,textarea,select,[contenteditable],button,a,iframe')&&e.key===' '||e.target.closest('input,textarea,select,[contenteditable]')||document.querySelector('#studio.in,#stpick,.news.in,#playing:not([hidden]) input');
 const list=()=>{const A=window.AGAPP;return A?A.A.flatMap(a=>a.songs):[];};
 function go(d){const A=window.AGAPP,L=list();if(!A||!L.length)return;const i=L.indexOf(A.sp.cur);A.playSong(L[i<0?0:(i+d+L.length)%L.length]);}
 function help(){let b=document.getElementById('keyhelp');if(b){b.remove();return;}b=document.createElement('div');b.id='keyhelp';b.className='keyhelp';b.setAttribute('role','dialog');b.setAttribute('aria-modal','true');b.setAttribute('aria-label',T('title'));
  b.innerHTML=`<div class="keybox"><div class="stpickhead"><b>${T('title')}</b><button type="button" class="stico" aria-label="${T('close')}">×</button></div><dl><dt><kbd>Space</kbd></dt><dd>${T('play')}</dd><dt><kbd>→</kbd></dt><dd>${T('next')}</dd><dt><kbd>←</kbd></dt><dd>${T('prev')}</dd><dt><kbd>M</kbd></dt><dd>${T('meter')}</dd><dt><kbd>F</kbd></dt><dd>${T('zen')}</dd><dt><kbd>?</kbd></dt><dd>${T('help')}</dd></dl></div>`;
  document.body.appendChild(b);b.addEventListener('click',e=>{if(e.target===b||e.target.closest('button'))b.remove();});b.querySelector('button').focus();}
 addEventListener('keydown',e=>{if(e.key==='Escape'){document.getElementById('keyhelp')?.remove();return;}
  if(document.getElementById('keyhelp')&&e.key!=='?')return;if(busy(e))return;const A=window.AGAPP;if(!A)return;
  if(e.key===' '){e.preventDefault();if(A.sp.cur&&A.sp.ctrl){A.sp.paused?A.sp.ctrl.resume():A.sp.ctrl.pause();}else go(0);}
  else if(e.key==='ArrowRight'){e.preventDefault();go(1);}else if(e.key==='ArrowLeft'){e.preventDefault();go(-1);}else if(e.key==='?'){e.preventDefault();help();}
  else if((e.key==='f'||e.key==='F')&&document.documentElement.classList.contains('npon')&&window.AGZEN){e.preventDefault();AGZEN.set(!AGZEN.on);}
  else if((e.key==='m'||e.key==='M')&&document.documentElement.classList.contains('npon')){e.preventDefault();document.getElementById('npmeter')?.click();}});
 document.getElementById('keysbtn')?.addEventListener('click',help);
 window.AGKEYS={help};})();

/* safety net: if this phone still runs files from an older release next to a newer page (an old offline copy),
   clear the stored copies once and load everything fresh */
addEventListener('load',()=>{const shown=(document.querySelector('[data-ver]')||{}).textContent||'',want='v'+(window.AG&&AG.VERSION);
 const stale=shown&&want&&shown.trim()!==want||!(window.AGLOCAL&&'loaded' in AGLOCAL)||!window.AGSTATS;
 let tried=false;try{tried=sessionStorage.getItem('afterglow-fresh')==='1';}catch(e){}
 if(!stale||tried)return;try{sessionStorage.setItem('afterglow-fresh','1');}catch(e){}
 Promise.all([window.caches?caches.keys().then(k=>Promise.all(k.map(x=>caches.delete(x)))):0,
  navigator.serviceWorker?navigator.serviceWorker.getRegistrations().then(r=>Promise.all(r.map(x=>x.unregister()))):0]).finally(()=>location.reload());});
