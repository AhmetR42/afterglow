const fs=require('fs'),path=require('path');
const stub=fs.readFileSync(path.join(__dirname,'fixtures','spotify-stub.js'),'utf8');
/* every test runs without the network: Spotify's player is replaced by a stub, song titles come from a fake oEmbed */
async function open(page,url='/'){
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/open.spotify.com/embed/**',r=>r.abort()); /* routes added later win, so the catch-all goes first */
 await page.route('**/embed/iframe-api/v1',r=>r.fulfill({status:200,contentType:'text/javascript',body:stub}));
 await page.route('**/open.spotify.com/oembed**',r=>{const id=(new URL(r.request().url()).searchParams.get('url')||'').split('/').pop();
  return r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({title:'Song '+id.slice(0,4)})});});
 await page.goto(url);
 /* the intro hands the page over when the header is in place */
 await page.waitForFunction(()=>!document.documentElement.classList.contains('locked'),null,{timeout:15000});
 await page.waitForTimeout(400);
 return errors;}
const isPhone=page=>page.viewportSize().width<=760;
/* the y of a section's top edge relative to the viewport */
const topOf=(page,id)=>page.evaluate(id=>Math.round(document.getElementById(id).getBoundingClientRect().top),id);
async function goTo(page,id){
 if(isPhone(page)){await page.click('#menubtn');await page.locator('#menu a[href="#'+id+'"]').click();}
 else await page.locator('nav a[href="#'+id+'"]').click();
 await page.waitForFunction(()=>document.getElementById('curtain').hidden,null,{timeout:5000});}
module.exports={open,isPhone,topOf,goTo};
