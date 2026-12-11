/* Story image: a page drawn as a 1080×1920 picture for phone stories (Instagram, WhatsApp, Snapchat).
   It is drawn in the browser; on phones it opens the share sheet, elsewhere it downloads. */
"use strict";
window.AGSTORY=(()=>{
const W=1080,H=1920;
const S={en:{title:"{o}'s Afterglow",mine:'My Afterglow',pick:'Choose a look',glow:'Glow',plain:'Paper',record:'Record',close:'Close',songs:'{n} songs on repeat',make:'Make yours',saving:'Drawing your story image…',done:'Story image saved.'},
 nl:{title:'Afterglow van {o}',mine:'Mijn Afterglow',pick:'Kies een stijl',glow:'Gloed',plain:'Papier',record:'Plaat',close:'Sluiten',songs:'{n} nummers op repeat',make:'Maak de jouwe',saving:'Je story-afbeelding wordt gemaakt…',done:'Story-afbeelding opgeslagen.'}};
const L=()=>(window.AGAPP&&AGAPP.lang)||'en',t=(k,o={})=>{let v=(S[L()]||S.en)[k];for(const x in o)v=v.replace('{'+x+'}',o[x]);return v;};
/* a darker shade of a colour, so accent text stays readable on the light Paper look */
const dark=h=>{const n=parseInt(String(h).replace('#',''),16),f=x=>Math.round(x*.45).toString(16).padStart(2,'0');return '#'+f(n>>16&255)+f(n>>8&255)+f(n&255);};
const hex=h=>'#'+String(h||'b48cff').replace('#','');
/* text that does not fit is shortened with an ellipsis */
function fit(cx,s,max){if(cx.measureText(s).width<=max)return s;while(s.length>1&&cx.measureText(s+'…').width>max)s=s.slice(0,-1);return s.trim()+'…';}
function lines(cx,s,max,n){const w=String(s).split(/\s+/),out=[];let cur='';for(const x of w){const tr=cur?cur+' '+x:x;if(cx.measureText(tr).width>max&&cur){out.push(cur);cur=x;}else cur=tr;}if(cur)out.push(cur);
 if(out.length>n){out.length=n;out[n-1]=fit(cx,out[n-1]+'…',max);}return out;}
async function draw(p,style='glow'){
 await Promise.all(['600 120px Inter','500 40px Inter','400 34px Inter','400 30px "Space Mono"'].map(f=>document.fonts&&document.fonts.load(f).catch(()=>{})));
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d');
 const [owner,arts,bio,accent]=p,songs=arts.flatMap(a=>a[2]),ac=hex(accent),pal=AG.palette(String(accent||'b48cff').replace('#',''));
 /* night sky in the page's colour, a sun on the horizon and its striped reflection, like the logo */
 const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,pal.tint);g.addColorStop(.55,pal.c[0]);g.addColorStop(1,'#050506');cx.fillStyle=g;cx.fillRect(0,0,W,H);
 const plain=style==='plain',ink=plain?'#16151a':'#f5f5f7',fade=x=>plain?`rgba(22,21,26,${x})`:`rgba(245,245,247,${x})`;
 if(style==='glow'){
 const hz=1030,sun=cx.createRadialGradient(W/2,hz,0,W/2,hz,820);sun.addColorStop(0,ac+'88');sun.addColorStop(.35,ac+'22');sun.addColorStop(1,ac+'00');cx.fillStyle=sun;cx.fillRect(0,0,W,H);
 cx.save();cx.beginPath();cx.rect(0,0,W,hz);cx.clip();cx.fillStyle=ac;cx.globalAlpha=.9;cx.beginPath();cx.arc(W/2,hz+60,250,0,Math.PI*2);cx.fill();cx.restore();
 cx.globalAlpha=1;for(let k=0;k<9;k++){const y=hz+18+k*26,h=Math.max(3,16-k*1.6);cx.fillStyle=ac;cx.globalAlpha=.75-k*.07;const w=500-k*44;cx.fillRect(W/2-w/2,y,w,h);}cx.globalAlpha=1;
 /* song stripes: one bar per song in its own colour */
 const n=songs.length,gap=10,bw=Math.min(90,(W-160-(n-1)*gap)/n),sx=(W-(n*bw+(n-1)*gap))/2;
 songs.forEach((r,k)=>{cx.fillStyle=hex(r[6]);const h=140+((k*37)%5)*28;const x=sx+k*(bw+gap);cx.beginPath();cx.roundRect(x,hz-120-h,bw,h,bw/2);cx.fill();});
 }else if(plain){cx.fillStyle='#f3efe6';cx.fillRect(0,0,W,H);
  const n=songs.length,gap=8,bw=(W-160-(n-1)*gap)/n;songs.forEach((r,k)=>{cx.fillStyle=hex(r[6]);cx.fillRect(80+k*(bw+gap),720,bw,440);});
  cx.fillStyle=ac;cx.fillRect(80,1190,W-160,6);
 }else{cx.fillStyle='#09090b';cx.fillRect(0,0,W,H);const X=W/2,Y=860,R=370;
  const gl=cx.createRadialGradient(X,Y,R*.6,X,Y,R*1.5);gl.addColorStop(0,ac+'55');gl.addColorStop(1,ac+'00');cx.fillStyle=gl;cx.fillRect(0,0,W,H);
  cx.fillStyle='#111114';cx.beginPath();cx.arc(X,Y,R,0,Math.PI*2);cx.fill();
  const n=songs.length;songs.forEach((r,k)=>{cx.strokeStyle=hex(r[6]);cx.globalAlpha=.85;cx.lineWidth=Math.max(4,200/n-6);cx.beginPath();cx.arc(X,Y,R-20-(k+.5)*(230/n),0,Math.PI*2);cx.stroke();});
  cx.globalAlpha=1;cx.fillStyle=ac;cx.beginPath();cx.arc(X,Y,120,0,Math.PI*2);cx.fill();cx.fillStyle='#09090b';cx.beginPath();cx.arc(X,Y,14,0,Math.PI*2);cx.fill();}
 /* heading */
 cx.fillStyle=ink;cx.textBaseline='alphabetic';
 cx.font='400 30px "Space Mono", monospace';cx.fillStyle=plain?dark(ac):ac;cx.fillText('AFTERGLOW',80,150);
 cx.fillStyle=ink;cx.font='600 112px Inter, sans-serif';
 const head=owner?t('title',{o:owner}):t('mine');lines(cx,head,W-160,2).forEach((s,k)=>cx.fillText(s,80,290+k*118));
 if(bio){cx.font='400 40px Inter, sans-serif';cx.fillStyle=fade(.82);lines(cx,bio,W-160,2).forEach((s,k)=>cx.fillText(s,80,(head.length>14?540:420)+k*52));}
 /* the artists and their songs */
 let y=1310;cx.font='500 30px "Space Mono", monospace';cx.fillStyle=fade(plain?.8:.6);cx.fillText(t('songs',{n:songs.length}).toUpperCase(),80,y);y+=40;
 for(const a of arts){if(y>1700)break;y+=60;cx.font='600 46px Inter, sans-serif';cx.fillStyle=ink;cx.fillText(fit(cx,a[0],W-160),80,y);
  y+=44;cx.font='400 32px Inter, sans-serif';const ss=a[2].map(r=>r[1]).join('  ·  ');
  let x=80;cx.fillStyle=hex(a[2][0][6]);cx.beginPath();cx.arc(x+8,y-11,8,0,Math.PI*2);cx.fill();cx.fillStyle=fade(plain?.85:.72);cx.fillText(fit(cx,ss,W-190),x+30,y);
 }
 /* footer */
 cx.fillStyle=fade(plain?.75:.55);cx.font='400 28px "Space Mono", monospace';cx.fillText(location.host+location.pathname.replace(/index\.html$/,''),80,H-70);
 cx.textAlign='right';cx.fillStyle=plain?dark(ac):ac;cx.fillText(t('make')+' →',W-80,H-70);
 return cv;}
async function save(p,say,style){if(say)say(t('saving'));const cv=await draw(p,style);
 const blob=await new Promise(r=>cv.toBlob(r,'image/png'));const name='afterglow-'+((p[0]||'mine').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'mine')+'.png';
 const file=new File([blob],name,{type:'image/png'});
 if(navigator.canShare&&matchMedia('(pointer:coarse)').matches&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]});if(say)say(t('done'));return;}catch(e){if(e&&e.name==='AbortError')return;}}
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);if(say)say(t('done'));}
/* the page being viewed, as a compact portfolio */
function current(){const A=window.AGAPP;if(!A)return null;return A.SHARED||AG.compactFrom(A.A,A.OWNER,'',getComputedStyle(document.documentElement).getPropertyValue('--song').trim().replace('#','')||'b48cff');}
/* a small window with the three looks side by side */
async function pick(p,say){let box=document.getElementById('stpick');if(box)box.remove();
 box=document.createElement('div');box.id='stpick';box.className='storypick';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',t('pick'));
 box.innerHTML=`<div class="stpickbox"><div class="stpickhead"><b>${t('pick')}</b><button type="button" class="stico" data-x aria-label="${t('close')}">×</button></div><div class="stpicks">${['glow','plain','record'].map(s=>`<button type="button" data-look="${s}"><span class="stpimg"></span><span>${t(s)}</span></button>`).join('')}</div></div>`;
 document.body.appendChild(box);const shut=()=>{box.remove();removeEventListener('keydown',esc);},esc=e=>{if(e.key==='Escape')shut();};addEventListener('keydown',esc);
 box.addEventListener('click',e=>{if(e.target===box||e.target.closest('[data-x]'))return shut();const b=e.target.closest('[data-look]');if(b){shut();save(p,say,b.dataset.look);}});
 box.querySelector('[data-look]').focus();
 for(const b of box.querySelectorAll('[data-look]')){const cv=await draw(p,b.dataset.look);const im=new Image();im.alt='';im.src=cv.toDataURL('image/jpeg',.6);b.querySelector('.stpimg').appendChild(im);}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-story]');if(!b)return;e.preventDefault();const p=current();if(p)pick(p,null);});
return{draw,save,pick,current};
})();
