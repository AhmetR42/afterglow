/* Your own file: play a music file from this device and let the page react to the real sound.
   The file never leaves the browser: it is played and analysed here and nothing is uploaded. The last few files are kept
   in this browser's own storage (IndexedDB) so they can be played again; they can be removed from the list at any time.
   Spotify's songs are never analysed; when this plays, the Spotify player is paused. */
"use strict";
(()=>{
const S={
 en:{btn:'Your own file',pick:'Play a file from this device',note:'Kept on this device only. Nothing is uploaded.',recent:'Played before',choose:'Choose a file…',remove:'Remove',own:'Your own file',device:'From this device',big:'Playing, but too big to keep (over 80 MB).',play:'Play',pause:'Pause',close:'Stop',bad:'That file cannot be played here. Try an MP3, M4A, OGG or WAV.',live:'Reacting to the real sound',listen:'Finding the beat…',all:'Play all, one after another',drop:'Drop to play. Nothing is uploaded.',sync:'On the beat · {b} BPM'},
 nl:{btn:'Je eigen bestand',pick:'Speel een bestand van dit apparaat',note:'Alleen bewaard op dit apparaat. Er wordt niets geüpload.',recent:'Eerder afgespeeld',choose:'Kies een bestand…',remove:'Verwijderen',own:'Je eigen bestand',device:'Van dit apparaat',big:'Speelt, maar te groot om te bewaren (meer dan 80 MB).',play:'Afspelen',pause:'Pauze',close:'Stop',bad:'Dat bestand kan hier niet spelen. Probeer MP3, M4A, OGG of WAV.',live:'Reageert op het echte geluid',listen:'Zoekt de maat…',all:'Alles afspelen, na elkaar',drop:'Laat los om af te spelen. Er wordt niets geüpload.',sync:'Op de maat · {b} BPM'}};
const app=()=>window.AGAPP,t=k=>(S[(app()&&app().lang)||'en']||S.en)[k];
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
/* what app.js reads every frame */
const L=window.AGLOCAL={on:false,bt:0,bands:new Float32Array(5),spec:new Float32Array(40),beat:0,phase:0,time:0,bpm:0,drop:0,name:'',get grid(){return grid?{times:[...grid.times],drops:[...grid.drops],bpm:grid.bpm}:null;},get loaded(){return !!audio;},get playing(){return !!audio&&!audio.paused;},toggle:()=>toggle(),stop:()=>stop(),next:()=>step(1),prev:()=>step(-1),get queue(){return queue.map(x=>x.name);},t:k=>t(k)};
let audio=null,url=null,ctx=null,an=null,src=null,data=null,raf=0,ui=null,input=null,job=0,busy=false;
/* ---- live sound, shown in time with what you hear.
   The analyser sees the sound a moment before the speakers play it (more on Bluetooth), so every reading waits in a
   short queue for that delay before the page uses it. */
let lastT=0,peak=new Float32Array(5).fill(.02),speak=new Float32Array(40).fill(.02),bmean=new Float32Array(5),smean=new Float32Array(40),q=[],lat=0,mt=0,mtAt=0;
const BANDS=[[40,120],[120,260],[1500,4000],[6000,10000],[10000,16000]],SN=40;
function band(lo,hi){const n=an.frequencyBinCount,hz=ctx.sampleRate/2/n;let s=0,c=0;for(let i=Math.max(1,Math.floor(lo/hz));i<=Math.min(n-1,Math.ceil(hi/hz));i++){s+=data[i];c++;}return c?s/c/255:0;}
function latency(){if(!ctx)return 0;const l=(ctx.outputLatency||0)+(ctx.baseLatency||0);return Math.min(.45,Math.max(0,isFinite(l)?l:0));}
/* ---- the beat grid: the whole file is listened to once, quietly, before or while it plays.
   Three filtered copies (lows, mids, highs) give an onset curve, the tempo comes from how that curve repeats,
   and the beats are the steady grid that best lands on the onsets. Everything stays on this device. */
let grid=null,bi=0,di=0,fallback={avg:0,dev:0,prev:0,last:0},pulse=0,beats=0;
const SR=11025;
async function analyse(file,my){
 if(!window.OfflineAudioContext||file.size>CAP)return null;
 const raw=await file.arrayBuffer();if(my!==job)return null;
 const ab=await new OfflineAudioContext(1,SR,SR).decodeAudioData(raw);if(my!==job||ab.duration>900||ab.duration<4)return null;
 const n=ab.length,oc=new OfflineAudioContext(3,n,SR),s=oc.createBufferSource(),mg=oc.createChannelMerger(3);s.buffer=ab;
 [['lowpass',150,.7],['bandpass',900,.6],['highpass',3000,.7]].forEach(([ty,f,Q],k)=>{const b=oc.createBiquadFilter();b.type=ty;b.frequency.value=f;b.Q.value=Q;s.connect(b);b.connect(mg,0,k);});
 mg.connect(oc.destination);s.start();const out=await oc.startRendering();if(my!==job)return null;
 const ch=[0,1,2].map(k=>out.getChannelData(k).slice());
 return await new Promise(ok=>{let wk;try{wk=new Worker('assets/beatgrid.js?v='+((window.AG&&AG.VERSION)||''));}catch(e){return ok(null);}
  const done=r=>{wk.terminate();ok(my===job?r:null);};wk.onmessage=e=>done(e.data);wk.onerror=()=>done(null);
  wk.postMessage({ch,n},ch.map(c=>c.buffer));});}
/* the time you hear right now: the file's clock, kept smooth between its coarse updates, minus the output delay */
function heard(now,dt){const c=audio.currentTime;if(Math.abs(c-mt)>.25||audio.paused)mt=c;else mt+=(dt/1000)*(audio.playbackRate||1)+(c-mt)*.08;return mt-lat;}
function find(a,t){let l=0,h=a.length;while(l<h){const m=(l+h)>>1;if(a[m]<=t)l=m+1;else h=m;}return l;}
function tick(now){raf=requestAnimationFrame(tick);if(!an)return;const dt=Math.min(100,now-(lastT||now));lastT=now;
 if(!audio||audio.paused){L.on=false;L.bt*=.9;q.length=0;return;}
 L.on=true;an.getByteFrequencyData(data);lat=lat+(latency()-lat)*.05;
 /* read the sound now, use it once the speakers have caught up */
 const sb=new Float32Array(5),ss=new Float32Array(SN);
 /* each band against its own recent level, so a hit stands out and a steady tone stays low instead of filling the meter */
 const km=Math.min(1,dt/1500);
 for(let k=0;k<5;k++){const v=band(...BANDS[k]);peak[k]=Math.max(v,peak[k]*.9985);bmean[k]+=(v-bmean[k])*km;const f=.45*bmean[k];sb[k]=Math.max(0,Math.min(1,(v-f)/Math.max(.05,peak[k]-f)));}
 for(let j=0;j<SN;j++){const f0=40*Math.pow(16000/40,j/SN),f1=40*Math.pow(16000/40,(j+1)/SN),v=band(f0,f1);speak[j]=Math.max(v,speak[j]*.998);smean[j]+=(v-smean[j])*km;
  const f=.7*smean[j],top=Math.max(speak[j],peak[0]*.8);ss[j]=Math.max(0,Math.min(1,(v-f)/Math.max(.08,top-f)));}
 q.push({at:now,b:sb,s:ss});let cur=null;while(q.length&&q[0].at<=now-lat*1000)cur=q.shift();if(!cur)cur=q.length>12?q.shift():null;
 if(cur){for(let k=0;k<5;k++){const x=cur.b[k];L.bands[k]+=(x-L.bands[k])*(x>L.bands[k]?.75:Math.min(1,dt/90));}
  for(let j=0;j<SN;j++)L.spec[j]=cur.s[j];}
 const t=heard(now,dt);L.time=t;
 if(grid){/* on the grid: each beat lands when you hear it */
  const i=find(grid.times,t);if(Math.abs(i-bi)>1){bi=i;di=find(grid.drops,t);}
  else{if(i>bi){beats+=i-bi;L.beat++;}bi=i;}
  const k=i-1;if(k>=0){const d=t-grid.times[k];pulse=d<.6?grid.amp[k]*Math.exp(-d/.14):0;const nx=grid.times[i]||grid.times[k]+60/grid.bpm;L.phase=Math.min(1,d/Math.max(.2,nx-grid.times[k]));}else pulse=0;
  while(di<grid.drops.length&&grid.drops[di]<=t){if(t-grid.drops[di]<.5)L.drop++;di++;}
  L.bt=Math.max(pulse,L.bands[0]*.25);}
 else{/* still listening to the file: a live onset check on the lows, against their recent average and spread */
  const low=(L.bands[0]*1.4+L.bands[1])/2.4,fl=Math.max(0,low-fallback.prev);fallback.prev=low;const fa=fallback;
  fa.avg+=(fl-fa.avg)*Math.min(1,dt/500);fa.dev+=(Math.abs(fl-fa.avg)-fa.dev)*Math.min(1,dt/500);
  if(fl>fa.avg+2.2*fa.dev+.02&&now-fa.last>260){fa.last=now;pulse=Math.min(1,.55+fl*2);beats++;L.beat++;if(beats%32===0)L.drop++;}
  pulse*=Math.exp(-dt/140);L.bt=Math.max(pulse,L.bands[0]*.3);}}
/* ---- recent files, kept in IndexedDB on this device only */
const DB='afterglow-own',MAX=5,CAP=80*1024*1024;
function db(){return new Promise((ok,no)=>{if(!window.indexedDB)return no();const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('files',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});}
async function tx(mode,fn){const d=await db();return new Promise((ok,no)=>{const x=d.transaction('files',mode),s=x.objectStore('files'),r=fn(s);x.oncomplete=()=>ok(r&&r.result);x.onerror=()=>no(x.error);});}
async function recents(){try{const all=await tx('readonly',s=>s.getAll());return (all||[]).sort((a,b)=>b.at-a.at);}catch(e){return [];}}
async function keep(file){if(file.size>CAP)return false;try{const id=file.name+'|'+file.size;await tx('readwrite',s=>s.put({id,name:file.name,type:file.type,blob:file,at:Date.now()}));
 const all=await recents();for(const x of all.slice(MAX))await tx('readwrite',s=>s.delete(x.id));return true;}catch(e){return false;}}
async function forget(id){try{await tx('readwrite',s=>s.delete(id));}catch(e){}}
/* ---- your files one after another: the saved list, in its order, wrapping round at the end */
let queue=[],curId=null;
function playRec(x){open(new File([x.blob],x.name,{type:x.type}),true,x.id);}
async function step(d){if(!queue.length)queue=await recents();if(!queue.length)return;let i=queue.findIndex(x=>x.id===curId);i=i<0?0:(i+d+queue.length)%queue.length;playRec(queue[i]);}
async function auto(){if(!audio)return;if(!queue.length)queue=await recents();if(queue.length>1)setTimeout(()=>{if(audio&&audio.ended)step(1);},700);}
/* ---- the phone's lock screen and media keys control the file while it plays */
function session(){const M=navigator.mediaSession;if(!M)return;const acts={play:()=>play(),pause:()=>audio&&audio.pause(),previoustrack:()=>step(-1),nexttrack:()=>step(1),
  seekto:e=>{if(audio&&isFinite(e.seekTime))audio.currentTime=e.seekTime;},seekbackward:e=>{if(audio)audio.currentTime=Math.max(0,audio.currentTime-(e.seekOffset||10));},seekforward:e=>{if(audio)audio.currentTime=Math.min(audio.duration||0,audio.currentTime+(e.seekOffset||10));}};
 for(const a in acts){try{M.setActionHandler(a,audio?acts[a]:null);}catch(e){}}
 if(!audio){try{M.metadata=null;M.playbackState='none';}catch(e){}return;}
 try{M.metadata=new MediaMetadata({title:L.name,artist:t('own'),album:'Afterglow',artwork:[{src:'assets/icons/icon-192.png',sizes:'192x192',type:'image/png'},{src:'assets/icons/icon-512.png',sizes:'512x512',type:'image/png'}]});}catch(e){}}
function pos(){const M=navigator.mediaSession;if(!M||!M.setPositionState||!audio||!isFinite(audio.duration)||!audio.duration)return;try{M.setPositionState({duration:audio.duration,playbackRate:audio.playbackRate||1,position:Math.min(audio.duration,audio.currentTime)});}catch(e){}}
function toggle(){if(!audio)return;if(audio.paused)play();else audio.pause();}
function build(){if(ui)return;ui=document.createElement('div');ui.className='ownp';ui.hidden=true;
 ui.innerHTML=`<span class="owndot" aria-hidden="true"></span><div class="ownt"><b class="ownn"></b><span class="ownl"></span><span class="ownbar"><i></i></span></div><button type="button" class="ownb" data-o="toggle"></button><button type="button" class="dx" data-o="stop" aria-label="">×</button>`;
 document.body.appendChild(ui);
 ui.addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;if(b.dataset.o==='stop')stop();else toggle();});
 ui.querySelector('.ownbar').addEventListener('click',e=>{if(!audio||!audio.duration)return;const r=e.currentTarget.getBoundingClientRect();audio.currentTime=audio.duration*Math.min(1,Math.max(0,(e.clientX-r.left)/r.width));});
 setInterval(()=>{if(!audio||ui.hidden)return;ui.querySelector('.ownbar i').style.width=(audio.duration?audio.currentTime/audio.duration*100:0)+'%';label();},250);}
/* the header's play button shows the file's state while a file is loaded */
function head(on){const b=document.getElementById('sound'),A=app();if(!b||!A)return;const l=b.querySelector('.lbl');if(!l)return;b.setAttribute('aria-pressed',on);l.dataset.i=on?'pause':'play';l.textContent=A.txt(l.dataset.i);b.setAttribute('aria-label',l.textContent);}
function label(){head(!!audio&&!audio.paused);if(navigator.mediaSession&&audio)navigator.mediaSession.playbackState=audio.paused?'paused':'playing';if(!ui)return;ui.querySelector('.ownb').textContent=audio&&!audio.paused?t('pause'):t('play');const ol=ui.querySelector('.ownl');if(!ol.dataset.big)ol.textContent=grid?t('sync').replace('{b}',grid.bpm):busy?t('listen'):t('live');ui.querySelector('[data-o=stop]').setAttribute('aria-label',t('close'));}
function play(){session();const A=app();if(A&&A.sp&&A.sp.ctrl&&!A.sp.paused){try{A.sp.ctrl.pause();}catch(e){}}if(ctx&&ctx.state==='suspended')ctx.resume();audio.play().catch(()=>{});}
function open(file,fromList,id){if(!file)return;stop(true);build();curId=id||file.name+'|'+file.size;if(!fromList&&!id)queue=[];if(!fromList)keep(file).then(ok=>{if(!ok&&file.size>CAP){const ol=ui.querySelector('.ownl');ol.dataset.big='1';ol.textContent=t('big');}});
 url=URL.createObjectURL(file);audio=new Audio();audio.src=url;audio.preload='auto';
 audio.addEventListener('error',()=>{stop();alertMsg(t('bad'));},{once:true});
 audio.addEventListener('play',label);audio.addEventListener('pause',label);audio.addEventListener('ended',()=>{label();auto();});audio.addEventListener('timeupdate',pos);
 try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();an=ctx.createAnalyser();an.fftSize=2048;an.smoothingTimeConstant=.35;data=new Uint8Array(an.frequencyBinCount);
  src=ctx.createMediaElementSource(audio);src.connect(an);an.connect(ctx.destination);}catch(e){}
 pulse=0;beats=0;peak.fill(.02);speak.fill(.02);bmean.fill(0);smean.fill(0);q.length=0;mt=0;lat=latency();grid=null;bi=di=0;L.bpm=0;fallback={avg:0,dev:0,prev:0,last:0};
 const my=++job;busy=true;ui.querySelector('.ownl').dataset.big='';analyse(file,my).then(g=>{if(my!==job)return;busy=false;if(g){grid=g;bi=find(g.times,L.time);di=find(g.drops,L.time);L.bpm=g.bpm;}label();}).catch(()=>{if(my===job){busy=false;label();}});
 L.name=file.name.replace(/\.[a-z0-9]{2,4}$/i,'').slice(0,80);ui.querySelector('.ownn').textContent=L.name;ui.hidden=false;void ui.offsetWidth;ui.classList.add('in');label();
 if(!raf)raf=requestAnimationFrame(tick);session();play();}
function stop(keepUi){if(audio){audio.pause();audio.removeAttribute('src');audio.load();}if(src){try{src.disconnect();}catch(e){}}src=null;an=null;audio=null;
 if(url){URL.revokeObjectURL(url);url=null;}L.on=false;L.bt=0;L.bands.fill(0);L.spec.fill(0);L.name='';L.bpm=0;job++;grid=null;busy=false;
 session();if(ui&&!keepUi){queue=[];ui.classList.remove('in');setTimeout(()=>{if(!audio)ui.hidden=true;},400);}}
function alertMsg(m){build();ui.hidden=false;ui.classList.add('in');ui.querySelector('.ownn').textContent=m;ui.querySelector('.ownl').textContent='';}
function choose(){if(!input){input=document.createElement('input');input.type='file';input.accept='audio/*';input.hidden=true;document.body.appendChild(input);
  input.addEventListener('change',()=>{open(input.files[0]);input.value='';});}input.click();}
/* the button: with files played before, a small list to pick from; otherwise straight to the file picker */
async function menu(btn){const list=await recents();if(!list.length)return choose();let m=document.getElementById('ownmenu');if(m){m.remove();return;}
 m=document.createElement('div');m.id='ownmenu';m.className='ownmenu';m.setAttribute('role','menu');
 m.innerHTML=`<p>${esc(t('recent'))}</p>${list.length>1?`<button type="button" role="menuitem" class="ownnew ownall" data-all>▶ ${esc(t('all'))}</button>`:''}${list.map(x=>`<div class="ownrow"><button type="button" role="menuitem" data-pick="${esc(x.id)}">♪ ${esc(x.name.replace(/\.[a-z0-9]{2,4}$/i,''))}</button><button type="button" class="stico" data-del="${esc(x.id)}" aria-label="${esc(t('remove'))}">×</button></div>`).join('')}<button type="button" role="menuitem" class="ownnew" data-new>${esc(t('choose'))}</button>`;
 document.body.appendChild(m);const r=btn.getBoundingClientRect(),h=m.offsetHeight;m.style.left=Math.max(12,Math.min(innerWidth-m.offsetWidth-12,r.right-m.offsetWidth))+'px';m.style.top=(r.top-h-8>8?r.top-h-8:r.bottom+8)+'px';
 const shut=e=>{if(e&&e.type==='keydown'&&e.key!=='Escape')return;m.remove();removeEventListener('pointerdown',out,true);removeEventListener('keydown',shut);},out=e=>{if(!m.contains(e.target)&&!btn.contains(e.target))shut();};
 addEventListener('pointerdown',out,true);addEventListener('keydown',shut);m.querySelector('button').focus();
 m.addEventListener('click',async e=>{const p=e.target.closest('[data-pick]'),d=e.target.closest('[data-del]');
  if(p){const x=list.find(y=>y.id===p.dataset.pick);shut();if(x){queue=list;playRec(x);}}
  else if(e.target.closest('[data-all]')){shut();queue=list;playRec(list[0]);}
  else if(d){await forget(d.dataset.del);queue=queue.filter(x=>x.id!==d.dataset.del);d.closest('.ownrow').remove();if(!m.querySelector('.ownrow'))shut();}
  else if(e.target.closest('[data-new]')){shut();choose();}});}
document.querySelectorAll('[data-own]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();menu(b);}));
/* while a file is loaded, the page's play buttons control the file, not Spotify */
['#sound','#npplay'].forEach(sel=>document.querySelector(sel)?.addEventListener('click',e=>{if(!audio)return;e.preventDefault();e.stopImmediatePropagation();toggle();},true));
/* Now playing's previous and next move through your files while one is loaded */
[['#npprev',-1],['#npnext',1]].forEach(([sel,d])=>document.querySelector(sel)?.addEventListener('click',e=>{if(!audio)return;e.preventDefault();e.stopImmediatePropagation();step(d);},true));
/* drop music files anywhere on the page to play them; they are kept like picked files */
const isAudio=f=>/^audio\//.test(f.type)||/\.(mp3|m4a|aac|ogg|oga|opus|wav|flac|webm)$/i.test(f.name);
let shade=null,dragN=0;
function cover(on){if(on&&!shade){shade=document.createElement('div');shade.className='owndrop';shade.setAttribute('aria-hidden','true');document.body.appendChild(shade);}if(shade){shade.textContent=t('drop');shade.classList.toggle('in',on);}}
const hasFiles=e=>e.dataTransfer&&[...(e.dataTransfer.types||[])].includes('Files');
addEventListener('dragenter',e=>{if(!hasFiles(e))return;dragN++;cover(true);});
addEventListener('dragover',e=>{if(!hasFiles(e))return;e.preventDefault();e.dataTransfer.dropEffect='copy';});
addEventListener('dragleave',e=>{if(!hasFiles(e))return;if(--dragN<=0){dragN=0;cover(false);}});
addEventListener('drop',async e=>{if(!hasFiles(e))return;e.preventDefault();dragN=0;cover(false);const fs=[...e.dataTransfer.files].filter(isAudio);
 if(!fs.length){alertMsg(t('bad'));return;}for(const f of fs.slice(1).reverse())await keep(f);await keep(fs[0]);
 const list=await recents();queue=list;const first=list.find(x=>x.id===fs[0].name+'|'+fs[0].size);if(first)playRec(first);else open(fs[0],true);});
/* labels follow the language switch */
const fill=()=>{document.querySelectorAll('[data-own] .ownlbl').forEach(x=>x.textContent=t('btn'));document.querySelectorAll('[data-ownnote]').forEach(x=>x.textContent=t('note'));label();};
document.getElementById('toggle')?.addEventListener('click',()=>setTimeout(fill,0));fill();
})();
