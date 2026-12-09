/* The example gallery: a few made-up pages, each opened with one tap as a normal shared link */
"use strict";
(()=>{
const box=document.getElementById('exgrid');if(!box||!window.AGEX||!window.AG)return;
const app=()=>window.AGAPP,esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const pages=AGEX.map(p=>AG.validate(p)).filter(Boolean);
/* how much an example overlaps with the page this visitor made in the studio */
function mine(){try{return AG.validate(JSON.parse(localStorage.getItem('afterglow-mine')));}catch(e){return null;}}
function share(p,m){if(!m)return null;const an=new Set(m[1].map(a=>a[0].toLowerCase())),ids=new Set(m[1].flatMap(a=>a[2].map(r=>r[0])));
 return{a:p[1].filter(a=>an.has(a[0].toLowerCase())).length,s:p[1].flatMap(a=>a[2]).filter(r=>ids.has(r[0])).length};}
function render(){const A=app(),t=(k,x)=>(A?A.txt(k):k).replace(/\{(na|ns|name)\}/g,(_,q)=>x[q]),m=mine();
 box.innerHTML=pages.map((p,n)=>{const songs=p[1].flatMap(a=>a[2]),sh=share(p,m);
  const stripes=songs.map(r=>`<i style="--c:#${esc(r[6])}"></i>`).join('');
  return `<article class="excard" style="--ac:#${esc(p[3])};--i:${n}">
   <div class="exstripes" aria-hidden="true">${stripes}</div>
   <p class="exwho"><span class="exdot" aria-hidden="true"></span>${esc(p[0])}</p>
   <h3 class="exbio">${esc(p[2])}</h3>
   <p class="exarts">${p[1].map(a=>esc(a[0])).join(' · ')}</p>
   <p class="excount">${esc(t('excount',{na:p[1].length,ns:songs.length}))}${sh&&(sh.a||sh.s)?` <span class="exshare">${esc(t('exshare',{na:sh.a,ns:sh.s}))}</span>`:''}</p>
   <button type="button" class="exopen" data-ex="${n}"><span>${esc(t('exopen',{name:p[0]}))}</span> <span aria-hidden="true">↗</span></button></article>`;}).join('');}
box.addEventListener('click',async e=>{const b=e.target.closest('[data-ex]');if(!b)return;b.disabled=true;
 const url=await AG.link(pages[+b.dataset.ex]);location.href=url;location.reload();});
render();
/* the cards rise in once the grid scrolls into view */
if('IntersectionObserver' in window){box.classList.add('wait');new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){box.classList.remove('wait');box.classList.add('seen');o.disconnect();}},{rootMargin:'0px 0px -12% 0px'}).observe(box);}
/* texts follow the language switch */
document.getElementById('toggle')?.addEventListener('click',()=>setTimeout(render,0));
addEventListener('storage',e=>{if(e.key==='afterglow-mine')render();});
window.AGGAL={render};
})();
