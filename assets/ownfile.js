/* Your own file: play a music file from this device and let the page react to the real sound.
   The file never leaves the browser: it is played from memory and analysed here, nothing is uploaded or stored.
   Spotify's songs are never analysed; when this plays, the Spotify player is paused. */
"use strict";
(()=>{
const S={
 en:{btn:'Your own file',pick:'Play a file from this device',note:'Only on this device. Nothing is uploaded.',play:'Play',pause:'Pause',close:'Stop',bad:'That file cannot be played here. Try an MP3, M4A, OGG or WAV.',live:'Reacting to the real sound'},
 nl:{btn:'Je eigen bestand',pick:'Speel een bestand van dit apparaat',note:'Alleen op dit apparaat. Er wordt niets geüpload.',play:'Afspelen',pause:'Pauze',close:'Stop',bad:'Dat bestand kan hier niet spelen. Probeer MP3, M4A, OGG of WAV.',live:'Reageert op het echte geluid'}};
const app=()=>window.AGAPP,t=k=>(S[(app()&&app().lang)||'en']||S.en)[k];
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
/* what app.js reads every frame */
const L=window.AGLOCAL={on:false,bt:0,bands:new Float32Array(5),drop:0,stop:()=>stop()};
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
function build(){if(ui)return;ui=document.createElement('div');ui.className='ownp';ui.hidden=true;
 ui.innerHTML=`<span class="owndot" aria-hidden="true"></span><div class="ownt"><b class="ownn"></b><span class="ownl"></span><span class="ownbar"><i></i></span></div><button type="button" class="ownb" data-o="toggle"></button><button type="button" class="dx" data-o="stop" aria-label="">×</button>`;
 document.body.appendChild(ui);
 ui.addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;if(b.dataset.o==='stop')stop();else if(audio){if(audio.paused)play();else audio.pause();}});
 ui.querySelector('.ownbar').addEventListener('click',e=>{if(!audio||!audio.duration)return;const r=e.currentTarget.getBoundingClientRect();audio.currentTime=audio.duration*Math.min(1,Math.max(0,(e.clientX-r.left)/r.width));});
 setInterval(()=>{if(!audio||ui.hidden)return;ui.querySelector('.ownbar i').style.width=(audio.duration?audio.currentTime/audio.duration*100:0)+'%';label();},250);}
function label(){if(!ui)return;ui.querySelector('.ownb').textContent=audio&&!audio.paused?t('pause'):t('play');ui.querySelector('.ownl').textContent=t('live');ui.querySelector('[data-o=stop]').setAttribute('aria-label',t('close'));}
function play(){const A=app();if(A&&A.sp&&A.sp.ctrl&&!A.sp.paused){try{A.sp.ctrl.pause();}catch(e){}}if(ctx&&ctx.state==='suspended')ctx.resume();audio.play().catch(()=>{});}
function open(file){if(!file)return;stop(true);build();
 url=URL.createObjectURL(file);audio=new Audio();audio.src=url;audio.preload='auto';
 audio.addEventListener('error',()=>{stop();alertMsg(t('bad'));},{once:true});
 audio.addEventListener('play',label);audio.addEventListener('pause',label);audio.addEventListener('ended',label);
 try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();an=ctx.createAnalyser();an.fftSize=2048;an.smoothingTimeConstant=.6;data=new Uint8Array(an.frequencyBinCount);
  src=ctx.createMediaElementSource(audio);src.connect(an);an.connect(ctx.destination);}catch(e){}
 avg=slow=pulse=0;beats=0;peak.fill(.02);
 ui.querySelector('.ownn').textContent=file.name.replace(/\.[a-z0-9]{2,4}$/i,'').slice(0,80);ui.hidden=false;void ui.offsetWidth;ui.classList.add('in');label();
 if(!raf)raf=requestAnimationFrame(tick);play();}
function stop(keepUi){if(audio){audio.pause();audio.removeAttribute('src');audio.load();}if(src){try{src.disconnect();}catch(e){}}src=null;an=null;audio=null;
 if(url){URL.revokeObjectURL(url);url=null;}L.on=false;L.bt=0;L.bands.fill(0);
 if(ui&&!keepUi){ui.classList.remove('in');setTimeout(()=>{if(!audio)ui.hidden=true;},400);}}
function alertMsg(m){build();ui.hidden=false;ui.classList.add('in');ui.querySelector('.ownn').textContent=m;ui.querySelector('.ownl').textContent='';}
function choose(){if(!input){input=document.createElement('input');input.type='file';input.accept='audio/*';input.hidden=true;document.body.appendChild(input);
  input.addEventListener('change',()=>{open(input.files[0]);input.value='';});}input.click();}
document.querySelectorAll('[data-own]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();choose();}));
/* labels follow the language switch */
const fill=()=>{document.querySelectorAll('[data-own] .ownlbl').forEach(x=>x.textContent=t('btn'));document.querySelectorAll('[data-ownnote]').forEach(x=>x.textContent=t('note'));label();};
document.getElementById('toggle')?.addEventListener('click',()=>setTimeout(fill,0));fill();
})();
