/* Radio: the best part of every song, one after another, in a shuffled order.
   Song moments: a link that opens this page and offers one song from one exact second. */
"use strict";
(()=>{const A=window.AGAPP;if(!A)return;
const S={en:{radio:'Radio',radioon:'Radio on',upnext:'Up next:',next:'next in {s}s',stop:'Stop radio',moment:'Share this moment',copied:'Link copied. Paste it anywhere.',shared:'Someone shared a moment with you:',play:'Play it',close:'Close'},
 nl:{radio:'Radio',radioon:'Radio aan',upnext:'Hierna:',next:'volgende over {s}s',stop:'Radio stoppen',moment:'Deel dit moment',copied:'Link gekopieerd. Plak hem waar je wilt.',shared:'Iemand deelde een moment met je:',play:'Speel af',close:'Sluiten'}};
const t=(k,o={})=>{let v=(S[A.lang]||S.en)[k];for(const x in o)v=v.replace('{'+x+'}',o[x]);return v;};
const esc=A.esc,songs=()=>A.A.flatMap(a=>a.songs.map(s=>({s,a})));
/* ---- small notice at the bottom of the screen */
let toastT;function toast(html,ms=3200){let n=document.getElementById('agtoast');if(!n){n=document.createElement('div');n.id='agtoast';n.className='agtoast';n.setAttribute('role','status');document.body.appendChild(n);}
 n.innerHTML=html;n.classList.add('in');clearTimeout(toastT);if(ms)toastT=setTimeout(()=>n.classList.remove('in'),ms);return n;}
/* ---- radio */
let LEN=30;let order=[],at=-1,on=false;const btns=[...document.querySelectorAll('[data-radio]')];
function label(left){btns.forEach(b=>{b.setAttribute('aria-pressed',on);b.classList.toggle('on',on);const l=b.querySelector('.rlbl');l.textContent=on?t('radioon'):t('radio');
 /* the seconds sit in their own fixed-width badge, so counting down never moves the buttons */
 let c=b.querySelector('.rcount');if(!c){c=document.createElement('span');c.className='rcount';c.setAttribute('aria-hidden','true');b.appendChild(c);}
 c.hidden=!on;c.textContent=on?(left!=null?left+'s':'··'):'';b.title=on&&left!=null?t('next',{s:left}):'';b.setAttribute('aria-label',on?t('stop'):t('radio'));});}
function shuffle(x){for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
function start(len){LEN=len||30;order=shuffle(songs().map(o=>o.s));const c=order.indexOf(A.sp.cur);if(c>0)[order[0],order[c]]=[order[c],order[0]];at=0;on=true;A.playSong(order[0]);label(LEN);}
function stop(){on=false;label();}
function next(){at=(at+1)%order.length;if(at===0)order=shuffle(order);A.playSong(order[at]);}
btns.forEach(b=>b.addEventListener('click',()=>on?stop():start()));
setInterval(()=>{if(!on)return;if(A.sp.cur&&A.sp.cur!==order[at]){stop();return;}/* another song was picked by hand */
 const c=A.clipTime();if(c==null){label();return;}const left=Math.max(0,Math.ceil(LEN-c));label(left);if(c>=LEN-.3||(A.sp.len&&A.sp.pos>=A.sp.len-1.5))next();},400);
label();
/* ---- song moments */
const base=()=>location.href.replace(/[#&]s=[A-Za-z0-9]{22}\.\d+/,'').replace(/#playing$/,'').replace(/#$/,'');
function momentLink(){const s=A.sp.cur;if(!s)return null;const sec=Math.max(0,Math.round(A.sp.pos||s.start||0)),b=base();return b+(b.includes('#p=')?'&':'#')+'s='+s.id+'.'+sec;}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-moment]');if(!b)return;const url=momentLink();if(!url)return;
 if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({url});return;}catch(err){if(err&&err.name==='AbortError')return;}}
 try{await navigator.clipboard.writeText(url);toast(esc(t('copied')));}catch(err){toast(`<input readonly value="${esc(url)}" aria-label="${esc(t('moment'))}">`,8000).querySelector('input').select();}});
/* the moment button keeps its place; it is only switched off while no Spotify song is chosen */
setInterval(()=>{const off=!A.sp.cur||!!(window.AGLOCAL&&AGLOCAL.loaded);document.querySelectorAll('[data-moment]').forEach(b=>{b.hidden=false;b.disabled=off;});const n=document.querySelector('#agtoast.wide.in');if(n&&A.sp.cur)n.classList.remove('in');},500);
const m=/[#&]s=([A-Za-z0-9]{22})\.(\d+)/.exec(location.hash);
if(m){const hit=songs().find(o=>o.s.id===m[1]);if(hit){const sec=Math.min(+m[2],3600),mm=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
 const n=toast(`<span>${esc(t('shared'))} <b>${esc(hit.s.t)}</b> · ${esc(hit.a.name)} · ${mm}</span><button type="button" class="btn" data-go>${esc(t('play'))}</button><button type="button" class="stico" data-x aria-label="${esc(t('close'))}">×</button>`,0);
 n.classList.add('wide');n.querySelector('[data-go]').addEventListener('click',()=>{hit.s.start=sec;A.playSong(hit.s);n.classList.remove('in');});n.querySelector('[data-x]').addEventListener('click',()=>n.classList.remove('in'));}}
/* when a song reaches its end by itself, the next one starts, so the music keeps going (the radio has its own timing) */
let ended=null;
setInterval(()=>{const s=A.sp.cur;if(on||!s||!A.sp.paused||!A.sp.len||A.sp.pos<A.sp.len-1.2||ended===s)return;if(window.AGLOCAL&&AGLOCAL.loaded)return;
 ended=s;const L=songs().map(o=>o.s),nx=L[(L.indexOf(s)+1)%L.length];if(nx&&nx!==s){A.playSong(nx);toast(esc(t('upnext'))+' <b>'+esc(nx.t)+'</b>',2600);}},500);
window.AGRADIO={start,stop,momentLink,get on(){return on;}};})();
