/* A stand-in for Spotify's iFrame API in tests: it reports playback every 500 ms like the real player.
   window.__sp.stopSilently() stops it without an event, the way a preview that runs out looks to the page. */
setTimeout(()=>window.onSpotifyIframeApiReady({createController(el,o,cb){const f=document.createElement('iframe');f.style.cssText='width:100%;height:80px;background:#222';el.appendChild(f);let pos=0,paused=true,ls=[],t;
const send=()=>ls.forEach(fn=>fn({data:{position:pos,duration:300000,isPaused:paused}}));
const c={addListener(n,fn){if(n=='playback_update')ls.push(fn)},loadUri(u,v,st){window.__loaded=[u,st];pos=st*1000},
 play(){paused=false;clearInterval(t);t=setInterval(()=>{pos+=500;send();},500)},pause(){paused=true;clearInterval(t);send()},resume(){this.play()},seek(s){pos=s*1000}};
window.__sp={stopSilently(){clearInterval(t);paused=true;}};cb(c);}}),300);
