/* Portfolios: anyone can make their own Afterglow and share it as one link.
   The whole portfolio lives in the link itself (after the #), so there is no server, no account and nothing
   stored anywhere: the browser sends the part after # to nobody, not even GitHub Pages.
   Format: "#p=2." + base64url(deflate(JSON)) ("1." without compression) of
   [name, [[artist, mood, [[id, title, bpm, offset, start, style, colour, [notes], album, credit], ...]], ...], bio, accent colour] */
"use strict";
window.AG=(()=>{
const VERSION='1.5.2';/* bump with every release, and add a line to CHANGELOG.md */
/* the typefaces and entrances, taken from the original songs; a song picks one of these */
const STYLES=[
 {n:'Drift',font:'Fraunces,serif',w:300,fx:'drift',it:1,up:0,fs:1.15},
 {n:'Whisper',font:"'Cormorant Garamond',serif",w:300,fx:'blur',it:1,up:0,fs:1.2},
 {n:'Flicker',font:'Cinzel,serif',w:500,fx:'flicker',it:0,up:0,fs:.9},
 {n:'Rise',font:'Syne,sans-serif',w:800,fx:'rise',it:0,up:0,fs:.9},
 {n:'Float',font:"'Instrument Serif',serif",w:400,fx:'drift',it:0,up:0,fs:1.2},
 {n:'Signal',font:"'Space Mono',monospace",w:400,fx:'bars',it:0,up:0,fs:.85},
 {n:'Wave',font:'Caveat,cursive',w:600,fx:'wave',it:0,up:0,fs:1.3},
 {n:'Poster',font:"'Bebas Neue',sans-serif",w:400,fx:'bars',it:0,up:1,fs:1.25,ls:'.04em'},
 {n:'Shake',font:'Anton,sans-serif',w:400,fx:'shake',it:0,up:1,fs:1},
 {n:'Stamp',font:'Unbounded,sans-serif',w:700,fx:'stamp',it:0,up:1,fs:.72},
 {n:'Haze',font:"'DM Serif Display',serif",w:400,fx:'haze',it:1,up:0,fs:1.05},
 {n:'Fall',font:'Fraunces,serif',w:300,fx:'fall',it:1,up:0,fs:1.1},
 {n:'Typewriter',font:"'Special Elite',monospace",w:400,fx:'type',it:0,up:0,fs:.85}];
const LIM={artists:6,songs:6,owner:32,bio:90,artist:40,mood:16,title:80,note:70,album:60,credit:80,notes:3};
const ID=/^[A-Za-z0-9]{22}$/;
/* a Spotify song link or URI to its id; albums and playlists are told apart so the visitor can be told why */
function parseLink(v){v=String(v||'').trim();
 const m=v.match(/(?:open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:embed\/)?|spotify:)(track|album|playlist|artist|episode|show)[/:]([A-Za-z0-9]{22})/);
 if(m)return m[1]==='track'?{id:m[2]}:{other:m[1]};
 if(ID.test(v))return{id:v};return null;}
const clean=(s,n)=>String(s==null?'':s).replace(/[\u0000-\u001f\u007f\u2028\u2029]/g,' ').replace(/\s+/g,' ').trim().slice(0,n);
const num=(v,lo,hi,d)=>{v=Number(v);return Number.isFinite(v)&&v>=lo&&v<=hi?v:d;};
/* colours: one chosen colour, the rest derived from it */
function hsl2hex(h,s,l){const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));
 return '#'+[f(0),f(8),f(4)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('');}
function hex2hsl(hex){const n=parseInt(hex,16),r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;
 let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360;}return[h,s,l];}
function palette(hex){const[h,s]=hex2hsl(hex);const sat=Math.max(.35,s);
 return{c:[hsl2hex(h,Math.min(.55,sat),.09),'#'+hex.toLowerCase(),hsl2hex((h+28)%360,Math.min(1,sat+.1),.86)],tint:hsl2hex(h,Math.min(.4,sat),.05)};}
/* a pleasant default colour from the song id, so every song starts with its own */
function colourFor(id){let x=0;for(const ch of id)x=(x*31+ch.charCodeAt(0))%3600;return hsl2hex(x/10,.8,.7).slice(1);}
/* compact portfolio -> the full song objects the page draws from */
function expand(p){return p[1].map(([name,mood,songs])=>({name,mood,songs:songs.map(r=>{const[id,t,bpm,off,start,f,c,notes,album,by]=r,st=STYLES[f]||STYLES[0],pal=palette(c);
 const xs=(notes||[]).filter(Boolean);const lyr=(xs.length?xs:['♪']).map((x,k)=>({t:k*10,e:k*10+9,x}));
 return Object.assign({id,t,bpm,off,start,album,by:by||'',c:pal.c,tint:pal.tint,lyr,dur:Math.max(10,lyr.length*10)},{font:st.font,w:st.w,fx:st.fx,it:st.it,up:st.up,fs:st.fs,ls:st.ls});})}));}
/* anything read from a link is checked field by field; whatever does not fit is dropped */
function validate(p){if(!Array.isArray(p)||!Array.isArray(p[1]))return null;
 const owner=clean(p[0],LIM.owner);
 const arts=p[1].slice(0,LIM.artists).map(a=>{if(!Array.isArray(a)||!Array.isArray(a[2]))return null;
  const songs=a[2].slice(0,LIM.songs).map(r=>{if(!Array.isArray(r)||!ID.test(r[0]))return null;
   const bpm=Math.round(num(r[2],0,240,0));
   return[r[0],clean(r[1],LIM.title)||'Untitled',bpm>=40?bpm:0,Math.round(num(r[3],0,4,0)*100)/100,Math.round(num(r[4],0,3600,0)),Math.round(num(r[5],0,STYLES.length-1,0)),
    /^[0-9a-f]{6}$/i.test(r[6])?r[6]:colourFor(r[0]),(Array.isArray(r[7])?r[7]:[]).slice(0,LIM.notes).map(x=>clean(x,LIM.note)),clean(r[8],LIM.album),clean(r[9],LIM.credit)];}).filter(Boolean);
  return songs.length?[clean(a[0],LIM.artist)||'Artist',clean(a[1],LIM.mood),songs]:null;}).filter(Boolean);
 return arts.length?[owner,arts,clean(p[2],LIM.bio),/^[0-9a-f]{6}$/i.test(p[3])?p[3]:'b48cff']:null;}
function b64e(str){const b=new TextEncoder().encode(str);let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function b64d(s){const bin=atob(s.replace(/-/g,'+').replace(/_/g,'/'));const b=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)b[i]=bin.charCodeAt(i);return new TextDecoder().decode(b);}
/* links are compressed where the browser can (all current ones), which roughly halves their length */
const bin=b=>{let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');};
const unbin=s=>{const t=atob(s.replace(/-/g,'+').replace(/_/g,'/'));const b=new Uint8Array(t.length);for(let i=0;i<t.length;i++)b[i]=t.charCodeAt(i);return b;};
const pipe=async(bytes,stream)=>new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
async function encode(p){const json=JSON.stringify(p);
 if(window.CompressionStream){try{return '2.'+bin(await pipe(new TextEncoder().encode(json),new CompressionStream('deflate-raw')));}catch(e){}}
 return '1.'+b64e(json);}
async function decode(s){try{if(!s||s.length>60000)return null;
 if(s.startsWith('1.'))return validate(JSON.parse(b64d(s.slice(2))));
 if(s.startsWith('2.')&&window.DecompressionStream){const out=await pipe(unbin(s.slice(2)),new DecompressionStream('deflate-raw'));if(out.length>200000)return null;return validate(JSON.parse(new TextDecoder().decode(out)));}
 return null;}catch(e){return null;}}
const hashCode=h=>{const m=/^#p=([A-Za-z0-9_.-]+)/.exec(h||'');return m?m[1]:null;};
const fromHash=async h=>{const c=hashCode(h);return c?decode(c):null;};
const link=async p=>location.origin+location.pathname+'#p='+(await encode(p));
/* the original page as a compact portfolio, so a visitor can start from it */
function compactFrom(A,owner,bio,accent){return[owner||'',A.map(a=>[a.name,a.mood||'',a.songs.map(s=>{let f=STYLES.findIndex(x=>x.font===s.font&&x.fx===s.fx);if(f<0)f=Math.max(0,STYLES.findIndex(x=>x.font===s.font));
 return[s.id,s.t,s.bpm||0,s.off||0,s.start||0,f,(s.c[1]||'#b48cff').slice(1),(s.lyr||[]).map(l=>l.x).filter(x=>x&&x!=='♪').slice(0,3),s.album||'',s.by||(s.feat?a.name+' ft. '+s.feat:'')];})]),bio||'',accent||'b48cff'];}
return{VERSION,STYLES,LIM,parseLink,clean,expand,validate,encode,decode,hashCode,fromHash,link,compactFrom,colourFor,palette};
})();
