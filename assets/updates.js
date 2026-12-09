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
