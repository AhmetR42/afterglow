/* "How well do we match?": compares the page you are on with another shared Afterglow link.
   Everything happens in this browser; the other link is decoded here, nothing is sent anywhere. */
"use strict";
window.AGMATCH=(()=>{
const S={en:{title:'How well do we match?',help:'Paste the link of another Afterglow page.',go:'Compare',bad:'That is not an Afterglow page link.',close:'Close',
  match:'match',arts:'Artists you share',songs:'Songs you share',none:'Nothing in common yet. A good reason to swap playlists.',you:'This page',them:'Their page',
  l0:'Different worlds',l1:'Some overlap',l2:'Good match',l3:'Same wavelength'},
 nl:{title:'Hoe goed passen we bij elkaar?',help:'Plak de link van een andere Afterglow-pagina.',go:'Vergelijk',bad:'Dat is geen link naar een Afterglow-pagina.',close:'Sluiten',
  match:'match',arts:'Artiesten die jullie delen',songs:'Nummers die jullie delen',none:'Nog niets gemeen. Een goede reden om playlists te ruilen.',you:'Deze pagina',them:'Hun pagina',
  l0:'Andere werelden',l1:'Wat overlap',l2:'Goede match',l3:'Zelfde golflengte'}};
const t=k=>(S[(window.AGAPP&&AGAPP.lang)||'en']||S.en)[k];
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const norm=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'');
/* score: shared artists count most, shared songs add on top; measured against the smaller page */
function compare(a,b){const an=new Map(a[1].map(x=>[norm(x[0]),x[0]])),bn=new Set(b[1].map(x=>norm(x[0])));
 const arts=[...an].filter(([k])=>k&&bn.has(k)).map(([,v])=>v);
 const as=new Map(a[1].flatMap(x=>x[2].map(r=>[r[0],[r[1],x[0],r[6]]]))),bs=new Set(b[1].flatMap(x=>x[2].map(r=>r[0])));
 const songs=[...as].filter(([k])=>bs.has(k)).map(([,v])=>v);
 const ra=arts.length/Math.max(1,Math.min(an.size,bn.size)),rs=songs.length/Math.max(1,Math.min(as.size,bs.size));
 const score=Math.round(100*Math.min(1,ra*.7+rs*.3+(arts.length?.08:0)));return{score,arts,songs};}
function label(n){return t(n>=75?'l3':n>=45?'l2':n>=15?'l1':'l0');}
function open(){const A=window.AGAPP;if(!A)return;const mine=window.AGSTORY?AGSTORY.current():A.SHARED;if(!mine)return;
 let box=document.getElementById('matchbox');if(box)box.remove();
 box=document.createElement('div');box.id='matchbox';box.className='keyhelp';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',t('title'));
 box.innerHTML=`<div class="keybox matchbox"><div class="stpickhead"><b>${esc(t('title'))}</b><button type="button" class="stico" data-x aria-label="${esc(t('close'))}">×</button></div>
 <form class="matchform"><label>${esc(t('help'))}<input type="url" required autocomplete="off" spellcheck="false" placeholder="https://…#p=…"></label><button class="btn">${esc(t('go'))}</button></form><p class="matchmsg" role="status"></p><div class="matchres"></div></div>`;
 document.body.appendChild(box);const shut=()=>{box.remove();removeEventListener('keydown',k);},k=e=>{if(e.key==='Escape')shut();};addEventListener('keydown',k);
 box.addEventListener('click',e=>{if(e.target===box||e.target.closest('[data-x]'))shut();});box.querySelector('input').focus();
 box.querySelector('form').addEventListener('submit',async e=>{e.preventDefault();const v=box.querySelector('input').value.trim(),msg=box.querySelector('.matchmsg'),out=box.querySelector('.matchres');
  let other=null;try{const h=v.slice(v.indexOf('#'));other=v.includes('#p=')?AG.validate(await AG.fromHash(h)):null;}catch(err){other=null;}
  if(!other){msg.textContent=t('bad');out.innerHTML='';return;}msg.textContent='';
  const r=compare(mine,other),you=esc(mine[0]||t('you')),them=esc(other[0]||t('them'));
  out.innerHTML=`<div class="matchscore" style="--m:${r.score}"><b>${r.score}%</b><span>${esc(t('match'))} · ${esc(label(r.score))}</span></div><p class="matchwho">${you} × ${them}</p>`+
   (r.arts.length||r.songs.length?(r.arts.length?`<h4>${esc(t('arts'))}</h4><p class="matchchips">${r.arts.map(a=>`<span>${esc(a)}</span>`).join('')}</p>`:'')+
   (r.songs.length?`<h4>${esc(t('songs'))}</h4><ul class="matchsongs">${r.songs.map(([s,a,c])=>`<li><i style="background:#${esc(c)}"></i>${esc(s)} <small>${esc(a)}</small></li>`).join('')}</ul>`:''):`<p>${esc(t('none'))}</p>`);});}
document.addEventListener('click',e=>{if(e.target.closest('[data-match]')){e.preventDefault();open();}});
return{compare,open};})();
