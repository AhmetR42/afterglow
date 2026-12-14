"use strict";
(async()=>{
if('scrollRestoration' in history)history.scrollRestoration='manual';scrollTo(0,0);
const lock=on=>document.documentElement.classList.toggle('locked',on);lock(true);setTimeout(()=>lock(false),9000);/* safety net */
/* whose page is this: a portfolio shared in the link (#p=...), or the original one */
const SHARED=await AG.fromHash(location.hash);
const A=SHARED?AG.expand(SHARED):window.AFTERGLOW_SONGS;
const OWNER=SHARED?(SHARED[0]||''):'Ahmet',NSONGS=A.reduce((n,a)=>n+a.songs.length,0);
if(SHARED)document.title=(OWNER||'Afterglow')+' · Afterglow';
const bpmT=s=>s.bpm?s.bpm+' BPM':'';const withBpm=(t,s)=>s.bpm?t+' · '+s.bpm+' BPM':t;
const T={
 en:{whoX:'The artists {o} keeps coming back to, on repeat. Hover over a column to feel it, tap or click to hear the best part.',footX:'The songs {o} keeps playing. Made with Afterglow.',someone:'someone',artist1:'artist',artistN:'artists',song1:'song',songN:'songs',nav6:'Make your own',nav7:'Examples',listen:'Your listening',moment:'Share this moment',matchb:'Compare with a friend',keys:'Shortcuts',calm:'Calm look',install:'Install app',insthelp:'On iPhone: tap Share, then "Add to Home Screen". In other browsers, use the menu and choose "Install" or "Add to Home screen".',story:'Story image of this page',news:"What's new",exk:'Examples',exh:"Other people's Afterglow",exp:'Made-up pages, made in the studio, to show how different a page can look. Open one, listen, then make your own.',excount:'{na} artists · {ns} songs',exopen:"Open {name}'s page",exshare:'You share {na} artists and {ns} songs',menu:'Menu',menux:'Close menu',mbt:'A portfolio by {o}, made with Afterglow. The songs and words on it are theirs.',mborig:'See the original',mbmake:'Make your own',mkk:'Your turn',mkh:'Make your own Afterglow',mkp:"Add the artists and songs you can't stop playing, give each one a colour and a typeface, and share your page with one link. No account, and nothing is stored on a server.",mkb:'Open the studio',beta:'Beta',betanote:'The studio is still being built. Things may change.',match:'{p}% taste match with {o}',matchboth:'You both play',matchsongs:'Same songs',matchnone:'No artists in common yet. A good reason to swap songs.',matchyou:'Compared with the page you made in the studio.',version:'Version',privlink:'Privacy',nav5:'Now playing',tap:'Tap the beat',tapset:'Tap along to the beat a few times and the meters lock to it.',nowk:'Now playing',meterx:'Meter style: {m}. Press to change',zen:'Full screen',zenx:'Exit full screen',m_rays:'Rays',m_bars:'Bars',m_wave:'Wave',m_rings:'Rings',nowclose:'Close Now playing',prev:'Previous song',next:'Next song',privacy:'No tracking. Spotify loads only when you press play. Not affiliated with Spotify or the artists.',dnote:'Plays through Spotify’s player, which may set its own cookies.',loading:'Loading…',nav1:'Artists',nav2:'Songs',nav3:'Tempo',nav4:'Credits',play:'Play',pause:'Pause',who:'The artists I keep coming back to, on repeat. Hover over a column to feel it, tap or click to hear the best part.',cta:'Start listening',onrot:'{artists} on rotation',what:'Artists',lab:'{artists} · {s} {songs}',subp:'{A} {artists}, {s} {songs}. Every song starts at its best part and gives the whole site its colour, typeface and tempo. Open Now playing to see the beat up close.',wallk:'On repeat',wallh:'Songs that stay',wallh2:'after the song.',tempoh:'Tempo map',tempop:"Every song placed by its speed. The song that is playing moves with its beat. Click a dot to play it.",now:'Selected',notesm:'Streams via Spotify',fine:"Music plays through Spotify's official player, so no audio files are hosted on this site. Without a Spotify login, each song plays a 30-second preview. Song titles, artwork and audio belong to their artists and labels.",foot:'The songs I keep playing, by Ahmet.',replay:'Replay intro',listen:'Listen on Spotify',best:'Best part',mood:'Mood',fallback:"The player could not load here. Open the song on Spotify",login:"Hearing 30-second previews? Sign in at spotify.com in this browser for full songs.",loginsafe:"You sign in on Spotify's own site. Afterglow never sees your account."},
 nl:{whoX:'De artiesten waar {o} steeds naar terugkeert, op repeat. Beweeg over een kolom om het te voelen, tik of klik om het mooiste stuk te horen.',footX:'De nummers die {o} steeds opnieuw draait. Gemaakt met Afterglow.',someone:'iemand',artist1:'artiest',artistN:'artiesten',song1:'nummer',songN:'nummers',nav6:'Maak je eigen',nav7:'Voorbeelden',listen:'Jouw luistergedrag',moment:'Deel dit moment',matchb:'Vergelijk met een vriend',keys:'Sneltoetsen',calm:'Rustige weergave',install:'App installeren',insthelp:'Op iPhone: tik op Delen en dan "Zet op beginscherm". In andere browsers kies je in het menu "Installeren" of "Toevoegen aan startscherm".',story:'Story-afbeelding van deze pagina',news:'Wat is er nieuw',exk:'Voorbeelden',exh:'Afterglow van anderen',exp:'Verzonnen pagina\'s, gemaakt in de studio, om te laten zien hoe verschillend een pagina kan zijn. Open er een, luister, en maak dan je eigen.',excount:'{na} artiesten · {ns} nummers',exopen:'Open de pagina van {name}',exshare:'Jullie delen {na} artiesten en {ns} nummers',menu:'Menu',menux:'Menu sluiten',mbt:'Een portfolio van {o}, gemaakt met Afterglow. De nummers en woorden zijn van hen.',mborig:'Bekijk het origineel',mbmake:'Maak je eigen',mkk:'Jouw beurt',mkh:'Maak je eigen Afterglow',mkp:'Voeg de artiesten en nummers toe die je steeds opnieuw draait, geef elk een kleur en een lettertype en deel je pagina met één link. Geen account, en er wordt niets op een server opgeslagen.',mkb:'Open de studio',beta:'Bèta',betanote:'Aan de studio wordt nog gewerkt. Er kan nog van alles veranderen.',match:'{p}% muzieksmaak gemeen met {o}',matchboth:'Jullie luisteren allebei naar',matchsongs:'Dezelfde nummers',matchnone:'Nog geen artiesten gemeen. Een goede reden om nummers te ruilen.',matchyou:'Vergeleken met de pagina die je in de studio hebt gemaakt.',version:'Versie',privlink:'Privacy',nav5:'Nu speelt',tap:'Tik de beat',tapset:'Tik een paar keer mee op de beat en de meters lopen ermee gelijk.',nowk:'Nu speelt',meterx:'Meterstijl: {m}. Druk om te wisselen',zen:'Volledig scherm',zenx:'Volledig scherm sluiten',m_rays:'Stralen',m_bars:'Balken',m_wave:'Golf',m_rings:'Ringen',nowclose:'Sluit Nu speelt',prev:'Vorig nummer',next:'Volgend nummer',privacy:'Geen tracking. Spotify laadt pas als je op afspelen drukt. Niet verbonden aan Spotify of de artiesten.',dnote:'Speelt via de speler van Spotify, die eigen cookies kan plaatsen.',loading:'Laden…',nav1:'Artiesten',nav2:'Nummers',nav3:'Tempo',nav4:'Credits',play:'Afspelen',pause:'Pauze',who:'De artiesten waar ik steeds naar terugkeer, op repeat. Beweeg over een kolom om het te voelen, tik of klik om het mooiste stuk te horen.',cta:'Begin met luisteren',onrot:'{artists} in rotatie',what:'Artiesten',lab:'{artists} · {s} {songs}',subp:'{A} {artists}, {s} {songs}. Elk nummer begint bij het mooiste stuk en geeft de hele site zijn kleur, lettertype en tempo. Open Nu speelt om de beat van dichtbij te zien.',wallk:'Op repeat',wallh:'Nummers die blijven',wallh2:'na het nummer.',tempoh:'Tempokaart',tempop:'Elk nummer geplaatst op tempo. Het nummer dat speelt beweegt mee op de beat. Klik op een stip om af te spelen.',now:'Geselecteerd',notesm:'Streamt via Spotify',fine:'Muziek speelt via de officiële speler van Spotify, dus deze site host geen audiobestanden. Zonder Spotify-login speelt elk nummer een fragment van 30 seconden. Titels, artwork en audio zijn van de artiesten en labels.',foot:'De nummers die ik steeds opnieuw draai, door Ahmet.',replay:'Intro opnieuw',listen:'Luister op Spotify',best:'Mooiste stuk',mood:'Sfeer',fallback:"De speler kon hier niet laden. Open het nummer op Spotify",login:"Hoor je previews van 30 seconden? Log in op spotify.com in deze browser voor hele nummers.",loginsafe:"Je logt in op de site van Spotify zelf. Afterglow ziet je account nooit."}
};
let lang='en';
const NUMW={en:['No','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve'],nl:['Geen','Eén','Twee','Drie','Vier','Vijf','Zes','Zeven','Acht','Negen','Tien','Elf','Twaalf']};
/* a string in the current language, filled in for this portfolio (owner, number of artists and songs) */
function txt(k,x){const L=T[lang],n=A.length;let v=(SHARED&&L[k+'X'])||L[k];if(v==null)return '';
 return v.replace(/\{o\}/g,OWNER||L.someone).replace(/\{A\}/g,NUMW[lang][n]||n).replace(/\{s\}/g,NSONGS).replace(/\{artists\}/g,n===1?L.artist1:L.artistN).replace(/\{songs\}/g,NSONGS===1?L.song1:L.songN).replace(/\{p\}/g,x==null?'':x);}
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* the light layer is much larger than its card (inset -80%) so it can rotate without its edges showing;
   blob positions are given in the old layer's space (inset -o) and mapped into the big one */
const light=(c,o=.3)=>{const k=(1+2*o)/2.6,P=v=>((-o+(1+2*o)*v/100+.8)/2.6*100).toFixed(1)+'%',Z=v=>(v*k).toFixed(1)+'%';
 return `radial-gradient(${Z(40)} ${Z(50)} at ${P(35)} ${P(35)},${c[1]} 0%,transparent 70%),radial-gradient(${Z(45)} ${Z(45)} at ${P(75)} ${P(70)},${c[2]}cc 0%,transparent 70%),radial-gradient(${Z(60)} ${Z(60)} at ${P(20)} ${P(85)},${c[1]}88 0%,transparent 70%),${c[0]}`;};
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const split=el=>{const t=el.textContent.trim();el.innerHTML=t.split(' ').map(w=>`<span class="word">${[...w].map(c=>`<span class="ch">${esc(c)}</span>`).join('')}</span>`).join(' ');el.querySelectorAll('.ch').forEach((c,i)=>c.style.setProperty('--i',i));};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('calm');
const CHARFX={type:1,wave:1,shake:1,flicker:1,fall:1};
const fstyle=s=>`font-family:${s.font};font-weight:${s.w};font-style:${s.it?'italic':'normal'};text-transform:${s.up?'uppercase':'none'};--fs:${s.fs||1};--song:${s.c[1]};letter-spacing:${s.ls||'normal'}`;
/* render a lyric line in the song's own typeface and entrance */
function renderLine(el,s,text,rest){
 el.className='ly fx-'+s.fx+(rest?' rest':'');el.setAttribute('style',fstyle(s));
 let i=0;const words=text.split(' ');
 el.innerHTML=words.map(w=>{
  if(CHARFX[s.fx])return `<span class="wd">${[...w].map(c=>`<span class="u" style="--i:${i++};--j:${(Math.random()*2-1).toFixed(2)};--k:${(Math.random()*2-1).toFixed(2)};--k2:${Math.random().toFixed(2)}">${esc(c)}</span>`).join('')}</span>`;
  return `<span class="wd"><span class="u" style="--i:${i++}">${esc(w)}</span></span>`;}).join(' ');
}
/* which line is sung at time t (seconds into the clip) */
function lineAt(s,t){let k=-1;for(let n=0;n<s.lyr.length;n++){if(s.lyr[n].t<=t)k=n;else break;}
 if(k<0)return{k:s.lyr.length-1,rest:true};return{k,rest:t>s.lyr[k].e+1.2};}

/* ===== audio: Spotify's official embedded player (iFrame API). No music files are hosted here. ===== */
const sp={ctrl:null,ready:false,cur:null,pos:0,paused:true,stamp:0,want:null,preview:false};
const dock=$('#dock'),sbtn=$('#sound');
function setBtn(){const LO=window.AGLOCAL,on=LO&&LO.loaded?LO.playing:!sp.paused;sbtn.setAttribute('aria-pressed',on);const l=sbtn.querySelector('.lbl');l.dataset.i=on?'pause':'play';l.textContent=T[lang][l.dataset.i];sbtn.setAttribute('aria-label',l.textContent);}
setBtn();
/* the player loads only after the visitor presses play, so nothing from Spotify (or its cookies) reaches visitors who never listen */
let spLoading=false,spTimer;
function loadSpotify(){if(spLoading)return;spLoading=true;
 window.onSpotifyIframeApiReady=API=>{API.createController($('#spot'),{width:'100%',height:80,uri:'spotify:track:'+(sp.want||cur()).id},c=>{sp.ctrl=c;sp.ready=true;clearTimeout(spTimer);dock.classList.remove('failed');
  c.addListener('playback_update',e=>{const d=e.data;
   /* logged out, Spotify serves only its own 30-second preview: a start time past it ends playback at once, so play the preview from 0 */
   if(d.duration>0&&d.duration<=31000&&!sp.preview){sp.preview=true;dock.classList.add('preview');if(sp.cur){const s=sp.cur;sp.cur=null;playSong(s);}return;}
   {const nw=performance.now();if(!d.isPaused&&!sp.paused&&sp.stamp)sp.gap=nw-sp.stamp;}sp.pos=d.position/1000;if(d.duration>31000)sp.dur=d.duration/1000;sp.len=d.duration>0?d.duration/1000:0;sp.paused=d.isPaused||(sp.len>0&&sp.pos>=sp.len-.25);sp.stamp=performance.now();dock.classList.toggle('live',!d.isPaused);setBtn();});
  if(sp.want){const w=sp.want;sp.want=null;playSong(w);}});};
 const t=document.createElement('script');t.src='https://open.spotify.com/embed/iframe-api/v1';t.async=true;t.onerror=failSpotify;document.head.appendChild(t);
 spTimer=setTimeout(()=>{if(!sp.ready)failSpotify();},10000);}
/* blocked by an ad blocker, offline, or Spotify changed its API: offer a plain link instead */
function failSpotify(){dock.classList.add('failed');const s=sp.want||cur();$('#dockfb').href='https://open.spotify.com/track/'+s.id;spLoading=false;}
function playSong(s){if(window.AGLOCAL&&AGLOCAL.loaded)AGLOCAL.stop();
 /* the page always shows the song that plays (radio, shared moments and the studio start songs directly) */
 if(s!==cur()){for(let i=0;i<A.length;i++){const j=A[i].songs.indexOf(s);if(j>=0){select(i,j,false);break;}}}if(!dock.classList.contains('open')){place(nowOpen||parked?'tr':corner);requestAnimationFrame(()=>dock.classList.add('open'));}$('#dockt').textContent=s.t;$('#docka').textContent=(A.find(a=>a.songs.includes(s))||{name:s.artist||''}).name;
 $('#dockfb').href='https://open.spotify.com/track/'+s.id;
 if(!sp.ready){sp.want=s;loadSpotify();return;}
 if(sp.cur!==s){sp.cur=s;sp.ctrl.loadUri('spotify:track:'+s.id,false,sp.preview?0:s.start);setTimeout(()=>{sp.ctrl.play();},350);
  setTimeout(()=>{if(!sp.preview&&sp.cur===s&&sp.pos<s.start-2)sp.ctrl.seek(s.start);},2500);}
 else sp.ctrl.resume();}
/* seconds since the best part began, while this song plays; null when paused */
function clipTime(){if(!sp.cur||sp.paused)return null;return sp.pos+(performance.now()-sp.stamp)/1000-(sp.preview?0:sp.cur.start);}
/* the page follows Spotify's player, not the other way round: when the player goes quiet (paused inside the player,
   the preview or song ended, or no news from it for a few seconds) everything on the page stops with it */
setInterval(()=>{if(!sp.cur||sp.paused||!sp.stamp)return;const el=(performance.now()-sp.stamp)/1000;
 if((el>3&&sp.gap>0&&sp.gap<1500)||(sp.len>0&&sp.pos+el>=sp.len-.1)){sp.paused=true;dock.classList.remove('live');setBtn();if(typeof npSync==='function')npSync();}},400);
sbtn.addEventListener('click',e=>{e.stopPropagation();if(sp.ready&&!sp.paused){sp.ctrl.pause();}else playSong(cur());});
$('#dockx').addEventListener('click',()=>{if(sp.ready)sp.ctrl.pause();dock.classList.remove('open');});
/* drag the player anywhere; on release it glides to the nearest corner, which is remembered for the next visit */
const M=16,store={get(){try{return JSON.parse(localStorage.getItem('afterglow-dock')||'{}')}catch(e){return{}}},set(v){try{localStorage.setItem('afterglow-dock',JSON.stringify(v))}catch(e){}}};
let corner=store.get().corner||'bl';
if(store.get().mini)setMini(true);
function cornerXY(c){const w=dock.offsetWidth,h=dock.offsetHeight,x=c[1]=='l'?M:innerWidth-w-M,y=c[0]=='t'?76:innerHeight-h-(c[1]=='r'&&innerWidth>600?72:20);return[x,y];}
/* the player steps aside instead of covering buttons on the screen (hero buttons, "Make your own", footer links):
   it tries the chosen corner first, then the other side, then the top; the chosen corner stays remembered */
const AVOID='.btnwrap,.mkbtns,.ofoot,.stage .col.on';
function hits(c){const[x,y]=cornerXY(c),w=dock.offsetWidth,h=dock.offsetHeight;return [...document.querySelectorAll(AVOID)].some(el=>{const r=el.getBoundingClientRect();return r.width&&r.bottom>0&&r.top<innerHeight&&x<r.right&&x+w>r.left&&y<r.bottom&&y+h>r.top;});}
function free(c){if(innerWidth<=760)return c;const o=c[0]+(c[1]=='l'?'r':'l'),t=(c[0]=='t'?'b':'t')+c[1];for(const k of [c,o,t[0]+o[1],t])if(!hits(k))return k;return c;}
let shown='';
function place(c){c=free(c);shown=c;const[x,y]=cornerXY(c);dock.style.setProperty('--x',x+'px');dock.style.setProperty('--y',y+'px');}
function setMini(on){dock.classList.toggle('mini',on);const b=$('#dockmin');b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Make the player bigger':'Make the player smaller');
 setTimeout(()=>place(corner),20);setTimeout(()=>place(corner),720);store.set({corner,mini:on});}
$('#dockmin').addEventListener('click',e=>{e.stopPropagation();setMini(!dock.classList.contains('mini'));});
const grip=$('#dockgrip');let drag=null;
grip.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const r=dock.getBoundingClientRect();drag={dx:e.clientX-r.left,dy:e.clientY-r.top,moved:false};dock.classList.add('drag');grip.setPointerCapture(e.pointerId);});
grip.addEventListener('pointermove',e=>{if(!drag)return;drag.moved=true;const x=Math.min(innerWidth-dock.offsetWidth-4,Math.max(4,e.clientX-drag.dx)),y=Math.min(innerHeight-dock.offsetHeight-4,Math.max(4,e.clientY-drag.dy));dock.style.setProperty('--x',x+'px');dock.style.setProperty('--y',y+'px');});
const drop=e=>{if(!drag)return;const r=dock.getBoundingClientRect();dock.classList.remove('drag');
 if(drag.moved){corner=(r.top+r.height/2<innerHeight/2?'t':'b')+(r.left+r.width/2<innerWidth/2?'l':'r');store.set({corner,mini:dock.classList.contains('mini')});}
 drag=null;place(corner);};
grip.addEventListener('pointerup',drop);grip.addEventListener('pointercancel',drop);
grip.addEventListener('dblclick',e=>{if(!e.target.closest('button'))setMini(!dock.classList.contains('mini'));});
/* keyboard: arrow keys on the bar move it between corners */
grip.tabIndex=0;grip.setAttribute('role','group');grip.setAttribute('aria-label','Player position: use arrow keys to move it');
grip.addEventListener('keydown',e=>{const m={ArrowUp:['t',0],ArrowDown:['b',0],ArrowLeft:[0,'l'],ArrowRight:[0,'r']}[e.key];if(!m)return;e.preventDefault();corner=(m[0]||corner[0])+(m[1]||corner[1]);place(corner);store.set({corner,mini:dock.classList.contains('mini')});});
addEventListener('resize',()=>place(nowOpen||parked?'tr':corner));
let avT=0;addEventListener('scroll',()=>{if(nowOpen||parked||drag||avT)return;avT=setTimeout(()=>{avT=0;if(free(corner)!==shown)place(corner);},180);},{passive:true});
place(corner);
/* while the studio is open the player waits at the top right (compact on phones), and goes back after */
let parked=null;
function park(){if(parked)return;parked={m:dock.classList.contains('mini')};place('tr');if(innerWidth<=760)dock.classList.add('mini');}
function unpark(){if(!parked)return;dock.classList.toggle('mini',parked.m);parked=null;setTimeout(()=>place(corner),20);}

/* ===== state ===== */
const st=A.map(()=>0),t0=A.map(()=>performance.now());let active=Math.min(1,A.length-1);
const cur=()=>A[active].songs[st[active]];
function select(i,j,play=true){const changed=st[i]!==j;st[i]=j;if(changed)t0[i]=performance.now();active=i;
 const s=A[i].songs[j];document.body.style.backgroundColor=s.tint;document.documentElement.style.setProperty('--song',s.c[1]);{const n=parseInt(s.c[1].slice(1),16),L=(.2126*(n>>16&255)+.7152*(n>>8&255)+.0722*(n&255))/255;document.documentElement.style.setProperty('--songink',L>.45?'#0b0910':'#fff');}
 cols.forEach((c,k)=>{c.classList.toggle('on',k==i);});
 const c=cols[i];c.style.setProperty('--bgimg',light(s.c));c.style.setProperty('--deep',s.c[0]);c.querySelectorAll('.chip').forEach((x,k)=>x.setAttribute('aria-pressed',k===j));c._k=null;
 const g=cards[i];if(g){g.querySelector('.gmove').style.setProperty('--bgimg',light(s.c,.15));g.style.setProperty('--deep',s.c[0]);g.querySelectorAll('.gchip').forEach((x,k)=>x.setAttribute('aria-pressed',k===j));g._k=null;g.querySelector('.gsong').textContent=withBpm(s.t,s);}
 $$('.dot').forEach(d=>d.classList.toggle('on',d.dataset.id==s.id));if(typeof fitLabels==='function'){requestAnimationFrame(fitLabels);setTimeout(fitLabels,60);setTimeout(fitLabels,400);}$$('.trk').forEach(d=>d.classList.toggle('on',d.dataset.id==s.id));
 $('#nowt').textContent=s.t+' · '+A[i].name;
 if(play)playSong(s);}
const playing=s=>sp.cur===s&&!sp.paused;

/* ===== hero stage ===== */
const stage=$('#stage');
/* no column animations while the page is first built: the open column is simply open from the first frame */
stage.classList.add('boot');stage.innerHTML=A.map((a,i)=>`<div class="col" tabindex="0" style="--bgimg:${light(a.songs[0].c)};--deep:${a.songs[0].c[0]}">
 <div class="lwrap"><div class="light"></div></div><div class="scrim"></div><div class="meter">${'<i></i>'.repeat(5)}</div>
 <div class="vname">${esc(a.name)}</div>
 <div class="body"><p class="artist">${esc(a.name)}</p><div class="song"></div><p class="ly"></p>
 <div class="chips">${a.songs.map((s,j)=>`<button class="chip" aria-pressed="${j==0}">${esc(s.t)}</button>`).join('')}</div></div></div>`).join('');
const cols=[...stage.children];
let hoverT;
cols.forEach((c,i)=>{c.addEventListener('mouseenter',()=>{clearTimeout(hoverT);hoverT=setTimeout(()=>select(i,st[i],false),120);});c.addEventListener('focus',()=>select(i,st[i],false));c.addEventListener('click',()=>select(i,st[i]));
 c.querySelectorAll('.chip').forEach((b,j)=>b.addEventListener('click',e=>{e.stopPropagation();select(i,j);}));});

/* ===== gallery ===== */
$('#gtrack').innerHTML=A.map((a,i)=>`<article class="gcard" style="--deep:${a.songs[0].c[0]}"><div class="glight"><div class="gmove" style="--bgimg:${light(a.songs[0].c,.15)}"></div></div><div class="gscrim"></div>
 <div class="gtop"><span>0${i+1}</span><span class="tag">${esc(a.mood)}</span></div>
 <div class="gtext"><div><h3 class="gname">${esc(a.name)}</h3><div class="gsong"></div><p class="ly"></p></div>
 <div class="gsongs">${a.songs.map((s,j)=>`<button class="gchip" aria-pressed="${j==0}"><span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>${esc(s.t)}</button>`).join('')}</div></div></article>`).join('');
const cards=$$('.gcard');
cards.forEach((g,i)=>{g.querySelector('.gsong').textContent=withBpm(A[i].songs[0].t,A[i].songs[0]);g.querySelectorAll('.gchip').forEach((b,j)=>b.addEventListener('click',()=>select(i,j)));});
const gmoves=$$('.gmove');
if(matchMedia('(max-width:760px)').matches){document.documentElement.classList.add('gswipe');const tr=$('#gtrack');let gr=0;
 tr.addEventListener('scroll',()=>{if(gr)return;gr=requestAnimationFrame(()=>{gr=0;const w=cards[0].offsetWidth+24;setDot(Math.max(0,Math.min(A.length-1,Math.round(tr.scrollLeft/w))));});},{passive:true});}
$('#dots').innerHTML=A.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join('');
const setDot=k=>{$$('#dots i').forEach((d,j)=>d.classList.toggle('on',j==k));$('#gcount').textContent=String(k+1).padStart(2,'0')+' / '+String(A.length).padStart(2,'0');};

/* ===== lyric wall ===== */
const all=[];A.forEach((a,i)=>a.songs.forEach((s,j)=>all.push({a:i,j,s})));
function phrases(list){return list.map(o=>{const L=o.s.t;return `<button class="phr" data-a="${o.a}" data-j="${o.j}" style="${fstyle(o.s)};--c:${o.s.c[1]};font-size:calc(var(--fs)*clamp(40px,6.4vw,104px))">${esc(L)}</button>`;}).join('');}
const r1=all.filter((_,k)=>k%2==0),r2=all.filter((_,k)=>k%2==1);
$('#row1').innerHTML=phrases(r1)+phrases(r1);$('#row2').innerHTML=phrases(r2)+phrases(r2);
$$('.phr').forEach(b=>b.addEventListener('click',()=>select(+b.dataset.a,+b.dataset.j)));
let wx1=0,wx2=0,vel=0,lastY=scrollY;
addEventListener('scroll',()=>{vel+=Math.abs(scrollY-lastY)*.08;lastY=scrollY;},{passive:true});

/* ===== tempo map ===== */
const BPMS=A.flatMap(a=>a.songs.map(s=>s.bpm)).filter(Boolean),BMIN=Math.min(55,Math.floor((Math.min(...BPMS,999)-5)/5)*5),BMAX=Math.max(140,Math.ceil((Math.max(...BPMS,0)+5)/5)*5),pos=b=>((b-BMIN)/(BMAX-BMIN)*100).toFixed(2)+'%';
$('#map').insertAdjacentHTML('beforeend',A.map((a,i)=>`<div class="lane"><span class="ln"><b>${esc(a.name)}</b>${esc(a.mood)}</span>${a.songs.map((s,j)=>s.bpm?`<button class="dot" data-id="${s.id}" data-a="${i}" data-j="${j}" aria-label="${esc(s.t)}, ${s.bpm} BPM" style="left:${pos(s.bpm)};--c:${s.c[1]};--d:${(60/s.bpm).toFixed(3)}s"><span class="o"></span><span class="t">${esc(s.t)} · ${s.bpm}</span></button>`:'').join('')}</div>`).join(''));
$('#grid').innerHTML=Array.from({length:Math.floor(BMAX/20)-Math.ceil(BMIN/20)+1},(_,k)=>(Math.ceil(BMIN/20)+k)*20).map(b=>`<i style="left:${pos(b)}"><span>${b}</span></i>`).join('');
$$('.lane').forEach(l=>{const d=[...l.querySelectorAll('.dot')].sort((a,b)=>parseFloat(a.style.left)-parseFloat(b.style.left));let k=0;d.forEach((x,n)=>{if(n&&parseFloat(x.style.left)-parseFloat(d[n-1].style.left)<16){d[n-1].classList.remove('alt2');d[n-1].classList.add('alt');x.classList.add('alt2');}});});
$$('.dot').forEach(b=>{if(parseFloat(b.style.left)>72&&!b.classList.contains('alt'))b.classList.add('rt');});
/* songs with almost the same tempo would sit on top of each other: nudge them apart just enough to tap each one (28px) */
function spreadDots(){$$('.lane').forEach(l=>{const W=l.getBoundingClientRect().width;if(!W)return;const d=[...l.querySelectorAll('.dot')];
 d.forEach(x=>{if(x.dataset.l==null)x.dataset.l=parseFloat(x.style.left);x.style.left=x.dataset.l+'%';});
 d.sort((a,b)=>a.dataset.l-b.dataset.l);const gap=28/W*100;for(let n=1;n<d.length;n++){const p=parseFloat(d[n-1].style.left),c=parseFloat(d[n].style.left);if(c-p<gap)d[n].style.left=Math.min(100,p+gap).toFixed(2)+'%';}});}
spreadDots();addEventListener('resize',spreadDots);
$$('.dot').forEach(b=>b.addEventListener('click',()=>select(+b.dataset.a,+b.dataset.j)));
/* keep every song label inside the map: on narrow screens a label near the edge is nudged back in */
function fitLabels(){const m=$('#map');if(!m)return;const r=m.getBoundingClientRect(),g=10;$$('.dot .t').forEach(t=>{t.style.setProperty('--nx','0px');t.style.maxWidth=(r.width-2*g)+'px';const b=t.getBoundingClientRect();if(!b.width)return;let dx=0;if(b.left<r.left+g)dx=r.left+g-b.left;else if(b.right>r.right-g)dx=r.right-g-b.right;t.style.setProperty('--nx',Math.round(dx)+'px');});}
addEventListener('resize',()=>requestAnimationFrame(fitLabels));setTimeout(fitLabels,300);

/* ===== liner notes ===== */
function notes(){let n=0;$('#tracks').innerHTML=all.map(o=>{const s=o.s,a=A[o.a];n++;
 const credit=`${[s.by||(a.name+(s.feat?' ft. '+s.feat:'')),s.album].filter(Boolean).map(esc).join(' · ')} · <a href="https://open.spotify.com/track/${s.id}" target="_blank" rel="noopener">${T[lang].listen}</a>`;
 return `<div class="trk" style="--c:${s.c[1]}" data-id="${s.id}" data-a="${o.a}" data-j="${o.j}"><span class="n"><i></i>${String(n).padStart(2,'0')}</span><button type="button" class="ti">${esc(s.t)}</button><span class="cr">${credit}</span><span class="bp">${bpmT(s)}</span><span class="lic">${T[lang].best} ${Math.floor(s.start/60)}:${String(s.start%60).padStart(2,"0")}</span></div>`;}).join('');
 $$('.trk').forEach(r=>{const go=e=>{if(e.target.closest('a'))return;select(+r.dataset.a,+r.dataset.j);};r.addEventListener('click',go);});
 const s=cur();$$('.trk').forEach(d=>d.classList.toggle('on',d.dataset.id==s.id));}
notes();

/* ===== bass: the meters follow the low end =====
   Spotify gives web pages no access to its audio, and its developer policy forbids analysing it,
   so a drum pattern on the song's tempo, locked to the player's position, drives every meter. */
const bass={disp:new Float32Array(5),spec:new Float32Array(40),cap:new Float32Array(40)};let nowOpen=false,lastKick=0;const kickEls=$$('#map'),markEls=$$('.mark'),btEls=$$('.name,#hdr .logo,.sound,.beatglow,#map');let lastLp=-1;
const dl=$$('.dlive i');
let bt=performance.now();
function bassTick(now,at){const dt=Math.min(64,now-bt);bt=now;const s=cur(),on=sp.cur===s&&at!=null;let sd=0;for(const ch of s.id)sd=(sd*31+ch.charCodeAt(0))%997;sd/=997;
 {/* a drum-kit pattern on the song's tempo, locked to the player's position:
         band 0 kick (beats 1 and 3, plus a pickup some bars), 1 bass note on every beat, 2 snare on 2 and 4,
         3 hi-hat on the eighths, 4 shimmer on the sixteenths. Each hit varies a little so it never looks mechanical. */
  const beat=60/(s.bpm||100),tt=on?at-(s.off||0):0,b=tt/beat,n=Math.floor(b),ph=b-n,bar=Math.floor(n/4),inb=((n%4)+4)%4;
  const h=x=>{const v=Math.sin(x*12.9898+sd*78.233)*43758.5453;return v-Math.floor(v);};
  const e8=(b*2)%1,i8=Math.floor(b*2),e16=(b*4)%1,i16=Math.floor(b*4);
  const kick=(inb===0||inb===2?Math.exp(-ph*5)*(inb===0?1:.85):0)+(inb===1&&h(bar)>.55&&ph>.5?Math.exp(-(ph-.5)*10)*.7:0);
  const bassn=Math.exp(-ph*3)*(.65+.35*h(n));
  const snare=inb===1||inb===3?Math.exp(-ph*6)*(.8+.2*h(n+7)):0;
  const hat=Math.exp(-e8*9)*(.45+.4*h(i8+3));
  const shim=Math.exp(-e16*12)*(.25+.5*h(i16+11));
  const T=[kick,bassn*.9,snare,hat,shim];
  const LO=window.AGLOCAL,lo=LO&&LO.on;
  for(let k=0;k<5;k++){const t=reduce?0:lo?Math.min(1,.1+Math.pow(LO.bands[k],.7)*1.05):on?Math.min(1,.14+Math.pow(T[k],.8)*1.0):0;bass.disp[k]+=(t-bass.disp[k])*(t>bass.disp[k]?.85:Math.min(1,dt/130));}}
 /* 40 bands for the Now playing stage: the real spectrum for your own file, otherwise drawn from the five meters */
 if(nowOpen){const SN=bass.spec.length;
  const LS=window.AGLOCAL,own=!reduce&&LS&&LS.on&&LS.spec;
  for(let j=0;j<SN;j++){const pos=j/(SN-1)*4,k=Math.min(3,Math.floor(pos)),f=pos-k;
   /* your own file shows its real spectrum; Spotify songs follow the tempo pattern */
   const t=own?Math.min(1,.05+Math.pow(LS.spec[j],.85)*(1-j/SN*.12)):(bass.disp[k]*(1-f)+bass.disp[k+1]*f)*(.8+.35*Math.sin(j*2.1+now/650))*(1-j/SN*.25);bass.spec[j]+=(t-bass.spec[j])*(t>bass.spec[j]?.85:Math.min(1,dt/120));
   /* a small cap on each bar that floats down slowly after a hit */
   bass.cap[j]=Math.max(bass.spec[j],(bass.cap[j]||0)-dt/1400);}}
 dl.forEach((x,k)=>x.style.setProperty('--h',(bass.disp[k]*(typeof fin==='number'?fin:1)).toFixed(3)));
 const kv=Math.max(bass.disp[0],bass.disp[1])*(typeof fin==='number'?fin:1);if(Math.abs(kv-lastKick)>.01){lastKick=kv;kickEls.forEach(e=>e.style.setProperty('--kick',kv.toFixed(3)));}}

/* ===== frame loop: beat, light, lyric ===== */
const sb=$$('.sound .bars i');let env=0,avg=0;
/* live mode: the whole page moves with the beat of the playing song. It runs on the song's tempo and the player's
   position only (no audio is read, as Spotify's rules require). Every beat gives a small pulse, the first beat of a bar
   a bigger one, and every eighth bar (a usual phrase length) sends a shockwave through the page */
let lastBeat=null,btOut=-1;const shockEl=$('#shock'),rootSt=document.documentElement.style;
let lastDrop=0;
function liveTick(at){const s=sp.cur;let k=0;const LO=window.AGLOCAL;
 if(LO&&LO.on&&!reduce){k=LO.bt;if(LO.drop!==lastDrop){lastDrop=LO.drop;shock();}}
 else if(s&&at!=null&&s.bpm&&!reduce){const b=(at-(s.off||0))*s.bpm/60,bi=Math.floor(b),ph=b-bi,bar=((bi%4)+4)%4;
  k=Math.exp(-ph*6)*(bar===0?1:.5)*(typeof fin==='number'?fin:1);
  if(bi!==lastBeat){const first=lastBeat===null;lastBeat=bi;if(!first&&bi>0&&bi%32===0)shock();}}
 else if(s&&at!=null&&!reduce){const b=at/2.4,bi=Math.floor(b);k=(.5-.5*Math.cos(Math.PI*2*b))*.7*(typeof fin==='number'?fin:1);
  if(bi!==lastBeat){const first=lastBeat===null;lastBeat=bi;if(!first&&bi>0&&bi%16===0)shock();}}
 else lastBeat=null;
 if(Math.abs(k-btOut)>.004||(k===0&&btOut!==0)){btOut=k;btEls.forEach(e=>e.style.setProperty('--bt',k.toFixed(3)));}}
function shock(){if(!shockEl)return;shockEl.classList.remove('go');void shockEl.offsetWidth;shockEl.classList.add('go');
 document.documentElement.classList.remove('jolt');void document.documentElement.offsetWidth;document.documentElement.classList.add('jolt');}
/* sections off screen are not updated */
const vis={hero:true,gal:false,wall:false};
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{vis[e.target.dataset.vk]=e.isIntersecting;}),{rootMargin:'120px 0px'});
 [['hero','#stage'],['gal','#gallery'],['wall','#wall']].forEach(([k,q])=>{const el=$(q);if(el){el.dataset.vk=k;io.observe(el);}});}else{vis.gal=vis.wall=true;}
let rowW1=0,rowW2=0,litKey='';const measureRows=()=>{rowW1=$('#row1').scrollWidth/2;rowW2=$('#row2').scrollWidth/2;};
addEventListener('resize',()=>{rowW1=0;});addEventListener('load',()=>{rowW1=0;});document.fonts&&document.fonts.ready.then(()=>{rowW1=0;});
/* songs fade in: the lights and meters swell up over the first seconds, and a soft glow in the song colour blooms once */
let fin=1,finSong=null,finT=0;const bloomEl=$('#bloom');
function frame(now){
 const at=clipTime();
 {const k=at!=null?sp.cur:null;if(k!==finSong){finSong=k;if(k){finT=now;if(bloomEl&&!reduce){bloomEl.classList.remove('go');void bloomEl.offsetWidth;bloomEl.classList.add('go');}}}
  const x=Math.min(1,(now-finT)/3200);fin=reduce?1:1-Math.pow(1-x,3);}
 liveTick(at);bassTick(now,at);sb.forEach((x,k)=>x.style.height=(3+bass.disp[k%5]*fin*9).toFixed(1)+'px');
 A.forEach((a,i)=>{const s=a.songs[st[i]],c=cols[i],g=cards[i];const beat=60000/s.bpm,el=Math.max(0,now-t0[i]);
  const LO=window.AGLOCAL,lo=!!(LO&&LO.on)&&i==active,live=sp.cur===s&&at!=null&&!lo;
  const ph=live&&s.bpm?((at*s.bpm/60)%1+1)%1:0;
  /* the light pulses only while this song is actually playing; at rest everything holds still */
  const p=reduce?0:lo?LO.bt:!live?0:(s.bpm?Math.exp(-ph*5):(.5-.5*Math.cos(Math.PI*2*at/2.4))*.7)*fin;
  const tt=live?((at%s.dur)+s.dur)%s.dur:(el/1000)%s.dur;
  if(i==active&&Math.abs(p-lastLp)>.004){lastLp=p;markEls.forEach(e=>e.style.setProperty('--lp',p.toFixed(3)));}
  const L=lineAt(s,tt),key=s.id+'-'+L.k+(L.rest?'r':'');
  if(vis.hero){
  c.style.setProperty('--p',p.toFixed(3));if(!reduce)c.style.setProperty('--r',(Math.sin(el/2600)*8).toFixed(2)+'deg');/* a slow sway, not a full spin: narrow columns can't hide a spinning layer's corners */
  (c._m||(c._m=[...c.querySelectorAll('.meter i')])).forEach((x,k)=>x.style.setProperty('--h',i==active?bass.disp[k].toFixed(3):0));
  const ly=c._ly||(c._ly=c.querySelector('.ly'));ly.style.setProperty('--p',p.toFixed(3));
  if(c._k!==key){const fresh=!c._k||c._k.split('-')[0]+'-'+c._k.split('-')[1].replace('r','')!==s.id+'-'+L.k;c._k=key;
   c.querySelector('.song').textContent=withBpm(s.t,s).replace(' · ','  ·  ');
   if(fresh)renderLine(ly,s,s.lyr[L.k].x,L.rest);else ly.classList.toggle('rest',L.rest);}}
  if(g&&vis.gal){const m=gmoves[i];m.style.setProperty('--p',p.toFixed(3));if(!reduce){m.style.setProperty('--r',(el/260%360)+'deg');m.style.setProperty('--dx',(Math.sin(el/1700)*40).toFixed(1)+'px');m.style.setProperty('--dy',(Math.cos(el/2100)*30).toFixed(1)+'px');}
   const gl=g._ly||(g._ly=g.querySelector('.ly'));gl.style.setProperty('--p',p.toFixed(3));
   if(g._k!==key){const fresh=!g._k||g._k.replace('r','')!==key.replace('r','');g._k=key;if(fresh)renderLine(gl,s,s.lyr[L.k].x,L.rest);else gl.classList.toggle('rest',L.rest);}}
 });
 if(!reduce&&vis.wall){if(!rowW1)measureRows();vel*=.92;wx1-=(.5+vel);wx2+=(.5+vel);const w1=rowW1,w2=rowW2;if(-wx1>w1)wx1+=w1;if(wx2>0)wx2-=w2;
  $('#row1').style.transform=`translateX(${wx1}px)`;$('#row2').style.transform=`translateX(${wx2}px)`;}
 {const lk=active+'-'+st[active];if(lk!==litKey){litKey=lk;$$('.phr').forEach(b=>b.classList.toggle('lit',+b.dataset.a===active&&+b.dataset.j===st[active]));}}
 requestAnimationFrame(frame);}
select(active,Math.min(1,A[active].songs.length-1),false);requestAnimationFrame(frame);
requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>stage.classList.remove('boot'),50)));
const wsplit=el=>{el.innerHTML=el.textContent.trim().split(' ').map(w=>`<span class="w">${esc(w)}</span>`).join(' ');};
wsplit($('#what'));wsplit($('#reveal'));

/* ===== language ===== */
const tog=$('#toggle');
function setLang(l){lang=l;tog.dataset.lang=l;tog.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==l));
 $$('[data-i]').forEach(el=>{el.textContent=txt(el.dataset.i);if(el.classList.contains('split')){split(el);if(window.gsap)gsap.set(el.querySelectorAll('.ch'),{yPercent:0});}if(el.id=='what'||el.id=='reveal'){wsplit(el);if(el.id=='reveal'&&window.bindReveal)bindReveal();}});notes();if(window.menuLbl)window.menuLbl();if(window.meterLbl)window.meterLbl();if(window.zenLbl)window.zenLbl();setBtn();}
tog.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.l)));
/* fill in the counts and the owner's wording before the intro splits the text into letters */
$('#onrot b').textContent=$('.count b').textContent=String(A.length).padStart(2,'0');$('#gcount').textContent='01 / '+String(A.length).padStart(2,'0');
$$('[data-ver]').forEach(el=>el.textContent='v'+AG.VERSION);
setLang('en');

const hdr=$('#hdr');
addEventListener('scroll',()=>hdr.classList.toggle('scrolled',scrollY>40),{passive:true});
window.AGAPP={A,SHARED,OWNER,playSong,clipTime,sp,txt,park,unpark,get lang(){return lang;},esc};
/* someone else's page says whose it is */
if(SHARED){const mb=$('#madeby');$('#mbname').textContent=OWNER||'Afterglow';$('#mbbio').textContent=SHARED[2]||'';mb.style.setProperty('--acc','#'+SHARED[3]);mb.hidden=false;$('#mkorig').hidden=false;}
$('#cta').addEventListener('click',()=>{playSong(cur());$('#artists').scrollIntoView({behavior:'smooth'});});

$$('.split').forEach(split);
const loader=$('#loader');
function paths(){const w=innerWidth,h=innerHeight,m=w<600?.15:w<900?.2:.3,ch=h+h*m;
 return{from:`M0 0 L${w} 0 L${w} ${h} Q${w/2} ${ch} 0 ${h} L0 0`,to:`M0 0 L${w} 0 L${w} ${h} Q${w/2} ${h} 0 ${h} L0 0`};}

if(!window.gsap||reduce){loader.style.display='none';loader.classList.add('drawn');document.getElementById('ov').style.display='none';lock(false);}
else{
 gsap.registerPlugin(ScrollTrigger);
 function hideHero(){gsap.set('#hdr',{yPercent:-100});gsap.set('.name .ch',{yPercent:190});gsap.set('#who .ch',{yPercent:120});gsap.set('#arrow',{xPercent:-100});gsap.set('.btnwrap .btn',{yPercent:-100});gsap.set('#onrot',{opacity:0,y:20});gsap.set('#ov',{yPercent:0,display:'block'});gsap.set('#stage',{scale:.9});}
 function heroIn(){const e='power4.inOut';
  gsap.to('#hdr',{yPercent:0,duration:1.5,ease:e});gsap.to('.name .ch',{yPercent:0,delay:.2,duration:1.5,ease:e,stagger:.01});
  gsap.to('#ov',{yPercent:100,delay:.2,duration:1.5,ease:e,onComplete:()=>gsap.set('#ov',{display:'none'})});gsap.to('#stage',{scale:1,delay:.4,duration:1.5,ease:e});
  gsap.to(['#arrow','.btnwrap .btn'],{xPercent:0,yPercent:0,delay:.4,duration:1.5,ease:e});gsap.to('#onrot',{opacity:1,y:0,delay:.6,duration:1.5,ease:e});gsap.to('#who .ch',{yPercent:0,delay:.4,duration:1.5,ease:e,stagger:.005});gsap.delayedCall(1.7,()=>lock(false));}
 function intro(){lock(true);/* ScrollTrigger keeps its own scroll memory and resets scrollRestoration, so clear both */ScrollTrigger.clearScrollMemory('manual');scrollTo(0,0);hideHero();const p=paths(),lp=$('#lpath');lp.setAttribute('d',p.from);
  $('#lsvg').setAttribute('viewBox',`0 0 ${innerWidth} ${innerHeight*1.3}`);gsap.set(loader,{display:'block',yPercent:0});loader.classList.add('drawn');gsap.set('#loader .lw',{yPercent:100,opacity:1});
  gsap.fromTo('#loader .lt',{opacity:0},{opacity:1,duration:1,ease:'circ.inOut'});
  gsap.to('#loader .lw',{yPercent:0,duration:1,ease:'power2.inOut',delay:.5,stagger:.1,onComplete:()=>gsap.to('#loader .lw',{delay:1.2,opacity:0,duration:1,ease:'power2.inOut'})});
  const tl=gsap.timeline();tl.to(loader,{delay:3,yPercent:-100,duration:1,ease:'power2.inOut',onStart:()=>setTimeout(heroIn,120)});
  tl.to(lp,{duration:1,attr:{d:p.to},ease:'power2.inOut',onComplete:()=>gsap.set(loader,{display:'none'})},'<20%');}
 intro();addEventListener('pageshow',e=>{if(e.persisted){scrollTo(0,0);intro();}});
 /* the hero steps back and fades out completely as the Artists panel slides over it, so the two never mix */
 gsap.to('#hero',{scrollTrigger:{trigger:'#artists',start:'top bottom',end:'top 25%',scrub:.6},opacity:0,scale:.9,ease:'power1.in'});
 gsap.from('#what .w',{scrollTrigger:{trigger:'#what',start:'top 85%',toggleActions:'play none none reverse'},y:60,opacity:0,rotate:2,duration:1.25,ease:'expo.out',stagger:.08});
 gsap.from('.count',{scrollTrigger:{trigger:'#what',start:'top 85%',toggleActions:'play none none reverse'},y:20,opacity:0,duration:1.25,ease:'expo.out',delay:.2});
 let revealST;
 window.bindReveal=function(){if(revealST)revealST.kill();revealST=gsap.to('#reveal .w',{opacity:1,ease:'none',stagger:.1,scrollTrigger:{trigger:'#reveal',start:'top 80%',end:'bottom 40%',scrub:true}}).scrollTrigger;};
 bindReveal();
const phoneG=matchMedia('(max-width:760px)').matches;
 const track=$('#gtrack'),dist=()=>track.scrollWidth-innerWidth;
 /* phones swipe the gallery sideways with a finger; computers keep the pinned scroll that turns the wheel into sideways motion */
 if(!phoneG){
 const hz=gsap.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#gallery',pin:true,scrub:1,end:()=>'+='+dist(),invalidateOnRefresh:true,onUpdate:t=>setDot(Math.min(A.length-1,Math.round(t.progress*(A.length-1))))}});
 cards.forEach((c,i)=>{if(i==0)return;
  gsap.fromTo(c.querySelector('.glight'),{scale:1.35},{scale:1,ease:'none',scrollTrigger:{trigger:c,containerAnimation:hz,start:'left right',end:'center center',scrub:true}});
  gsap.fromTo(c.querySelector('.gtext'),{x:140,opacity:0},{x:0,opacity:1,ease:'none',scrollTrigger:{trigger:c,containerAnimation:hz,start:'left 85%',end:'left 25%',scrub:true}});});}
 /* lyric wall heading: words slide in sideways, a different motion from the panels above */
 gsap.from('#wallh',{scrollTrigger:{trigger:'#wall',start:'top 75%',toggleActions:'play none none reverse'},x:-80,opacity:0,duration:1.4,ease:'expo.out'});
 /* tempo dots drop into their lanes, slowest first */
 gsap.from('.dot .o',{scrollTrigger:{trigger:'#map',start:'top 75%',toggleActions:'play none none reverse'},scale:0,opacity:0,duration:1,ease:'back.out(2)',stagger:{each:.06,from:'start'}});
 gsap.from('.grid i',{scrollTrigger:{trigger:'#map',start:'top 80%',toggleActions:'play none none reverse'},scaleY:0,transformOrigin:'top',duration:1.2,ease:'expo.out',stagger:.08});
 /* liner notes: the paper sheet rises, rows print one by one */
 gsap.from('#notes',{scrollTrigger:{trigger:'#notes',start:'top bottom',end:'top 40%',scrub:true},borderRadius:'120px 120px 0 0',scale:.94});
 ScrollTrigger.batch('.trk',{start:'top 92%',onEnter:b=>gsap.from(b,{y:36,opacity:0,duration:1,ease:'expo.out',stagger:.07,overwrite:true})});
 /* outro: the outlined name fills with the song colour as you reach the end */
 gsap.fromTo('#big',{'--fill':'0%'},{'--fill':'100%',ease:'none',scrollTrigger:{trigger:'#about',start:'top 90%',end:'bottom bottom',scrub:true}});
}
/* ===== background: slow light waves over a horizon, in the colours of the current song =====
   Spotify does not hand its audio to web pages, so nothing here pretends to be a beat meter.
   The waves only move while a song plays (a little faster for faster songs), settle and stop when it ends,
   and glide into the next song's colours. No flashes. */
{
const cv=$('#viz'),cx=cv.getContext('2d'),off=document.createElement('canvas'),ox=off.getContext('2d');
let W=0,Hh=0,dpr=1,stripes=null,last=performance.now(),seen=null,swap=-1e9,level=.4,speed=0,clock=0,drawn=false,lastEcho='',echo=1,lastE=1;const nameEl=$('.name');
const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255];};
const col={deep:[0,0,0],mid:[0,0,0],hi:[0,0,0],tint:[0,0,0]};
const css=(c,a)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
function size(){drawn=false;dpr=Math.min(devicePixelRatio||1,1.5)*(innerWidth<800?.5:.6);W=innerWidth;Hh=innerHeight;
 for(const c of[cv,off]){c.width=Math.round(W*dpr);c.height=Math.round(Hh*dpr);}
 cx.setTransform(dpr,0,0,dpr,0,0);ox.setTransform(dpr,0,0,dpr,0,0);
 const p=document.createElement('canvas');p.width=1;p.height=Math.round(6*dpr);const px=p.getContext('2d');px.fillStyle='#000';px.fillRect(0,0,1,Math.round(3.4*dpr));
 stripes=ox.createPattern(p,'repeat');stripes.setTransform(new DOMMatrix().scale(1/dpr));}
size();addEventListener('resize',size);
/* four ribbons: back to front, each with its own drift */
const R=[{a:1,f:[1.3,2.9],v:[.05,-.08],o:.08,c:'deep'},{a:.82,f:[1.9,4.1],v:[-.07,.11],o:.10,c:'mid'},{a:.6,f:[2.6,5.3],v:[.10,-.06],o:.09,c:'hi'},{a:.42,f:[3.4,6.7],v:[-.12,.09],o:.12,c:'mid'}];
function ribbon(c,hz,amp,r,i,dir,alpha){
 const step=Math.max(8,W/90),g=c.createLinearGradient(0,hz-dir*amp*r.a,0,hz);
 const base=r.c==='deep'?col.mid:col[r.c];g.addColorStop(0,css(base,0));g.addColorStop(1,css(base,r.o*alpha));
 c.fillStyle=g;c.beginPath();c.moveTo(0,hz);
 for(let x=0;x<=W+step;x+=step){const u=x/W,t=clock;
  const y=.55+.25*Math.sin(u*r.f[0]*Math.PI+t*r.v[0]*6+i*1.7)+.2*Math.sin(u*r.f[1]*Math.PI+t*r.v[1]*6+i*.6);
  const env=Math.sin(Math.min(1,Math.max(0,u))*Math.PI)**.6*.6+.4;
  c.lineTo(x,hz-dir*amp*r.a*y*env);}
 c.lineTo(W,hz);c.closePath();c.fill();}
let skip=false;
function viz(now){
 if(skip=!skip){requestAnimationFrame(viz);return;}
 const dt=Math.min(96,now-last);last=now;
 const s=cur(),live=(sp.cur===s&&clipTime()!=null)||!!(window.AGLOCAL&&AGLOCAL.on);
 if(seen!==s){if(seen===null){col.deep=rgb(s.c[0]);col.mid=rgb(s.c[1]);col.hi=rgb(s.c[2]);col.tint=rgb(s.tint);}else swap=now;seen=s;}
 /* colours glide to the new song over about two seconds */
 const k=1-Math.exp(-dt/(reduce?1:650)),tg={deep:rgb(s.c[0]),mid:rgb(s.c[1]),hi:rgb(s.c[2]),tint:rgb(s.tint)};
 let moved=0;for(const n in col)for(let i=0;i<3;i++){const d=tg[n][i]-col[n][i];col[n][i]+=d*k;moved=Math.max(moved,Math.abs(d));}
 const ec=`${col.mid[0]|0} ${col.mid[1]|0} ${col.mid[2]|0}`;if(ec!==lastEcho){lastEcho=ec;document.documentElement.style.setProperty('--echo',ec);}
 /* the title's echoes breathe gently once a bar while a song plays, and rest fully extended when it stops */
 const at2=clipTime(),eT=live&&!reduce&&s.bpm?.93+.07*Math.cos(Math.PI*2*(at2-(s.off||0))*s.bpm/240):1;echo+=(eT-echo)*(1-Math.exp(-dt/(live?90:500)));
 if(Math.abs(echo-lastE)>.004){lastE=echo;nameEl.style.setProperty('--e',echo.toFixed(3));}
 /* still when nothing plays: the waves settle and stop, and only move again with the music */
 level+=((live?.62:.4)-level)*(1-Math.exp(-dt/(live?1800:1100)));
 speed+=((reduce?0:live?.22+s.bpm/500:0)-speed)*(1-Math.exp(-dt/(live?1200:600)));
 clock+=dt/1000*speed;
 const tr=Math.min(1,(now-swap)/2400),settle=tr<1&&live?1-.35*Math.sin(Math.PI*tr):1;
 const breathe=1;
 /* nothing changing (no music, colours arrived): skip the redraw */
 const idle=!live&&speed<.002&&moved<.5&&Math.abs(echo-1)<.004&&Math.abs(level-.4)<.006&&settle===1;
 if(idle&&drawn){requestAnimationFrame(viz);return;}
 drawn=idle;
 const hz=Math.round(Hh*.66),amp=Hh*.3*level*settle*breathe;
 /* sky and a still sun */
 const sky=cx.createLinearGradient(0,0,0,Hh);sky.addColorStop(0,css(col.tint,1));sky.addColorStop(.55,css(col.deep,1));sky.addColorStop(1,css(col.tint,1));
 cx.fillStyle=sky;cx.fillRect(0,0,W,Hh);
 const RR=Math.max(W,Hh)*.62,sun=cx.createRadialGradient(W/2,hz,0,W/2,hz,RR);
 sun.addColorStop(0,css(col.mid,.26*level*breathe+.06));sun.addColorStop(.4,css(col.mid,.07*level+.02));sun.addColorStop(1,css(col.mid,0));
 cx.fillStyle=sun;cx.fillRect(0,0,W,Hh);
 /* waves above the horizon */
 cx.globalCompositeOperation='screen';
 R.forEach((r,i)=>ribbon(cx,hz,amp,r,i,1,1));
 cx.globalCompositeOperation='source-over';
 /* and their reflection below, in stripes like the logo */
 ox.clearRect(0,0,W,Hh);
 R.forEach((r,i)=>ribbon(ox,hz+2,amp*.45,r,i,-1,.8));
 ox.globalCompositeOperation='destination-in';ox.fillStyle=stripes;ox.fillRect(0,hz,W,Hh-hz);ox.globalCompositeOperation='source-over';
 cx.drawImage(off,0,0,W,Hh);
 cx.fillStyle=css(col.hi,.18+.08*level);cx.fillRect(0,hz,W,1);
 requestAnimationFrame(viz);}
requestAnimationFrame(viz);
}
/* ===== title: letters near the pointer lift a little ===== */
{
const nm=$('.name');let raf=0,px=-1e4,py=-1e4;
const lift=()=>{raf=0;nm.querySelectorAll('.ch').forEach(c=>{const r=c.getBoundingClientRect(),d=Math.hypot(px-(r.left+r.width/2),(py-(r.top+r.height/2))*.6);c.style.setProperty('--lift',Math.max(0,1-d/260).toFixed(3));});};
if(!reduce&&matchMedia('(pointer:fine)').matches){
 addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;if(!raf)raf=requestAnimationFrame(lift);},{passive:true});
 document.documentElement.addEventListener('pointerleave',()=>{px=py=-1e4;if(!raf)raf=requestAnimationFrame(lift);});}
}
/* ===== Now playing: one song, one record, its rhythm drawn large =====
   A full-screen stage. The Spotify player stays visible on top of it (Spotify's terms), everything else steps back. */
{
const ov=$('#np'),foot=$('.npfoot'),cv=$('#npviz'),cx=cv.getContext('2d'),pb=$('#npplay'),tap=$('#nptap');
let W=0,H=0,dpr=1,ang=0,last=0,hit=0,raf=0,key='',back=null;
/* meter style, remembered on this device */
const METERS=['rays','bars','wave','rings'];let meter='rays',waves=[],lastWave=0,lastBeat=0,prevK=0;
try{const m=localStorage.getItem('afterglow-meter');if(METERS.includes(m))meter=m;}catch(e){}
const mbtn2=$('#npmeter');
function meterLbl(){if(!mbtn2)return;mbtn2.dataset.m=meter;mbtn2.querySelector('.mlbl').textContent=txt('m_'+meter);mbtn2.setAttribute('aria-label',txt('meterx').replace('{m}',txt('m_'+meter)));mbtn2.title=txt('meterx').replace('{m}',txt('m_'+meter));}
function setMeter(m){meter=METERS.includes(m)?m:METERS[(METERS.indexOf(meter)+1)%METERS.length];waves=[];try{localStorage.setItem('afterglow-meter',meter);}catch(e){}meterLbl();}
if(mbtn2)mbtn2.addEventListener('click',()=>setMeter());window.meterLbl=meterLbl;meterLbl();
/* full screen: hides the words and buttons so only the record and the meter remain; a move or tap shows the way out */
let zen=false,zenT=0;const zbtn=$('#npzen'),zout=$('#npzenx');
function zenLbl(){if(zbtn){zbtn.setAttribute('aria-label',txt('zen'));zbtn.title=txt('zen');}if(zout)zout.querySelector('span').textContent=txt('zenx');}
function peek(){if(!zen)return;document.documentElement.classList.add('zenpeek');clearTimeout(zenT);zenT=setTimeout(()=>document.documentElement.classList.remove('zenpeek'),2400);}
function setZen(on){if(on===zen)return;zen=on;document.documentElement.classList.toggle('npzen',on);document.documentElement.classList.remove('zenpeek');
 const fe=document.fullscreenElement,de=document.documentElement;
 if(on&&!fe&&de.requestFullscreen)de.requestFullscreen({navigationUI:'hide'}).catch(()=>{});else if(!on&&fe&&document.exitFullscreen)document.exitFullscreen().catch(()=>{});
 if(on){peek();zout&&zout.focus({preventScroll:true});}else zbtn&&zbtn.focus({preventScroll:true});}
zbtn&&zbtn.addEventListener('click',()=>setZen(true));zout&&zout.addEventListener('click',()=>setZen(false));
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&zen)setZen(false);});
['pointermove','pointerdown','keydown'].forEach(ev=>addEventListener(ev,peek,{passive:true}));
window.AGZEN={set:setZen,get on(){return zen;}};window.zenLbl=zenLbl;zenLbl();
const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255];};
const css=(c,a)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
const col={a:[0,0,0],b:[0,0,0],t:[0,0,0]};
const flat=[];A.forEach((a,i)=>a.songs.forEach((x,j)=>flat.push([i,j])));
function fit(){dpr=Math.min(devicePixelRatio||1,2);W=ov.clientWidth;H=ov.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cx.setTransform(dpr,0,0,dpr,0,0);}
function meta(s,on){const LO=window.AGLOCAL;if(LO&&LO.loaded){tap.hidden=true;$('#npt').textContent=LO.name;$('#npa').textContent=LO.t('own');$('#npm').textContent=LO.t('device');on=LO.playing;}
 else{tap.hidden=!(SHARED||!s.bpm);$('#npt').textContent=s.t;$('#npa').textContent=A[active].name;$('#npm').textContent=[bpmT(s),A[active].mood].filter(Boolean).join(' · ');}
 const l=pb.querySelector('[data-i]');l.dataset.i=on?'pause':'play';l.textContent=T[lang][l.dataset.i];pb.setAttribute('aria-pressed',on);
}
function draw(now){raf=requestAnimationFrame(draw);const dt=Math.min(64,now-(last||now));last=now;
 const s=cur(),on=sp.cur===s&&!sp.paused,LO=window.AGLOCAL,k2=s.id+on+lang+s.bpm+(LO&&LO.loaded?LO.name+LO.playing:'');if(k2!==key){key=k2;meta(s,on);}
 const kf=1-Math.exp(-dt/400),tg={a:rgb(s.c[1]),b:rgb(s.c[2]),t:rgb(s.tint)};for(const n in col)for(let i=0;i<3;i++)col[n][i]+=(tg[n][i]-col[n][i])*kf;
 const kk=reduce?0:Math.max(bass.disp[0],bass.disp[1]);hit+=(kk-hit)*(1-Math.exp(-dt/(kk>hit?30:260)));
 if(on&&!reduce)ang+=dt/1000*Math.PI*2*(33.3/60);
 const m=Math.min(W,H),SN=bass.spec.length,N=SN*2;let X=W/2,Y=H*.46,R0=m*.15,L=m*.2;
 /* on phones the player sits in the stage under the top bar, so the record fills the space between it and the title */
 const dk=dock.classList.contains('open')?dock.getBoundingClientRect().bottom:84;
 /* full screen: only the record and the meter, in the middle (below the Spotify player when it shows) */
 if(zen){const top=dock.classList.contains('open')&&!(window.AGLOCAL&&AGLOCAL.loaded)?dk+10:0;Y=top+(H-top)/2;R0=Math.max(30,Math.min(W*.22,(H-top)*.19));L=R0*(W<=760?.85:.95);}
 else if(W<=760&&H>W){const top=dk+14,bot=foot.getBoundingClientRect().top-10,av=Math.max(140,bot-top),rmax=Math.min(av/2,W/2-12);Y=top+av/2;R0=Math.max(30,(rmax-4)/2.2);L=R0;}
 /* phones on their side: title and controls on the left, the record on the right under the player */
 else if(H<=500&&W>H){const top=dk+8,av=Math.max(120,H-top-10),rmax=Math.min(av/2,W*.2);X=W*.74;Y=top+av/2;R0=Math.max(26,(rmax-3)/2.2);L=R0;}
 /* room */
 cx.fillStyle=css(col.t,1);cx.fillRect(0,0,W,H);
 const g=cx.createRadialGradient(X,Y,R0*.5,X,Y,Math.max(W,H)*.75);g.addColorStop(0,css(col.a,.2+.25*hit));g.addColorStop(.45,css(col.a,.05+.06*hit));g.addColorStop(1,css(col.a,0));cx.fillStyle=g;cx.fillRect(0,0,W,H);
 /* the meter, in the style picked with the button at the top: rays, bars, wave or rings */
 const mix=t=>[col.a[0]+(col.b[0]-col.a[0])*t,col.a[1]+(col.b[1]-col.a[1])*t,col.a[2]+(col.b[2]-col.a[2])*t];
 cx.lineCap='round';L*=W<=760?1.1:1.25;const r1=R0*1.2;
 if(meter==='bars'){/* a spectrum running out from both sides of the record, lows closest to it, mirrored up and down */
  const NB=W<=760?16:SN,x0=R0*1.22,x1=Math.min(W/2-14,x0+Math.max(R0*3.2,140)),st=(x1-x0)/NB,bwd=Math.max(2,st*.62),hm=Math.min(L*1.1,H*.2);cx.lineWidth=bwd;
  for(let b=0;b<NB;b++){let v=0,cp=0;const a0=Math.floor(b*SN/NB),a1=Math.max(a0+1,Math.floor((b+1)*SN/NB));for(let j=a0;j<a1;j++){v=Math.max(v,bass.spec[j]);cp=Math.max(cp,bass.cap[j]||0);}
   const c=mix(b/(NB-1)),h=2+v*hm,dx=x0+(b+.5)*st;cx.strokeStyle=css(c,.4+.6*Math.min(1,v*1.4));
   for(const sx of [-1,1]){const x=X+sx*dx;cx.beginPath();cx.moveTo(x,Y-h);cx.lineTo(x,Y+h);cx.stroke();
    if(cp>.05&&!reduce){cx.fillStyle=css(c,.3+.4*cp);const ch=4+cp*hm+bwd;cx.fillRect(x-bwd/2,Y-ch-1.5,bwd,2);cx.fillRect(x-bwd/2,Y+ch-.5,bwd,2);}}}}
 else if(meter==='wave'){/* one soft shape around the record that swells with the sound */
  const pts=[];for(let i=0;i<N;i++){const j=i<SN?i:N-1-i,a=-Math.PI/2+(i+.5)/N*Math.PI*2;pts.push([a,bass.spec[j],bass.cap[j]||0]);}
  const shape=(k,off,amp)=>{cx.beginPath();const P=pts.map(([a,v,cp])=>{const r=r1+off+(k?cp:v)*amp;return [X+Math.cos(a)*r,Y+Math.sin(a)*r];});
   for(let i=0;i<=N;i++){const p=P[i%N],q2=P[(i+1)%N],mx=(p[0]+q2[0])/2,my=(p[1]+q2[1])/2;if(i===0)cx.moveTo(mx,my);else cx.quadraticCurveTo(p[0],p[1],mx,my);}cx.closePath();};
  const gr=cx.createRadialGradient(X,Y,r1*.9,X,Y,r1+L);gr.addColorStop(0,css(col.a,.32));gr.addColorStop(1,css(col.b,.06));
  shape(0,2,L*.8);cx.fillStyle=gr;cx.fill();cx.lineWidth=2;cx.strokeStyle=css(col.a,.85);cx.stroke();
  if(!reduce){shape(1,10,L*.8);cx.lineWidth=1;cx.strokeStyle=css(col.b,.4);cx.stroke();}}
 else if(meter==='rings'){/* each beat sends a ring outwards; dots around the record show the spectrum */
  const LO=window.AGLOCAL,kk2=Math.max(bass.disp[0],bass.disp[1]);
  if(!reduce){const own=LO&&LO.on,fire=own?LO.beat!==lastBeat:(kk2-prevK>.16&&now-lastWave>200);if(own)lastBeat=LO.beat;
   if(fire&&kk2>.08){lastWave=now;waves.push({t:now,a:Math.min(1,.35+kk2)});if(waves.length>8)waves.shift();}}
  prevK=kk2;const life=1400,maxR=Math.max(L*2.6,Math.hypot(W,H)*.32);
  for(let w=waves.length-1;w>=0;w--){const p=(now-waves[w].t)/life;if(p>=1){waves.splice(w,1);continue;}const e=1-Math.pow(1-p,2.2);
   cx.lineWidth=1+5*waves[w].a*(1-p);cx.strokeStyle=css(mix(p),.55*waves[w].a*(1-p));cx.beginPath();cx.arc(X,Y,r1+4+e*maxR,0,Math.PI*2);cx.stroke();}
  for(let i=0;i<N;i++){const j=i<SN?i:N-1-i,v=bass.spec[j],a=-Math.PI/2+(i+.5)/N*Math.PI*2,r=r1+8+v*L*.35;
   cx.fillStyle=css(mix(j/(SN-1)),.3+.7*Math.min(1,v*1.4));cx.beginPath();cx.arc(X+Math.cos(a)*r,Y+Math.sin(a)*r,1.4+v*Math.max(3,R0*.06),0,Math.PI*2);cx.fill();}}
 else{/* rays: lows at the top, mirrored left and right, highs meeting at the bottom */
  const bw=Math.max(3,Math.PI*2*r1/N*.55);cx.lineWidth=bw;
  for(let i=0;i<N;i++){const j=i<SN?i:N-1-i,v=bass.spec[j],a=-Math.PI/2+(i+.5)/N*Math.PI*2,r2=r1+4+v*L,c=mix(j/(SN-1));
   cx.strokeStyle=css(c,.45+.55*Math.min(1,v*1.4));cx.beginPath();cx.moveTo(X+Math.cos(a)*r1,Y+Math.sin(a)*r1);cx.lineTo(X+Math.cos(a)*r2,Y+Math.sin(a)*r2);cx.stroke();
   const cp=bass.cap[j]||0;if(cp>.05&&!reduce){const r3=r1+10+cp*L;cx.fillStyle=css(c,.35+.4*cp);cx.beginPath();cx.arc(X+Math.cos(a)*r3,Y+Math.sin(a)*r3,bw*.42,0,Math.PI*2);cx.fill();}}}
 /* a ring of light that answers each bass hit */
 cx.lineWidth=1.5+5*hit;cx.strokeStyle=css(col.a,.18+.6*hit);cx.beginPath();cx.arc(X,Y,R0*1.08+hit*R0*.04,0,Math.PI*2);cx.stroke();
 /* the record */
 const R=R0*(1+.035*hit);cx.save();cx.translate(X,Y);cx.rotate(ang);
 cx.fillStyle='#121114';cx.beginPath();cx.arc(0,0,R,0,Math.PI*2);cx.fill();
 cx.strokeStyle='rgba(245,245,247,.08)';cx.lineWidth=1;for(let q=0;q<7;q++){cx.beginPath();cx.arc(0,0,R*(.48+q*.07),0,Math.PI*2);cx.stroke();}
 const gl=cx.createConicGradient?cx.createConicGradient(0,0,0):null;if(gl){gl.addColorStop(0,'rgba(255,255,255,0)');gl.addColorStop(.08,'rgba(255,255,255,.12)');gl.addColorStop(.16,'rgba(255,255,255,0)');gl.addColorStop(.5,'rgba(255,255,255,0)');gl.addColorStop(.58,'rgba(255,255,255,.08)');gl.addColorStop(.66,'rgba(255,255,255,0)');gl.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=gl;cx.beginPath();cx.arc(0,0,R,0,Math.PI*2);cx.fill();}
 cx.fillStyle=css(col.a,1);cx.beginPath();cx.arc(0,0,R*.34,0,Math.PI*2);cx.fill();
 cx.fillStyle='rgba(0,0,0,.25)';cx.beginPath();cx.arc(R*.12,0,R*.05,0,Math.PI*2);cx.fill();
 cx.fillStyle='#000';cx.beginPath();cx.arc(0,0,R*.035,0,Math.PI*2);cx.fill();cx.restore();}
/* the player moves up out of the controls' way while the stage is open (compact on phones), and goes back after */
let was=null;
function open(){if(nowOpen)return;back=document.activeElement;nowOpen=true;was={c:corner,m:dock.classList.contains('mini')};document.documentElement.classList.add('npon');if(innerWidth<=760)dock.classList.remove('mini');place('tr');ov.hidden=false;document.documentElement.classList.add('npon');fit();key='';last=0;
 const s=cur();col.a=rgb(s.c[1]);col.b=rgb(s.c[2]);col.t=rgb(s.tint);raf=requestAnimationFrame(draw);void ov.offsetWidth;ov.classList.add('in');$('#npx').focus({preventScroll:true});}
function close(){if(!nowOpen)return;if(zen)setZen(false);nowOpen=false;document.documentElement.classList.remove('npon');if(was){dock.classList.toggle('mini',was.m);place(corner===was.c?was.c:corner);setTimeout(()=>{if(!nowOpen)place(corner);},750);}ov.classList.remove('in');cancelAnimationFrame(raf);
 setTimeout(()=>{if(!nowOpen)ov.hidden=true;},reduce?0:600);if(location.hash==='#playing')history.replaceState(null,'',location.pathname+location.search);if(back&&back.focus)back.focus({preventScroll:true});}
$$('[data-now]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();open();}));
/* phone menu: the header links in one full-screen list */
function menuLbl(){const b=document.getElementById('menubtn');if(b)b.setAttribute('aria-label',txt(b.getAttribute('aria-expanded')==='true'?'menux':'menu'));}
window.menuLbl=menuLbl;menuLbl();
const menu=$('#menu'),mbtn=$('#menubtn'),curt=$('#curtain');let mOpen=false,mT=0;
function setMenu(on){if(on===mOpen)return;mOpen=on;clearTimeout(mT);mbtn.setAttribute('aria-expanded',on);menuLbl();document.documentElement.classList.toggle('menuon',on);
 if(on){menu.hidden=false;lock(true);void menu.offsetWidth;menu.classList.add('in');}
 else{menu.classList.remove('in');lock(false);mT=setTimeout(()=>{if(!mOpen)menu.hidden=true;},reduce?0:500);}}
mbtn.addEventListener('click',()=>setMenu(!mOpen));
addEventListener('keydown',e=>{if(e.key==='Escape'&&mOpen){setMenu(false);mbtn.focus();}});
addEventListener('resize',()=>{if(mOpen&&innerWidth>760)setMenu(false);});
$$('#menu [data-now],#menu [data-own]').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
/* jumping to a section: a curtain rises with the section's name, the page moves behind it, and the curtain lifts away.
   preventDefault also keeps a shared page's #p= link in the address bar */
let jumping=false;
function jump(id,label,num,cover){const go=()=>{if(cover)cover();const el=id==='top'?null:document.getElementById(id);let y=0;for(let e=el;e;e=e.offsetParent)y+=e.offsetTop;scrollTo({top:Math.max(0,y),behavior:'instant'});if(window.ScrollTrigger)ScrollTrigger.update();};
 if(reduce||jumping){go();return;}
 jumping=true;$('#curtw').textContent=label;$('#curtn').textContent=num;curt.hidden=false;void curt.offsetWidth;curt.classList.add('in');
 setTimeout(()=>{go();setTimeout(()=>{curt.classList.add('out');setTimeout(()=>{curt.hidden=true;curt.classList.remove('in','out');jumping=false;},800);},280);},640);}
$$('a[data-jump]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const id=a.getAttribute('href').slice(1),k=a.dataset.i||(a.querySelector('[data-i]')||{}).dataset?.i;
 jump(id,k?txt(k):'Afterglow',a.dataset.n||'',mOpen?()=>setMenu(false):null);}));
$('#npx').addEventListener('click',close);
addEventListener('keydown',e=>{if(e.key==='Escape'&&nowOpen){if(window.AGZEN&&AGZEN.on)AGZEN.set(false);else close();}});
addEventListener('resize',()=>{if(nowOpen)fit();});
const step=d=>{let i=flat.findIndex(([a,b])=>a===active&&b===st[active]);i=(i+d+flat.length)%flat.length;select(flat[i][0],flat[i][1],true);};
$('#npprev').addEventListener('click',()=>step(-1));$('#npnext').addEventListener('click',()=>step(1));
pb.addEventListener('click',()=>{const s=cur();if(sp.ready&&sp.cur===s){if(sp.paused)sp.ctrl.resume();else sp.ctrl.pause();}else playSong(s);});
/* tap along: the median gap between taps gives the tempo, the last tap marks where a beat falls */
let taps=[];
tap.addEventListener('click',()=>{const s=cur(),t=clipTime();if(t==null){playSong(s);return;}const w=performance.now();
 if(taps.length&&w-taps[taps.length-1].w>2000)taps=[];taps.push({w,t});if(taps.length>12)taps.shift();
 tap.classList.remove('hit');void tap.offsetWidth;tap.classList.add('hit');
 if(taps.length>=4){const g=taps.slice(1).map((x,k)=>x.w-taps[k].w).sort((a,b)=>a-b);let bpm=60000/g[g.length>>1];while(bpm<60)bpm*=2;while(bpm>200)bpm/=2;
  s.bpm=Math.round(bpm);const beat=60/s.bpm;s.off=Math.round(((t%beat)+beat)%beat*100)/100;key='';}});
if(location.hash==='#playing')open();
}
})();
