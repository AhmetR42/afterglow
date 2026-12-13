/* Your own file: play a music file from this device and let the page react to the real sound.
   The file never leaves the browser: it is played and analysed here and nothing is uploaded. The last few files are kept
   in this browser's own storage (IndexedDB) so they can be played again; they can be removed from the list at any time.
   Spotify's songs are never analysed; when this plays, the Spotify player is paused. */
"use strict";
(()=>{
const S={
 en:{btn:'Your own file',pick:'Play a file from this device',note:'Kept on this device only. Nothing is uploaded.',recent:'Played before',choose:'Choose a file…',remove:'Remove',own:'Your own file',device:'From this device',big:'Playing, but too big to keep (over 80 MB).',play:'Play',pause:'Pause',close:'Stop',bad:'That file cannot be played here. Try an MP3, M4A, OGG or WAV.',live:'Reacting to the real sound'},
 nl:{btn:'Je eigen bestand',pick:'Speel een bestand van dit apparaat',note:'Alleen bewaard op dit apparaat. Er wordt niets geüpload.',recent:'Eerder afgespeeld',choose:'Kies een bestand…',remove:'Verwijderen',own:'Je eigen bestand',device:'Van dit apparaat',big:'Speelt, maar te groot om te bewaren (meer dan 80 MB).',play:'Afspelen',pause:'Pauze',close:'Stop',bad:'Dat bestand kan hier niet spelen. Probeer MP3, M4A, OGG of WAV.',live:'Reageert op het echte geluid'}};
const app=()=>window.AGAPP,t=k=>(S[(app()&&app().lang)||'en']||S.en)[k];
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
/* what app.js reads every frame */
const L=window.AGLOCAL={on:false,bt:0,bands:new Float32Array(5),drop:0,name:'',get loaded(){return !!audio;},get playing(){return !!audio&&!audio.paused;},toggle:()=>toggle(),stop:()=>stop(),t:k=>t(k)};
let audio=null,url=null,ctx=null,an=null,src=null,data=null,raf=0,ui=null,input=null;
/* simple onset detection on the low end: a beat is a jump well above the recent average */
let avg=0,slow=0,lastHit=0,pulse=0,beats=0,peak=new Float32Array(5).fill(.02),lastT=0;
const BANDS=[[40,120],[120,260],[1500,4000],[6000,10000],[10000,16000]];
function band(lo,hi){const n=an.frequencyBinCount,hz=ctx.sampleRate/2/n;let s=0,c=0;for(let i=Math.max(1,Math.floor(lo/hz));i<=Math.min(n-1,Math.ceil(hi/hz));i++){s+=data[i];c++;}return c?s/c/255:0;}
function tick(now){raf=requestAnimationFrame(tick);if(!an)return;const dt=Math.min(100,now-(lastT||now));lastT=now;
 if(!audio||audio.paused){L.on=false;L.bt*=.9;return;}
 L.on=true;an.getByteFrequencyData(data);
 for(let k=0;k<5;k++){const v=band(...BANDS[k]);peak[k]=Math.max(v,peak[k]*.9992);const x=Math.min(1,v/Math.max(.05,peak[k]));L.bands[k]+=(x-L.bands[k])*(x>L.bands[k]?.7:Math.min(1,dt/90));}
 const low=band(40,160);avg+=(low-avg)*Math.min(1,dt/180);slow+=(low-slow)*Math.min(1,dt/2500);
 if(low>avg*1.18+.03&&now-lastHit>240){lastHit=now;pulse=Math.min(1,.55+(low-avg)*4);beats++;
  /* a big jump after a quieter stretch is a drop; otherwise every 32 beats is a phrase */
  if((low>slow*1.45&&slow>.05&&beats>8)||beats%32===0){L.drop++;slow=low;}}
 pulse*=Math.exp(-dt/140);L.bt=Math.max(pulse,L.bands[0]*.35);}
/* ---- recent files, kept in IndexedDB on this device only */
const DB='afterglow-own',MAX=5,CAP=80*1024*1024;
function db(){return new Promise((ok,no)=>{if(!window.indexedDB)return no();const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('files',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});}
async function tx(mode,fn){const d=await db();return new Promise((ok,no)=>{const x=d.transaction('files',mode),s=x.objectStore('files'),r=fn(s);x.oncomplete=()=>ok(r&&r.result);x.onerror=()=>no(x.error);});}
async function recents(){try{const all=await tx('readonly',s=>s.getAll());return (all||[]).sort((a,b)=>b.at-a.at);}catch(e){return [];}}
async function keep(file){if(file.size>CAP)return false;try{const id=file.name+'|'+file.size;await tx('readwrite',s=>s.put({id,name:file.name,type:file.type,blob:file,at:Date.now()}));
 const all=await recents();for(const x of all.slice(MAX))await tx('readwrite',s=>s.delete(x.id));return true;}catch(e){return false;}}
async function forget(id){try{await tx('readwrite',s=>s.delete(id));}catch(e){}}
function toggle(){if(!audio)return;if(audio.paused)play();else audio.pause();}
function build(){if(ui)return;ui=document.createElement('div');ui.className='ownp';ui.hidden=true;
 ui.innerHTML=`<span class="owndot" aria-hidden="true"></span><div class="ownt"><b class="ownn"></b><span class="ownl"></span><span class="ownbar"><i></i></span></div><button type="button" class="ownb" data-o="toggle"></button><button type="button" class="dx" data-o="stop" aria-label="">×</button>`;
 document.body.appendChild(ui);
 ui.addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;if(b.dataset.o==='stop')stop();else toggle();});
 ui.querySelector('.ownbar').addEventListener('click',e=>{if(!audio||!audio.duration)return;const r=e.currentTarget.getBoundingClientRect();audio.currentTime=audio.duration*Math.min(1,Math.max(0,(e.clientX-r.left)/r.width));});
 setInterval(()=>{if(!audio||ui.hidden)return;ui.querySelector('.ownbar i').style.width=(audio.duration?audio.currentTime/audio.duration*100:0)+'%';label();},250);}
/* the header's play button shows the file's state while a file is loaded */
function head(on){const b=document.getElementById('sound'),A=app();if(!b||!A)return;const l=b.querySelector('.lbl');if(!l)return;b.setAttribute('aria-pressed',on);l.dataset.i=on?'pause':'play';l.textContent=A.txt(l.dataset.i);b.setAttribute('aria-label',l.textContent);}
function label(){head(!!audio&&!audio.paused);if(!ui)return;ui.querySelector('.ownb').textContent=audio&&!audio.paused?t('pause'):t('play');ui.querySelector('.ownl').textContent=t('live');ui.querySelector('[data-o=stop]').setAttribute('aria-label',t('close'));}
function play(){const A=app();if(A&&A.sp&&A.sp.ctrl&&!A.sp.paused){try{A.sp.ctrl.pause();}catch(e){}}if(ctx&&ctx.state==='suspended')ctx.resume();audio.play().catch(()=>{});}
function open(file,fromList){if(!file)return;stop(true);build();if(!fromList)keep(file).then(ok=>{if(!ok&&file.size>CAP){ui.querySelector('.ownl').textContent=t('big');}});
 url=URL.createObjectURL(file);audio=new Audio();audio.src=url;audio.preload='auto';
 audio.addEventListener('error',()=>{stop();alertMsg(t('bad'));},{once:true});
 audio.addEventListener('play',label);audio.addEventListener('pause',label);audio.addEventListener('ended',label);
 try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();an=ctx.createAnalyser();an.fftSize=2048;an.smoothingTimeConstant=.6;data=new Uint8Array(an.frequencyBinCount);
  src=ctx.createMediaElementSource(audio);src.connect(an);an.connect(ctx.destination);}catch(e){}
 avg=slow=pulse=0;beats=0;peak.fill(.02);
 L.name=file.name.replace(/\.[a-z0-9]{2,4}$/i,'').slice(0,80);ui.querySelector('.ownn').textContent=L.name;ui.hidden=false;void ui.offsetWidth;ui.classList.add('in');label();
 if(!raf)raf=requestAnimationFrame(tick);play();}
function stop(keepUi){if(audio){audio.pause();audio.removeAttribute('src');audio.load();}if(src){try{src.disconnect();}catch(e){}}src=null;an=null;audio=null;
 if(url){URL.revokeObjectURL(url);url=null;}L.on=false;L.bt=0;L.bands.fill(0);L.name='';
 if(ui&&!keepUi){ui.classList.remove('in');setTimeout(()=>{if(!audio)ui.hidden=true;},400);}}
function alertMsg(m){build();ui.hidden=false;ui.classList.add('in');ui.querySelector('.ownn').textContent=m;ui.querySelector('.ownl').textContent='';}
function choose(){if(!input){input=document.createElement('input');input.type='file';input.accept='audio/*';input.hidden=true;document.body.appendChild(input);
  input.addEventListener('change',()=>{open(input.files[0]);input.value='';});}input.click();}
/* the button: with files played before, a small list to pick from; otherwise straight to the file picker */
async function menu(btn){const list=await recents();if(!list.length)return choose();let m=document.getElementById('ownmenu');if(m){m.remove();return;}
 m=document.createElement('div');m.id='ownmenu';m.className='ownmenu';m.setAttribute('role','menu');
 m.innerHTML=`<p>${esc(t('recent'))}</p>${list.map(x=>`<div class="ownrow"><button type="button" role="menuitem" data-pick="${esc(x.id)}">♪ ${esc(x.name.replace(/\.[a-z0-9]{2,4}$/i,''))}</button><button type="button" class="stico" data-del="${esc(x.id)}" aria-label="${esc(t('remove'))}">×</button></div>`).join('')}<button type="button" role="menuitem" class="ownnew" data-new>${esc(t('choose'))}</button>`;
 document.body.appendChild(m);const r=btn.getBoundingClientRect(),h=m.offsetHeight;m.style.left=Math.max(12,Math.min(innerWidth-m.offsetWidth-12,r.right-m.offsetWidth))+'px';m.style.top=(r.top-h-8>8?r.top-h-8:r.bottom+8)+'px';
 const shut=e=>{if(e&&e.type==='keydown'&&e.key!=='Escape')return;m.remove();removeEventListener('pointerdown',out,true);removeEventListener('keydown',shut);},out=e=>{if(!m.contains(e.target)&&!btn.contains(e.target))shut();};
 addEventListener('pointerdown',out,true);addEventListener('keydown',shut);m.querySelector('button').focus();
 m.addEventListener('click',async e=>{const p=e.target.closest('[data-pick]'),d=e.target.closest('[data-del]');
  if(p){const x=list.find(y=>y.id===p.dataset.pick);shut();if(x){const f=new File([x.blob],x.name,{type:x.type});keep(f);open(f,true);}}
  else if(d){await forget(d.dataset.del);d.closest('.ownrow').remove();if(!m.querySelector('.ownrow'))shut();}
  else if(e.target.closest('[data-new]')){shut();choose();}});}
document.querySelectorAll('[data-own]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();menu(b);}));
/* while a file is loaded, the page's play buttons control the file, not Spotify */
['#sound','#npplay'].forEach(sel=>document.querySelector(sel)?.addEventListener('click',e=>{if(!audio)return;e.preventDefault();e.stopImmediatePropagation();toggle();},true));
/* labels follow the language switch */
const fill=()=>{document.querySelectorAll('[data-own] .ownlbl').forEach(x=>x.textContent=t('btn'));document.querySelectorAll('[data-ownnote]').forEach(x=>x.textContent=t('note'));label();};
document.getElementById('toggle')?.addEventListener('click',()=>setTimeout(fill,0));fill();
})();
