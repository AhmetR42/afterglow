/* ===== Studio (beta): make your own Afterglow =====
   Everything is edited in this browser and kept in localStorage until the visitor shares the link.
   The link itself carries the page (see portfolio.js), so nothing is uploaded anywhere. */
"use strict";
(()=>{
const S={
 en:{kick:'Studio',beta:'Beta',title:'Make your own Afterglow',sub:'Your artists, your songs, your colours. It all stays in this browser until you share the link.',close:'Close the studio',
  name:'Your name',bio:'One line about your taste',accent:'Your colour',startq:'How do you want to start?',startfrom:'Start from {o}’s page',startempty:'Start empty',
  artist:'Artist',mood:'Mood, one word',delart:'Remove this artist',find:'Find on Spotify',drag:'Drag to reorder',artup:'Move artist up',addart:'Add an artist',paste:'Paste one or more Spotify song links',addedmany:'Added {n} songs.',addedsome:'Added {n} songs. {m} did not fit: an artist can have up to 6.',add:'Add song',
  play:'Play',pause:'Pause',songtitle:'Song title',nobpm:'no tempo yet',edit:'Edit',done:'Done',up:'Move up',delsong:'Remove this song',
  best:'Best part starts at (m:ss)',tempo:'Tempo (BPM)',tap:'Tap along',colour:'Colour',style:'Typeface and entrance',album:'Album (optional)',credit:'Credit (optional)',creditph:'Artist ft. someone',
  notes:'Three short notes in your own words (no lyrics)',note1:'What it sounds like',note2:'When you play it',note3:'The moment you wait for',
  taphelp:'Or play the song, go to your favourite moment in the player and press Use this moment.',sug:'Suggestions (a guess):',sugplay:'Play the song to see suggestions that fit its length.',s0:'Intro',s1:'First chorus',s2:'Middle',s3:'Last chorus',extra:'More options (optional)',tempohelp:'Tempo is how fast the song goes. Type it and the page moves with the beat. You can look it up by searching the song name with \"BPM\". Leave it empty and the lights simply glow.',pick:'Use this moment',pickplay:'Play the song first, then move to the part you want in the Spotify player.',pickpreview:'Spotify plays a fixed 30-second preview until you sign in at spotify.com in this browser, so a part cannot be picked from it. You can still type the time.',picked:'Best part now starts at {t}.',
  copy:'Copy link',share:'Share',qr:'QR code',story:'Story image',view:'Open my page',copied:'Link copied. Anyone who opens it sees your page.',needsong:'Add at least one song first.',
  badlink:'That is not a Spotify song link. In Spotify, use Share, then Copy song link.',other:'Only song links work here, not {x} links.',dup:'That song is already on your page.',
  removed:'Removed.',undo:'Undo',tapping:'Playing. Now tap along with the beat.',tapped:'Tempo set to {b} BPM.',qrlong:'Your page is too big for a QR code. Share the link instead.',
  qrhelp:'Scan with a phone camera to open your page.',untitled:'Untitled',more:'Up to 6 artists with 6 songs each.',
  legal:'Only add songs that are on Spotify. Your name, line and notes appear on your page for anyone with the link, so keep them in your own words.'},
 nl:{kick:'Studio',beta:'Bèta',title:'Maak je eigen Afterglow',sub:'Jouw artiesten, jouw nummers, jouw kleuren. Alles blijft in deze browser tot je de link deelt.',close:'Sluit de studio',
  name:'Je naam',bio:'Eén regel over je smaak',accent:'Jouw kleur',startq:'Hoe wil je beginnen?',startfrom:'Begin met de pagina van {o}',startempty:'Begin leeg',
  artist:'Artiest',mood:'Sfeer, één woord',delart:'Verwijder deze artiest',find:'Zoek op Spotify',drag:'Sleep om te verplaatsen',artup:'Artiest omhoog',addart:'Artiest toevoegen',paste:'Plak een of meer Spotify-links van nummers',addedmany:'{n} nummers toegevoegd.',addedsome:'{n} nummers toegevoegd. {m} pasten er niet meer bij: een artiest kan er maximaal 6 hebben.',add:'Toevoegen',
  play:'Afspelen',pause:'Pauze',songtitle:'Titel',nobpm:'nog geen tempo',edit:'Bewerk',done:'Klaar',up:'Omhoog',delsong:'Verwijder dit nummer',
  best:'Mooiste stuk begint op (m:ss)',tempo:'Tempo (BPM)',tap:'Tik mee',colour:'Kleur',style:'Lettertype en entree',album:'Album (optioneel)',credit:'Credit (optioneel)',creditph:'Artiest ft. iemand',
  notes:'Drie korte notities in je eigen woorden (geen songteksten)',note1:'Hoe het klinkt',note2:'Wanneer je het draait',note3:'Het moment waar je op wacht',
  taphelp:'Of speel het nummer af, ga in de speler naar je favoriete moment en druk op Gebruik dit moment.',sug:'Voorstellen (een gok):',sugplay:'Speel het nummer af voor voorstellen die bij de lengte passen.',s0:'Intro',s1:'Eerste refrein',s2:'Midden',s3:'Laatste refrein',extra:'Meer opties (optioneel)',tempohelp:'Tempo is hoe snel het nummer gaat. Vul je het in, dan beweegt de pagina mee op de beat. Je vindt het door de titel met \"BPM\" op te zoeken. Laat je het leeg, dan gloeien de lichten gewoon.',pick:'Gebruik dit moment',pickplay:'Speel het nummer eerst af en ga in de Spotify-speler naar het stuk dat je wilt.',pickpreview:'Spotify speelt een vast fragment van 30 seconden tot je in deze browser inlogt op spotify.com, dus daaruit kun je geen stuk kiezen. Je kunt de tijd wel intypen.',picked:'Het mooiste stuk begint nu op {t}.',
  copy:'Kopieer link',share:'Delen',qr:'QR-code',story:'Story-afbeelding',view:'Open mijn pagina',copied:'Link gekopieerd. Iedereen die hem opent, ziet je pagina.',needsong:'Voeg eerst minstens één nummer toe.',
  badlink:'Dat is geen Spotify-link van een nummer. Kies in Spotify Delen en dan Link naar nummer kopiëren.',other:'Alleen links naar nummers werken hier, geen {x}-links.',dup:'Dat nummer staat al op je pagina.',
  removed:'Verwijderd.',undo:'Ongedaan maken',tapping:'Speelt af. Tik nu mee op de beat.',tapped:'Tempo staat op {b} BPM.',qrlong:'Je pagina is te groot voor een QR-code. Deel de link.',
  qrhelp:'Scan met een telefooncamera om je pagina te openen.',untitled:'Zonder titel',more:'Tot 6 artiesten met elk 6 nummers.',
  legal:'Voeg alleen nummers toe die op Spotify staan. Je naam, regel en notities zijn zichtbaar voor iedereen met de link, dus houd ze in je eigen woorden.'}};
const KEY='afterglow-mine',root=document.getElementById('studio');if(!root||!window.AG)return;
const app=()=>window.AGAPP,lang=()=>(app()&&app().lang)||'en',t=(k,o)=>{let v=(S[lang()]||S.en)[k]||'';if(o)for(const x in o)v=v.replace('{'+x+'}',o[x]);return v;};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const {STYLES,LIM}=AG;
/* the draft: same shape as a shared portfolio, except an artist may have no songs yet */
const store={get(){try{const v=JSON.parse(localStorage.getItem(KEY)||'null');return Array.isArray(v)&&Array.isArray(v[1])?v:null;}catch(e){return null;}},set(v){try{localStorage.setItem(KEY,JSON.stringify(v));}catch(e){}}};
let D=store.get(),open=false,back=null,pv=null,openRow='',undo=null,taps=[],saveT=0,msgT=0;
const save=()=>{clearTimeout(saveT);saveT=setTimeout(()=>{store.set(D);match();},250);};
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const secs=v=>{v=String(v).trim();const m=v.match(/^(\d{1,3})(?::([0-5]?\d))?$/);if(!m)return null;return m[2]==null?+m[1]:+m[1]*60+ +m[2];};
const fontOf=f=>{const s=STYLES[f]||STYLES[0];return `font-family:${s.font};font-weight:${s.w};font-style:${s.it?'italic':'normal'}`;};
function say(k,o,act){const el=root.querySelector('#stmsg');if(!el)return;clearTimeout(msgT);el.innerHTML=esc(k?t(k,o):'')+(act?` <button type="button" class="stlink" data-act="${act}">${esc(t(act))}</button>`:'');if(k)msgT=setTimeout(()=>{el.textContent='';},act?8000:5000);}

function songRow(r,i,j){const[id,title,bpm,,start,f,c,notes,album,credit]=r,k=i+'-'+j,isOpen=openRow===k,on=pv&&pv.k===k&&app().sp.cur===pv.song&&!app().sp.paused;
 return `<li class="sts" data-s="${j}" style="--c:#${esc(c)}">
 <div class="stsrow"><button type="button" class="stico stgrip" data-grip aria-label="${esc(t('drag'))}" title="${esc(t('drag'))}">⠿</button><button type="button" class="stplay" data-act="play" aria-label="${esc(on?t('pause'):t('play'))}" aria-pressed="${on}"><span aria-hidden="true">${on?'❚❚':'▶'}</span></button>
  <input class="stt" data-f="title" value="${esc(title)}" maxlength="${LIM.title}" aria-label="${esc(t('songtitle'))}" style="${fontOf(f)}">
  <span class="stbpm">${bpm?bpm+' BPM':''}</span>
  <button type="button" class="stmore" data-act="more" aria-expanded="${isOpen}">${esc(isOpen?t('done'):t('edit'))}</button>
  ${j?`<button type="button" class="stico" data-act="up" aria-label="${esc(t('up'))}">↑</button>`:''}
  <button type="button" class="stico" data-act="delsong" aria-label="${esc(t('delsong'))}">×</button></div>
 <div class="stdet"${isOpen?'':' hidden'}>
  <label class="stbest">${esc(t('best'))}<span class="sttempo"><input data-f="start" value="${mmss(start)}" inputmode="numeric" placeholder="0:50"><button type="button" class="sttap stpick" data-act="pick">${esc(t('pick'))}</button></span></label>
  <div class="stsug" data-sug="${k}">${sugs(k,start)}</div>
  <label>${esc(t('colour'))}<input type="color" data-f="colour" value="#${esc(c)}"></label>
  <details class="stextra"><summary>${esc(t('extra'))}</summary><div class="stdet2">
  <label>${esc(t('style'))}<select data-f="style">${STYLES.map((x,n)=>`<option value="${n}"${n===f?' selected':''}>${esc(x.n)}</option>`).join('')}</select></label>
  <label>${esc(t('tempo'))}<span class="sttempo"><input type="number" min="40" max="220" data-f="bpm" value="${bpm||''}" placeholder="–"></span></label>
  <p class="sthelp">${esc(t('tempohelp'))}</p>
  <label>${esc(t('album'))}<input data-f="album" value="${esc(album)}" maxlength="${LIM.album}"></label>
  <label>${esc(t('credit'))}<input data-f="credit" value="${esc(credit)}" maxlength="${LIM.credit}" placeholder="${esc(t('creditph'))}"></label>
  <fieldset class="stnotes"><legend>${esc(t('notes'))}</legend>${[0,1,2].map(n=>`<input data-f="note" data-k="${n}" value="${esc((notes||[])[n]||'')}" maxlength="${LIM.note}" placeholder="${esc(t('note'+(n+1)))}">`).join('')}</fieldset></div></details></li>`;}
/* suggested best parts: Afterglow may not analyse Spotify audio, so these are guesses from where songs usually peak.
   With the song playing (and signed in) they follow its real length; otherwise typical times are offered */
function sugTimes(k){const A=app(),d=pv&&pv.k===k&&A.sp.cur===pv.song&&!A.sp.preview&&A.sp.dur>40?A.sp.dur:0;
 return {known:!!d,list:(d?[0,.27,.5,.72].map(x=>Math.round(d*x/5)*5):[0,50,95,140]).map((v,n)=>[v,'s'+n])};}
function sugs(k,start){const g=sugTimes(k);return `<span class="sthelp">${esc(t('sug'))}</span><span class="stchips">${g.list.map(([v,l])=>`<button type="button" class="stchip${v===start?' on':''}" data-act="sug" data-v="${v}">${esc(t(l))} <b>${mmss(v)}</b></button>`).join('')}</span><span class="sthelp">${esc(t('taphelp'))}</span>`;}
function artistCard(a,i){const[name,mood,songs]=a;
 return `<article class="sta" data-a="${i}">
 <div class="stahead"><button type="button" class="stico stgrip" data-grip aria-label="${esc(t('drag'))}" title="${esc(t('drag'))}">⠿</button><input class="stname" data-f="aname" value="${esc(name)}" placeholder="${esc(t('artist'))}" aria-label="${esc(t('artist'))}" maxlength="${LIM.artist}">
  <input class="stmood" data-f="amood" value="${esc(mood)}" placeholder="${esc(t('mood'))}" aria-label="${esc(t('mood'))}" maxlength="${LIM.mood}">
  ${i?`<button type="button" class="stico" data-act="artup" aria-label="${esc(t('artup'))}">↑</button>`:''}<button type="button" class="stico" data-act="delart" aria-label="${esc(t('delart'))}">×</button></div>
 <ol class="stsongs">${songs.map((r,j)=>songRow(r,i,j)).join('')}</ol>
 ${songs.length<LIM.songs?`<form class="stadd" data-act="addsong"><input placeholder="${esc(t('paste'))}" aria-label="${esc(t('paste'))}" autocomplete="off" spellcheck="false" inputmode="url"><button class="stbtn">${esc(t('add'))}</button><button type="button" class="stbtn" data-act="find">${esc(t('find'))}</button></form>`:''}</article>`;}
function render(){const A=app(),o=A.OWNER||'Ahmet';
 const body=!D?`<div class="ststart"><p>${esc(t('startq'))}</p><div class="stbtns"><button type="button" class="btn" data-act="startfrom">${esc(t('startfrom',{o}))}</button><button type="button" class="stbtn" data-act="startempty">${esc(t('startempty'))}</button></div></div>`
  :`<section class="stprof"><label>${esc(t('name'))}<input data-f="owner" value="${esc(D[0])}" maxlength="${LIM.owner}" autocomplete="name"></label>
   <label>${esc(t('bio'))}<input data-f="bio" value="${esc(D[2]||'')}" maxlength="${LIM.bio}"></label>
   <label class="stcol">${esc(t('accent'))}<input type="color" data-f="accent" value="#${esc(D[3]||'b48cff')}"></label></section>
   <div class="starts">${D[1].map(artistCard).join('')}</div>
   ${D[1].length<LIM.artists?`<button type="button" class="stbtn stwide" data-act="addart">+ ${esc(t('addart'))}</button>`:''}
   <p class="stfine">${esc(t('more'))} ${esc(t('legal'))}</p>`;
 root.innerHTML=`<div class="stbox" role="dialog" aria-modal="true" aria-labelledby="sth">
 <header class="sthead"><div><p class="kick">${esc(t('kick'))} <span class="beta">${esc(t('beta'))}</span></p><h2 id="sth">${esc(t('title'))}</h2><p class="stsub">${esc(t('sub'))}</p></div>
  <button type="button" class="dx stx" data-act="close" aria-label="${esc(t('close'))}">×</button></header>
 <div class="stbody">${body}</div>
 ${D?`<footer class="stfoot"><p class="stmsg" id="stmsg" aria-live="polite"></p><div class="stbtns"><button type="button" class="stbtn" data-act="story">${esc(t('story'))}</button><button type="button" class="stbtn" data-act="qr">${esc(t('qr'))}</button><button type="button" class="stbtn" data-act="copy">${esc(navigator.share&&matchMedia('(pointer:coarse)').matches?t('share'):t('copy'))}</button><button type="button" class="btn" data-act="view">${esc(t('view'))}</button></div><div class="stqr" id="stqr" hidden></div></footer>`:''}</div>`;}
/* keep focus where it was when the whole studio redraws */
function redraw(){const a=document.activeElement,sel=a&&root.contains(a)&&a.dataset&&a.dataset.f?{f:a.dataset.f,k:a.dataset.k,s:a.closest('[data-s]')?.dataset.s,i:a.closest('[data-a]')?.dataset.a}:null;
 const y=root.querySelector('.stbody')?.scrollTop||0;render();const b=root.querySelector('.stbody');if(b)b.scrollTop=y;
 if(sel){const q=`${sel.i!=null?`[data-a="${sel.i}"] `:''}${sel.s!=null?`[data-s="${sel.s}"] `:''}[data-f="${sel.f}"]${sel.k!=null?`[data-k="${sel.k}"]`:''}`;const el=root.querySelector(q);if(el)el.focus({preventScroll:true});}}
const where=el=>{const a=el.closest('[data-a]'),s=el.closest('[data-s]');return{i:a?+a.dataset.a:-1,j:s?+s.dataset.s:-1};};

/* a song from the draft as the page would play it */
function songOf(i,j){const a=D[1][i],e=AG.expand([D[0],[[a[0]||t('artist'),a[1],[a[2][j]]]]])[0].songs[0];e.artist=a[0];return e;}
async function title(id){try{const r=await fetch('https://open.spotify.com/oembed?url='+encodeURIComponent('https://open.spotify.com/track/'+id),{credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)return null;const j=await r.json();return AG.clean(j.title,LIM.title)||null;}catch(e){return null;}}

root.addEventListener('input',e=>{const el=e.target,f=el.dataset.f;if(!f||!D)return;const{i,j}=where(el),r=j>=0?D[1][i][2][j]:null,v=el.value;
 if(f==='owner')D[0]=v.slice(0,LIM.owner);else if(f==='bio')D[2]=v.slice(0,LIM.bio);else if(f==='accent')D[3]=v.slice(1);
 else if(f==='aname')D[1][i][0]=v;else if(f==='amood')D[1][i][1]=v;
 else if(f==='title')r[1]=v;else if(f==='album')r[8]=v;else if(f==='credit')r[9]=v;
 else if(f==='note'){r[7]=r[7]||[];r[7][+el.dataset.k]=v;}
 else if(f==='colour'){r[6]=v.slice(1);el.closest('.sts').style.setProperty('--c',v);}
 else if(f==='style'){r[5]=+v;el.closest('.sts').querySelector('.stt').setAttribute('style',fontOf(+v));}
 else if(f==='bpm'){const b=Math.round(+v);r[2]=b>=40&&b<=220?b:0;el.closest('.sts').querySelector('.stbpm').textContent=r[2]?r[2]+' BPM':t('nobpm');}
 save();});
root.addEventListener('change',e=>{const el=e.target;if(el.dataset.f!=='start')return;const{i,j}=where(el),s=secs(el.value),r=D[1][i][2][j];if(s!=null&&s<=3600)r[4]=s;el.value=mmss(r[4]);save();});
/* one link or many: copy several songs in Spotify (select them with Ctrl/Cmd or Shift, then Ctrl/Cmd+C) and paste them at once */
function linksIn(v){const ids=[],seen=new Set();for(const m of String(v).matchAll(/(?:track[/:])([A-Za-z0-9]{22})/g))if(!seen.has(m[1])){seen.add(m[1]);ids.push(m[1]);}
 if(!ids.length){const p=AG.parseLink(v);if(p&&p.id)ids.push(p.id);else if(p&&p.other)return{other:p.other};}return{ids};}
async function addLinks(i,v,inp){const a=D[1][i],got=linksIn(v);
 if(got.other){say('other',{x:got.other});return;}if(!got.ids.length){say('badlink');return;}
 const fresh=got.ids.filter(id=>!D[1].some(x=>x[2].some(r=>r[0]===id)));
 if(!fresh.length){say('dup');return;}
 const room=LIM.songs-a[2].length;if(room<=0){say('more');return;}
 const take=fresh.slice(0,room),rows=[];
 for(const id of take){const used=D[1].flatMap(x=>x[2].map(r=>r[5]));let f=0;while(used.includes(f)&&f<STYLES.length-1)f++;
  const row=[id,'…',0,0,50,f,AG.colourFor(id),[],'',''];a[2].push(row);rows.push(row);}
 if(inp)inp.value='';openRow=take.length===1?i+'-'+(a[2].length-1):'';save();redraw();
 await Promise.all(rows.map(async row=>{const tt=await title(row[0]);if(row[1]==='…'){row[1]=tt||t('untitled');}}));save();redraw();
 if(take.length>1||fresh.length>take.length)say(fresh.length>take.length?'addedsome':'addedmany',{n:take.length,m:fresh.length-take.length});
 root.querySelector(`[data-a="${i}"] .stadd input`)?.focus({preventScroll:true});}
root.addEventListener('submit',e=>{e.preventDefault();const form=e.target,inp=form.querySelector('input'),{i}=where(form);addLinks(i,inp.value,inp);});
/* pasting several links adds them straight away */
root.addEventListener('paste',e=>{const inp=e.target;if(!inp.closest||!inp.closest('.stadd'))return;const v=(e.clipboardData||window.clipboardData)?.getData('text')||'';
 if(linksIn(v).ids?.length>1){e.preventDefault();addLinks(where(inp).i,v,inp);}});
/* drag an artist card by its grip to change the order */
root.addEventListener('pointerdown',e=>{const g=e.target.closest('[data-grip]');if(!g)return;e.preventDefault();
 const song=!!g.closest('.sts'),sel=song?':scope>.sts':':scope>.sta',key=song?'s':'a',card=g.closest(song?'.sts':'.sta'),list=card.parentNode,ai=+card.closest('.sta').dataset.a;card.classList.add('drag');
 const move=ev=>{const others=[...list.querySelectorAll(sel)].filter(o=>o!==card);if(!others.length)return;const before=others.filter(o=>{const r=o.getBoundingClientRect();return r.top+r.height/2<ev.clientY;}).length;
  const ref=others[before]||null;const at=ref||others[others.length-1].nextElementSibling;if(card.nextElementSibling!==at)list.insertBefore(card,at);
  const sc=root.querySelector('.stbody')||list.closest('[class*="stbox"]');if(sc){const r=sc.getBoundingClientRect();if(ev.clientY<r.top+60)sc.scrollTop-=12;else if(ev.clientY>r.bottom-60)sc.scrollTop+=12;}};
 const up=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);card.classList.remove('drag');const order=[...list.querySelectorAll(sel)].map(o=>+o.dataset[key]);
  if(order.some((v,k)=>v!==k)){if(song){const L=D[1][ai][2];D[1][ai][2]=order.map(k=>L[k]);}else D[1]=order.map(k=>D[1][k]);openRow='';pv=null;save();}redraw();};
 addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up);});
root.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b||b.tagName==='FORM')return;const act=b.dataset.act,{i,j}=where(b),A=app();
 if(act==='close')return close();
 if(act==='startfrom'){D=A.SHARED?JSON.parse(JSON.stringify(A.SHARED)):AG.compactFrom(window.AFTERGLOW_SONGS,'','','b48cff');if(!A.SHARED)D[0]='';save();return redraw();}
 if(act==='startempty'){D=['',[['','',[]]],'','b48cff'];save();redraw();root.querySelector('[data-f="owner"]')?.focus();return;}
 if(act==='addart'){D[1].push(['','',[]]);save();redraw();root.querySelector(`[data-a="${D[1].length-1}"] .stname`)?.focus();return;}
 if(act==='delart'){undo=JSON.stringify(D);D[1].splice(i,1);if(!D[1].length)D[1].push(['','',[]]);openRow='';save();redraw();return say('removed',null,'undo');}
 if(act==='delsong'){undo=JSON.stringify(D);D[1][i][2].splice(j,1);openRow='';save();redraw();return say('removed',null,'undo');}
 if(act==='undo'){if(undo){D=JSON.parse(undo);undo=null;save();redraw();}return;}
 /* searching needs no account here: Spotify's own search opens, and its Share link is pasted back */
 if(act==='find'){const inp=b.closest('.stadd').querySelector('input'),v=inp.value.trim(),q=(v&&!/spotify\.com|spotify:/.test(v)?v:D[1][i][0]||'').trim();window.open('https://open.spotify.com/search/'+encodeURIComponent(q),'_blank','noopener');inp.focus();return;}
 if(act==='artup'){const a=D[1];[a[i-1],a[i]]=[a[i],a[i-1]];openRow='';save();return redraw();}
 if(act==='up'){const s=D[1][i][2];[s[j-1],s[j]]=[s[j],s[j-1]];openRow='';save();return redraw();}
 if(act==='more'){openRow=openRow===i+'-'+j?'':i+'-'+j;return redraw();}
 if(act==='play'){const k=i+'-'+j;if(pv&&pv.k===k&&A.sp.cur===pv.song){if(A.sp.paused)A.sp.ctrl.resume();else A.sp.ctrl.pause();}else{pv={k,song:songOf(i,j)};A.playSong(pv.song);}taps=[];setTimeout(redraw,400);return;}
 if(act==='tap'){const k=i+'-'+j,r=D[1][i][2][j];if(!(pv&&pv.k===k&&A.sp.cur===pv.song)){pv={k,song:songOf(i,j)};A.playSong(pv.song);taps=[];say('tapping');setTimeout(redraw,400);return;}
  const tc=A.clipTime();if(tc==null){A.sp.ctrl&&A.sp.ctrl.resume();say('tapping');return;}
  const w=performance.now();if(taps.length&&w-taps[taps.length-1].w>2000)taps=[];taps.push({w,t:tc});if(taps.length>12)taps.shift();
  b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit');
  if(taps.length>=4){const g=taps.slice(1).map((x,n)=>x.w-taps[n].w).sort((a,c)=>a-c);let bpm=60000/g[g.length>>1];while(bpm<60)bpm*=2;while(bpm>200)bpm/=2;
   r[2]=Math.round(bpm);const beat=60/r[2];r[3]=Math.round(((tc%beat)+beat)%beat*100)/100;pv.song.bpm=r[2];pv.song.off=r[3];
   const li=b.closest('.sts');li.querySelector('[data-f="bpm"]').value=r[2];li.querySelector('.stbpm').textContent=r[2]+' BPM';say('tapped',{b:r[2]});save();}
  return;}
 if(act==='sug'){const k=i+'-'+j,r=D[1][i][2][j],v=+b.dataset.v;r[4]=v;b.closest('.sts').querySelector('[data-f="start"]').value=mmss(v);b.parentNode.querySelectorAll('.stchip').forEach(x=>x.classList.toggle('on',x===b));
  if(pv&&pv.k===k&&A.sp.cur===pv.song){pv.song.start=v;if(!A.sp.preview)A.sp.ctrl.seek(v);}else{pv={k,song:songOf(i,j)};A.playSong(pv.song);setTimeout(redraw,400);}save();return;}
 if(act==='pick'){const k=i+'-'+j,r=D[1][i][2][j];if(!(pv&&pv.k===k&&A.sp.cur===pv.song)){say('pickplay');return;}if(A.sp.preview){say('pickpreview');return;}
  const pos=Math.max(0,Math.round(A.sp.pos+(A.sp.paused?0:(performance.now()-A.sp.stamp)/1000)));r[4]=pos;pv.song.start=pos;
  b.closest('.sts').querySelector('[data-f="start"]').value=mmss(pos);b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit');say('picked',{t:mmss(pos)});save();return;}
 if(act==='story'){const p=AG.validate(JSON.parse(JSON.stringify(D)));if(!p){say('needsong');return;}if(window.AGSTORY)AGSTORY.pick(p,k=>{root.querySelector('#stmsg').textContent=k;});return;}
 if(act==='copy'||act==='view'||act==='qr'){const p=AG.validate(JSON.parse(JSON.stringify(D)));if(!p){say('needsong');return;}const url=await AG.link(p);
  if(act==='view'){store.set(D);location.href=url;location.reload();return;}
  if(act==='copy'){if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:(p[0]||'My')+' · Afterglow',url});return;}catch(err){if(err&&err.name==='AbortError')return;}}
   try{await navigator.clipboard.writeText(url);say('copied');}catch(err){const q=root.querySelector('#stqr');q.hidden=false;q.innerHTML=`<input class="stlinkbox" readonly value="${esc(url)}">`;q.querySelector('input').select();}return;}
  const q=root.querySelector('#stqr');if(!q.hidden&&q.querySelector('svg')){q.hidden=true;return;}
  await qrLib();try{const qr=window.qrcode(0,'L');qr.addData(url);qr.make();q.innerHTML=qr.createSvgTag({cellSize:3,margin:3,scalable:true})+`<p>${esc(t('qrhelp'))}</p>`;q.hidden=false;}catch(err){say('qrlong');}}});
let qrP=null;const qrLib=()=>qrP||(qrP=new Promise(res=>{const s=document.createElement('script');s.src='assets/vendor/qrcode.js';s.onload=res;s.onerror=res;document.head.appendChild(s);}));
addEventListener('keydown',e=>{if(e.key==='Escape'&&open)close();});

function openStudio(){const A=app();if(!A||open)return;open=true;back=document.activeElement;render();root.hidden=false;document.documentElement.classList.add('ston');A.park&&A.park();
 requestAnimationFrame(()=>root.classList.add('in'));(root.querySelector('.stbody input,.ststart button')||root.querySelector('.stx')).focus({preventScroll:true});}
function close(){if(!open)return;open=false;root.classList.remove('in');document.documentElement.classList.remove('ston');app().unpark&&app().unpark();store.set(D||null);if(!D)try{localStorage.removeItem(KEY);}catch(e){}
 setTimeout(()=>{if(!open)root.hidden=true;},400);if(location.hash==='#studio')history.replaceState(null,'',location.pathname+location.search);if(back&&back.focus)back.focus({preventScroll:true});match();}
/* keep the play buttons honest while the studio is open, and leave room for the player above the studio on small screens */
setInterval(()=>{if(!open)return;const A=app(),dk=document.getElementById('dock');root.style.setProperty('--dockh',dk&&dk.classList.contains('open')?Math.round(dk.getBoundingClientRect().bottom+8)+'px':'0px');
 root.querySelectorAll('.stsug').forEach(el=>{const k=el.dataset.sug,g=sugTimes(k),key=g.list.map(x=>x[0]).join();if(el.dataset.key!==key){const[i,j]=k.split('-').map(Number),r=D&&D[1][i]&&D[1][i][2][j];if(!r)return;el.dataset.key=key;if(g.known&&r[4]===50&&pv&&pv.k===k){r[4]=g.list[1][0];pv.song.start=r[4];const inp=el.closest('.sts').querySelector('[data-f="start"]');if(inp&&document.activeElement!==inp)inp.value=mmss(r[4]);save();}el.innerHTML=sugs(k,r[4]);}});
 root.querySelectorAll('.stplay').forEach(b=>{const{i,j}=where(b),k=i+'-'+j,on=!!(pv&&pv.k===k&&A.sp.cur===pv.song&&!A.sp.paused);if(b.getAttribute('aria-pressed')!==String(on)){b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?t('pause'):t('play'));b.firstElementChild.textContent=on?'❚❚':'▶';}});},400);

/* taste match: the page being viewed against the one this visitor made in the studio */
function match(){const A=app(),box=document.getElementById('match'),chip=document.getElementById('mbmatch');if(!A||!box)return;
 const mine=D&&AG.validate(JSON.parse(JSON.stringify(D)));const theirs=A.SHARED||AG.compactFrom(A.A,A.OWNER);
 if(!mine||JSON.stringify(mine[1])===JSON.stringify(theirs[1])){box.hidden=true;if(chip)chip.hidden=true;return;}
 const norm=s=>String(s).toLowerCase().replace(/^the\s+/,'').replace(/[^\p{L}\p{N}]+/gu,'');
 const ma=new Map(mine[1].map(a=>[norm(a[0]),a[0]])),ta=theirs[1].map(a=>a[0]),both=ta.filter(n=>ma.has(norm(n)));
 const ms=new Set(mine[1].flatMap(a=>a[2].map(r=>r[0]))),tsongs=theirs[1].flatMap(a=>a[2]),same=tsongs.filter(r=>ms.has(r[0]));
 const na=mine[1].length+theirs[1].length,ns=ms.size+tsongs.length,p=Math.round(100*(.65*(2*both.length/na)+.35*(2*same.length/ns)));
 box.innerHTML=`<p class="mtop"><b>${esc(A.txt('match',p))}</b></p>${both.length?`<p>${esc(A.txt('matchboth'))}: ${both.map(esc).join(', ')}</p>`:`<p>${esc(A.txt('matchnone'))}</p>`}${same.length?`<p>${esc(A.txt('matchsongs'))}: ${same.map(r=>esc(r[1])).join(', ')}</p>`:''}<p class="mfine">${esc(A.txt('matchyou'))}</p>`;
 box.style.setProperty('--m',p+'%');box.hidden=false;if(chip){chip.textContent=A.txt('match',p);chip.hidden=false;}}
/* wait for the page to finish building (it may be decoding a shared link) */
(function ready(){const A=app();if(!A){setTimeout(ready,60);return;}
 document.querySelectorAll('[data-studio]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();openStudio();}));
 document.querySelectorAll('#toggle button').forEach(b=>b.addEventListener('click',()=>{if(open)redraw();match();}));
 match();if(location.hash==='#studio')openStudio();})();
})();
