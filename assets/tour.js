/* A short tour on the first visit: four bubbles that point at what to try. Shown once, skippable, remembered on this device. */
"use strict";
(()=>{const KEY='afterglow-tour';
try{if(localStorage.getItem(KEY)||navigator.webdriver)return;}catch(e){return;}
const S={en:{next:'Next',done:'Got it',skip:'Skip',steps:['Tap or click an artist to hear the best part of a song. The whole page takes its colour and tempo.','Radio plays the best part of every song, one after another.','Play and pause the music here. On a computer, the round button next to it opens Now playing, a full-screen stage for the song.','Make your own page with your songs and share it with one link. On a phone it is in the menu.']},
 nl:{next:'Volgende',done:'Begrepen',skip:'Overslaan',steps:['Tik of klik op een artiest om het mooiste stuk van een nummer te horen. De hele pagina neemt de kleur en het tempo over.','Radio speelt het mooiste stuk van elk nummer, het een na het ander.','Hier speel en pauzeer je de muziek. Op een computer opent de ronde knop ernaast Now playing, een schermvullend podium voor het nummer.','Maak je eigen pagina met jouw nummers en deel hem met één link. Op een telefoon staat dit in het menu.']}};
const TARGETS=['.stage .col.on,.stage .col','.radiobtn','#sound','#hdr a[href="#make"],#menubtn'];
const lang=()=>(window.AGAPP&&AGAPP.lang)||'en',t=()=>S[lang()]||S.en;
const vis=el=>{if(!el)return false;const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(el).visibility!=='hidden';};
let k=0,box,ring;
function end(){try{localStorage.setItem(KEY,'1');}catch(e){}box?.remove();ring?.remove();removeEventListener('resize',place);removeEventListener('keydown',key);}
function key(e){if(e.key==='Escape')end();}
function target(i){for(const el of document.querySelectorAll(TARGETS[i]))if(vis(el)&&el.getBoundingClientRect().top<innerHeight)return el;return null;}
function show(i){while(i<TARGETS.length&&!target(i))i++;if(i>=TARGETS.length)return end();k=i;
 const last=!TARGETS.slice(i+1).some((_,n)=>target(i+1+n));
 box.innerHTML=`<p>${t().steps[i]}</p><div><button type="button" class="tskip">${t().skip}</button><button type="button" class="btn tnext">${last?t().done:t().next}</button></div>`;
 box.querySelector('.tnext').onclick=()=>show(k+1);box.querySelector('.tskip').onclick=end;place();box.querySelector('.tnext').focus({preventScroll:true});}
function place(){const el=target(k);if(!el)return;const r=el.getBoundingClientRect(),p=8;
 Object.assign(ring.style,{left:r.left-p+'px',top:r.top-p+'px',width:r.width+p*2+'px',height:r.height+p*2+'px'});
 const bw=box.offsetWidth,bh=box.offsetHeight,below=r.bottom+p+14+bh<innerHeight;
 box.style.left=Math.max(12,Math.min(innerWidth-bw-12,r.left+r.width/2-bw/2))+'px';box.style.top=(below?r.bottom+p+14:Math.max(12,r.top-p-14-bh))+'px';}
function start(){if(document.documentElement.classList.contains('locked')||document.getElementById('np')&&!document.getElementById('np').hidden){return setTimeout(start,1500);}
 ring=document.createElement('div');ring.className='tring';box=document.createElement('div');box.className='tbox';box.setAttribute('role','dialog');box.setAttribute('aria-live','polite');
 document.body.append(ring,box);addEventListener('resize',place);addEventListener('keydown',key);addEventListener('scroll',()=>{if(box.isConnected)end();},{once:true,passive:true});show(0);}
addEventListener('load',()=>setTimeout(start,2600));
document.addEventListener('click',e=>{if(box&&box.isConnected&&!box.contains(e.target))end();},true);
})();
