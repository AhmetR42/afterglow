/* Story image: a page drawn as a 1080×1920 picture for phone stories (Instagram, WhatsApp, Snapchat).
   It is drawn in the browser; on phones it opens the share sheet, elsewhere it downloads. */
"use strict";
window.AGSTORY=(()=>{
const W=1080,H=1920;
const S={en:{title:"{o}'s Afterglow",mine:'My Afterglow',songs:'{n} songs on repeat',make:'Make yours',saving:'Drawing your story image…',done:'Story image saved.'},
 nl:{title:'Afterglow van {o}',mine:'Mijn Afterglow',songs:'{n} nummers op repeat',make:'Maak de jouwe',saving:'Je story-afbeelding wordt gemaakt…',done:'Story-afbeelding opgeslagen.'}};
const L=()=>(window.AGAPP&&AGAPP.lang)||'en',t=(k,o={})=>{let v=(S[L()]||S.en)[k];for(const x in o)v=v.replace('{'+x+'}',o[x]);return v;};
const hex=h=>'#'+String(h||'b48cff').replace('#','');
/* text that does not fit is shortened with an ellipsis */
function fit(cx,s,max){if(cx.measureText(s).width<=max)return s;while(s.length>1&&cx.measureText(s+'…').width>max)s=s.slice(0,-1);return s.trim()+'…';}
function lines(cx,s,max,n){const w=String(s).split(/\s+/),out=[];let cur='';for(const x of w){const tr=cur?cur+' '+x:x;if(cx.measureText(tr).width>max&&cur){out.push(cur);cur=x;}else cur=tr;}if(cur)out.push(cur);
 if(out.length>n){out.length=n;out[n-1]=fit(cx,out[n-1]+'…',max);}return out;}
async function draw(p){
 await Promise.all(['600 120px Inter','500 40px Inter','400 34px Inter','400 30px "Space Mono"'].map(f=>document.fonts&&document.fonts.load(f).catch(()=>{})));
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d');
 const [owner,arts,bio,accent]=p,songs=arts.flatMap(a=>a[2]),ac=hex(accent),pal=AG.palette(String(accent||'b48cff').replace('#',''));
 /* night sky in the page's colour, a sun on the horizon and its striped reflection, like the logo */
 const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,pal.tint);g.addColorStop(.55,pal.c[0]);g.addColorStop(1,'#050506');cx.fillStyle=g;cx.fillRect(0,0,W,H);
 const hz=1030,sun=cx.createRadialGradient(W/2,hz,0,W/2,hz,820);sun.addColorStop(0,ac+'88');sun.addColorStop(.35,ac+'22');sun.addColorStop(1,ac+'00');cx.fillStyle=sun;cx.fillRect(0,0,W,H);
 cx.save();cx.beginPath();cx.rect(0,0,W,hz);cx.clip();cx.fillStyle=ac;cx.globalAlpha=.9;cx.beginPath();cx.arc(W/2,hz+60,250,0,Math.PI*2);cx.fill();cx.restore();
 cx.globalAlpha=1;for(let k=0;k<9;k++){const y=hz+18+k*26,h=Math.max(3,16-k*1.6);cx.fillStyle=ac;cx.globalAlpha=.75-k*.07;const w=500-k*44;cx.fillRect(W/2-w/2,y,w,h);}cx.globalAlpha=1;
 /* song stripes: one bar per song in its own colour */
 const n=songs.length,gap=10,bw=Math.min(90,(W-160-(n-1)*gap)/n),sx=(W-(n*bw+(n-1)*gap))/2;
 songs.forEach((r,k)=>{cx.fillStyle=hex(r[6]);const h=140+((k*37)%5)*28;const x=sx+k*(bw+gap);cx.beginPath();cx.roundRect(x,hz-120-h,bw,h,bw/2);cx.fill();});
 /* heading */
 cx.fillStyle='#f5f5f7';cx.textBaseline='alphabetic';
 cx.font='400 30px "Space Mono", monospace';cx.fillStyle=ac;cx.fillText('AFTERGLOW',80,150);
 cx.fillStyle='#f5f5f7';cx.font='600 112px Inter, sans-serif';
 const head=owner?t('title',{o:owner}):t('mine');lines(cx,head,W-160,2).forEach((s,k)=>cx.fillText(s,80,290+k*118));
 if(bio){cx.font='400 40px Inter, sans-serif';cx.fillStyle='rgba(245,245,247,.82)';lines(cx,bio,W-160,2).forEach((s,k)=>cx.fillText(s,80,(head.length>14?540:420)+k*52));}
 /* the artists and their songs */
 let y=1310;cx.font='500 30px "Space Mono", monospace';cx.fillStyle='rgba(245,245,247,.6)';cx.fillText(t('songs',{n}).toUpperCase(),80,y);y+=40;
 for(const a of arts){if(y>1700)break;y+=60;cx.font='600 46px Inter, sans-serif';cx.fillStyle='#f5f5f7';cx.fillText(fit(cx,a[0],W-160),80,y);
  y+=44;cx.font='400 32px Inter, sans-serif';const ss=a[2].map(r=>r[1]).join('  ·  ');
  let x=80;cx.fillStyle=hex(a[2][0][6]);cx.beginPath();cx.arc(x+8,y-11,8,0,Math.PI*2);cx.fill();cx.fillStyle='rgba(245,245,247,.72)';cx.fillText(fit(cx,ss,W-190),x+30,y);
 }
 /* footer */
 cx.fillStyle='rgba(245,245,247,.55)';cx.font='400 28px "Space Mono", monospace';cx.fillText(location.host+location.pathname.replace(/index\.html$/,''),80,H-70);
 cx.textAlign='right';cx.fillStyle=ac;cx.fillText(t('make')+' →',W-80,H-70);
 return cv;}
async function save(p,say){if(say)say(t('saving'));const cv=await draw(p);
 const blob=await new Promise(r=>cv.toBlob(r,'image/png'));const name='afterglow-'+((p[0]||'mine').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'mine')+'.png';
 const file=new File([blob],name,{type:'image/png'});
 if(navigator.canShare&&matchMedia('(pointer:coarse)').matches&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]});if(say)say(t('done'));return;}catch(e){if(e&&e.name==='AbortError')return;}}
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);if(say)say(t('done'));}
/* the page being viewed, as a compact portfolio */
function current(){const A=window.AGAPP;if(!A)return null;return A.SHARED||AG.compactFrom(A.A,A.OWNER,'',getComputedStyle(document.documentElement).getPropertyValue('--song').trim().replace('#','')||'b48cff');}
document.addEventListener('click',e=>{const b=e.target.closest('[data-story]');if(!b)return;e.preventDefault();const p=current();if(p)save(p,null);});
return{draw,save,current};
})();
