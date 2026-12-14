/* Your listening: favourites and a small summary of what you played on this page. Kept in this browser only. */
"use strict";
(()=>{const A=window.AGAPP;if(!A)return;const KEY='afterglow-listening';
const S={en:{title:'Your listening',fav:'Add to favourites',unfav:'Remove from favourites',favs:'Favourites',none:'No favourites yet. Tap ♡ in Now playing to keep a song here.',top:'Most played',mins:'minutes listened',songs:'songs heard',artist:'top artist',empty:'Play a few songs and your summary shows up here.',play:'Play',reset:'Clear my listening',close:'Close',note:'Only on this device.'},
 nl:{title:'Jouw luistergedrag',fav:'Aan favorieten toevoegen',unfav:'Uit favorieten halen',favs:'Favorieten',none:'Nog geen favorieten. Tik op ♡ in Now playing om een nummer hier te bewaren.',top:'Meest gespeeld',mins:'minuten geluisterd',songs:'nummers gehoord',artist:'topartiest',empty:'Speel een paar nummers en je overzicht verschijnt hier.',play:'Afspelen',reset:'Wis mijn luistergegevens',close:'Sluiten',note:'Alleen op dit apparaat.'}};
const t=k=>(S[A.lang]||S.en)[k],esc=A.esc;
let D={s:{},f:[]};try{D=Object.assign(D,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D));}catch(e){}};
const all=()=>A.A.flatMap(a=>a.songs.map(s=>({s,a})));const find=id=>all().find(o=>o.s.id===id);
/* count seconds while a Spotify song really plays */
let last=null,n=0;setInterval(()=>{const s=A.sp.cur;if(!s||A.sp.paused||A.sp.preview===undefined)return;const r=D.s[s.id]||(D.s[s.id]={t:0,p:0});
 if(last!==s){last=s;r.p++;}r.t++;if(++n%5===0)save();},1000);
/* heart in Now playing */
const ctl=document.querySelector('.npctl');let heart=null;
if(ctl){heart=document.createElement('button');heart.type='button';heart.className='npc npfav';heart.innerHTML='<span aria-hidden="true">♡</span>';ctl.insertBefore(heart,document.getElementById('npnext').nextSibling);
 heart.addEventListener('click',()=>{const s=A.sp.cur;if(!s)return;const i=D.f.indexOf(s.id);if(i<0)D.f.unshift(s.id);else D.f.splice(i,1);save();sync();heart.classList.remove('pop');void heart.offsetWidth;heart.classList.add('pop');});}
function sync(){if(!heart)return;const s=A.sp.cur,on=!!s&&D.f.includes(s.id);heart.disabled=!s||!!(window.AGLOCAL&&AGLOCAL.loaded);heart.setAttribute('aria-pressed',on);heart.setAttribute('aria-label',on?t('unfav'):t('fav'));heart.querySelector('span').textContent=on?'♥':'♡';heart.classList.toggle('on',on);}
setInterval(sync,500);sync();
/* the summary panel */
function open(){let box=document.getElementById('listenbox');if(box)box.remove();
 const rows=Object.entries(D.s).map(([id,r])=>({o:find(id),r})).filter(x=>x.o).sort((a,b)=>b.r.t-a.r.t);
 const secs=rows.reduce((n,x)=>n+x.r.t,0),byArt={};rows.forEach(x=>byArt[x.o.a.name]=(byArt[x.o.a.name]||0)+x.r.t);
 const topA=Object.entries(byArt).sort((a,b)=>b[1]-a[1])[0],favs=D.f.map(find).filter(Boolean);
 const item=o=>`<li><i style="background:${esc(o.s.c[1])}"></i><span>${esc(o.s.t)} <small>${esc(o.a.name)}</small></span><button type="button" class="stico" data-play="${esc(o.s.id)}" aria-label="${esc(t('play'))}">▶</button></li>`;
 box=document.createElement('div');box.id='listenbox';box.className='keyhelp';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',t('title'));
 box.innerHTML=`<div class="keybox listenbox"><div class="stpickhead"><b>${esc(t('title'))}</b><button type="button" class="stico" data-x aria-label="${esc(t('close'))}">×</button></div>
 ${rows.length?`<div class="lstats"><div><b>${Math.round(secs/60)}</b><span>${esc(t('mins'))}</span></div><div><b>${rows.length}</b><span>${esc(t('songs'))}</span></div><div><b>${esc(topA?topA[0]:'–')}</b><span>${esc(t('artist'))}</span></div></div>
 <h3 class="lh">${esc(t('top'))}</h3><ol class="matchsongs">${rows.slice(0,5).map(x=>item(x.o)).join('')}</ol>`:`<p>${esc(t('empty'))}</p>`}
 <h3 class="lh">${esc(t('favs'))}</h3>${favs.length?`<ul class="matchsongs">${favs.map(item).join('')}</ul>`:`<p class="lnote">${esc(t('none'))}</p>`}
 <p class="lnote">${esc(t('note'))} ${rows.length||favs.length?`<button type="button" class="tskip" data-reset>${esc(t('reset'))}</button>`:''}</p></div>`;
 document.body.appendChild(box);const shut=()=>{box.remove();removeEventListener('keydown',k);},k=e=>{if(e.key==='Escape')shut();};addEventListener('keydown',k);
 box.addEventListener('click',e=>{if(e.target===box||e.target.closest('[data-x]'))return shut();const p=e.target.closest('[data-play]');if(p){const o=find(p.dataset.play);if(o){A.playSong(o.s);shut();}}
  if(e.target.closest('[data-reset]')){D={s:{},f:[]};save();sync();open();}});box.querySelector('[data-x]').focus();}
document.getElementById('listenbtn')?.addEventListener('click',open);
/* the browser tab follows the music: the song's name in the title and a small record in its colour as the icon */
const T0=document.title,ico=document.querySelector('link[rel=icon]'),I0=ico&&ico.href;let tabKey='';
setInterval(()=>{const s=A.sp.cur,on=!!s&&!A.sp.paused,k=on?s.id:'';if(k===tabKey)return;tabKey=k;
 if(!on){document.title=T0;if(ico)ico.href=I0;return;}
 document.title='▶ '+s.t+' · Afterglow';if(!ico)return;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
 x.fillStyle='#0e0e0e';x.beginPath();x.arc(32,32,31,0,Math.PI*2);x.fill();x.strokeStyle='rgba(245,245,247,.25)';x.lineWidth=1.5;[24,19].forEach(r=>{x.beginPath();x.arc(32,32,r,0,Math.PI*2);x.stroke();});
 x.fillStyle=s.c[1];x.beginPath();x.arc(32,32,12,0,Math.PI*2);x.fill();x.fillStyle='#0e0e0e';x.beginPath();x.arc(32,32,2.5,0,Math.PI*2);x.fill();ico.href=c.toDataURL('image/png');},700);
window.AGSTATS={open,get data(){return D;}};})();
