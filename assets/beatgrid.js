/* Finds the beat grid of a file played from this device. Runs off the page's main thread so the page never stutters.
   Gets three filtered copies of the sound (lows, mids, highs) at 11025 Hz and sends back beat times, how hard
   each beat hits, the drops, and the tempo. Nothing leaves the device. */
"use strict";
const SR=11025,HOP=128,FR=SR/HOP;
function grid(ch,n){
 const F=Math.floor(n/HOP),env=[0,1,2].map(()=>new Float32Array(F)),on=new Float32Array(F),W=HOP*2;
 for(let k=0;k<3;k++){const x=ch[k],e=env[k];for(let i=0;i<F;i++){let a=0;const st=Math.max(0,i*HOP-HOP),en=Math.min(n,st+W);for(let j=st;j<en;j++)a+=x[j]*x[j];e[i]=Math.log(1e-5+Math.sqrt(a/W));}}
 const wt=[1.6,1,.7];for(let i=2;i<F;i++){let v=0;for(let k=0;k<3;k++)v+=wt[k]*Math.max(0,env[k][i]-env[k][i-2]);on[i]=v;}
 /* take away the slow loudness so quiet and loud parts count the same */
 const M=Math.round(FR*.4),ps=new Float64Array(F+1);for(let i=0;i<F;i++)ps[i+1]=ps[i]+on[i];
 let sd=0;for(let i=0;i<F;i++){const a=Math.max(0,i-M),b=Math.min(F,i+M+1);on[i]=Math.max(0,on[i]-(ps[b]-ps[a])/(b-a));sd+=on[i]*on[i];}
 sd=Math.sqrt(sd/F)||1;for(let i=0;i<F;i++)on[i]/=sd;
 /* tempo: how the onset curve repeats, leaning towards common tempos around 120 BPM */
 const lo=Math.floor(FR*60/200),hi=Math.ceil(FR*60/60),ac=new Float32Array(hi+2);
 for(let l=lo;l<=hi+1;l++){let a=0;for(let i=l;i<F;i++)a+=on[i]*on[i-l];ac[l]=a/(F-l);}
 let best=lo,bs=-1;for(let l=lo+1;l<=hi;l++){const bpm=60*FR/l,w=Math.exp(-.5*Math.pow(Math.log2(bpm/120)/.9,2)),sc=ac[l]*w;if(sc>bs&&ac[l]>=ac[l-1]&&ac[l]>=ac[l+1]){bs=sc;best=l;}}
 /* a pulse on every other kick looks out of step: when the beat at double speed is nearly as strong, use that */
 {const h=Math.round(best/2);if(60*FR/(best/2)<=200&&h-1>=lo){const hm=Math.max(ac[h-1],ac[h],ac[h+1]);if(hm>=.8*ac[best]){best=ac[h-1]>ac[h]&&ac[h-1]>=ac[h+1]?h-1:ac[h+1]>ac[h]?h+1:h;}}}
 const y0=ac[best-1],y1=ac[best],y2=ac[best+1],dn=y0-2*y1+y2,p=best+(dn?.5*(y0-y2)/dn:0);
 /* beats: dynamic programming over the onsets, rewarding steps close to one beat apart */
 const sc=new Float32Array(F),bk=new Int32Array(F).fill(-1),pmin=Math.round(p*.5),pmax=Math.round(p*2);
 for(let i=0;i<F;i++){let m=0,mj=-1;for(let j=i-pmax;j<=i-pmin;j++){if(j<0)continue;const d=Math.log((i-j)/p),v=sc[j]-100*d*d;if(mj<0||v>m){m=v;mj=j;}}sc[i]=on[i]+(mj>=0?Math.max(0,m):0);bk[i]=mj>=0&&m>0?mj:-1;}
 let e=F-1,em=-Infinity;for(let i=Math.max(0,F-Math.round(p));i<F;i++)if(sc[i]>em){em=sc[i];e=i;}
 let bf=[];for(let i=e;i>=0;i=bk[i])bf.push(i);bf.reverse();let per=p;
 /* fast grids where every other beat is much weaker are really half as fast: keep the strong ones */
 if(60*FR/p>140&&bf.length>16){const m=[0,0];bf.forEach((f,i)=>{let v=0;for(let j=Math.max(0,f-1);j<=Math.min(F-1,f+3);j++)v=Math.max(v,on[j]*Math.exp(env[0][j]));m[i%2]+=v;});
  const hi2=Math.max(m[0],m[1]),lo2=Math.min(m[0],m[1]);if(hi2>lo2*2){const k=m[0]>=m[1]?0:1;bf=bf.filter((f,i)=>i%2===k);per=p*2;}}
 /* how hard each beat hits, from the lows around it */
 const low=env[0],str=bf.map(f=>{let m=-20;for(let j=Math.max(0,f-2);j<=Math.min(F-1,f+4);j++)m=Math.max(m,low[j]);return m;});
 const sorted=[...str].sort((a,b)=>a-b),q1=sorted[Math.floor(sorted.length*.1)]||0,q9=sorted[Math.floor(sorted.length*.95)]||1;
 const times=new Float32Array(bf.map(f=>f/FR)),amp=new Float32Array(str.map(v=>Math.min(1,Math.max(.35,.35+.65*(v-q1)/Math.max(.01,q9-q1)))));
 /* drops: where the lows over the next four bars jump well above the eight bars before */
 const drops=[],bar=i=>{let a=0,c=0;for(let j=Math.max(0,i);j<Math.min(str.length,i+16);j++){a+=Math.exp(str[j]);c++;}return c?a/c:0;};
 let lastDrop=-99;for(let i=32;i<str.length-16;i+=1){const before=(bar(i-32)+bar(i-16))/2,after=bar(i);if(after>before*1.6&&i-lastDrop>=32){drops.push(times[i]);lastDrop=i;}}
 /* with no clear drops, a shockwave still marks every 32 beats */
 if(drops.length<2)for(let i=32;i<times.length;i+=32)drops.push(times[i]);
 drops.sort((a,b)=>a-b);
 return {times,amp,drops:new Float32Array(drops),bpm:Math.round(60*FR/per)};}
onmessage=e=>{let r=null;try{r=grid(e.data.ch,e.data.n);}catch(err){}postMessage(r);};
