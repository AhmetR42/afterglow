const {test,expect}=require('@playwright/test');
const {open,goTo}=require('./helpers');
const path=require('path');

test('the page moves with the beat while a song plays, and holds still when it stops',async({page})=>{
 await open(page);
 const bt=()=>page.evaluate(()=>+document.querySelector('.name').style.getPropertyValue('--bt')||0);
 expect(await bt()).toBe(0);
 await page.click('#sound');
 /* the beat fades in over three seconds */
 await page.waitForTimeout(3600);
 await expect.poll(bt,{timeout:10000,intervals:[30]}).toBeGreaterThan(.2);
 await page.click('#sound');
 await expect.poll(bt,{timeout:5000}).toBe(0);
});

test('when Spotify stops by itself (a preview runs out), the page stops too',async({page})=>{
 await open(page);
 await page.click('#sound');
 await expect(page.locator('#sound')).toHaveAttribute('aria-pressed','true');
 await page.waitForTimeout(1500);
 await page.evaluate(()=>window.__sp.stopSilently());
 await expect(page.locator('#sound')).toHaveAttribute('aria-pressed','false',{timeout:5000});
});

test('tempo labels stay inside the tempo map',async({page})=>{
 await open(page);
 await goTo(page,'tempo');
 const n=await page.locator('.dot').count();
 for(let i=0;i<n;i++){
  await page.locator('.dot').nth(i).evaluate(d=>d.click());await page.waitForTimeout(120);
  const out=await page.evaluate(()=>{const m=document.getElementById('map').getBoundingClientRect();return [...document.querySelectorAll('.dot .t')].filter(t=>t.offsetWidth).some(t=>{const b=t.getBoundingClientRect();return b.left<m.left||b.right>m.right;});});
  expect(out).toBe(false);}
});

test('song buttons in the open artist card are all inside the card',async({page})=>{
 await open(page);
 const bad=await page.evaluate(()=>{const c=document.querySelector('.col.on'),r=c.getBoundingClientRect();return [...c.querySelectorAll('.chip')].filter(b=>{const x=b.getBoundingClientRect();return x.right>r.right+1||x.left<r.left-1;}).map(b=>b.textContent);});
 expect(bad).toEqual([]);
});

test('your own file plays, drives the page and pauses Spotify',async({page})=>{
 await open(page);
 await page.click('#sound');await page.waitForTimeout(1200);
 const chooser=page.waitForEvent('filechooser');
 await page.evaluate(()=>document.querySelector('[data-own]').click());
 await (await chooser).setFiles(path.join(__dirname,'fixtures','beat.wav'));
 await expect.poll(()=>page.evaluate(()=>AGLOCAL.on),{timeout:5000}).toBe(true);
 await expect.poll(()=>page.evaluate(()=>AGAPP.sp.paused)).toBe(true);
 /* under load frames come late, so keep sampling until a beat is seen instead of a fixed number of samples */
 await expect.poll(()=>page.evaluate(()=>AGLOCAL.bt),{timeout:10000,intervals:[30]}).toBeGreaterThan(.3);
 /* while a file is loaded, the play button controls the file */
 await expect(page.locator('#sound')).toHaveAttribute('aria-pressed','true');
 await page.click('#sound');
 await expect.poll(()=>page.evaluate(()=>[AGLOCAL.on,AGLOCAL.loaded])).toEqual([false,true]);
 await expect(page.locator('#sound')).toHaveAttribute('aria-pressed','false');
 /* Now playing names the file, not a Spotify song */
 await page.evaluate(()=>document.querySelector('[data-now]').click());
 await expect(page.locator('#npt')).toHaveText('beat');
 await page.click('#npplay');
 await expect.poll(()=>page.evaluate(()=>AGLOCAL.on)).toBe(true);
 /* picking a Spotify song stops the file and Now playing shows that song */
 await page.evaluate(()=>AGAPP.playSong(AGAPP.A[1].songs[0]));
 await expect.poll(()=>page.evaluate(()=>AGLOCAL.loaded)).toBe(false);
 await expect.poll(()=>page.evaluate(()=>document.getElementById('npt').textContent===AGAPP.sp.cur.t),{timeout:5000}).toBe(true);
});

test('a file played before is kept and can be played again after a reload',async({page})=>{
 await open(page);
 const chooser=page.waitForEvent('filechooser');
 await page.evaluate(()=>document.querySelector('[data-own]').click());
 await (await chooser).setFiles(path.join(__dirname,'fixtures','beat.wav'));
 await expect.poll(()=>page.evaluate(()=>AGLOCAL.on),{timeout:5000}).toBe(true);
 await page.waitForTimeout(500);
 await open(page,'/index.html');
 await page.evaluate(()=>document.querySelector('[data-own]').click());
 await expect(page.locator('#ownmenu [data-pick]')).toHaveCount(1);
 await page.locator('#ownmenu [data-pick]').click();
 await expect.poll(()=>page.evaluate(()=>AGLOCAL.on),{timeout:5000}).toBe(true);
 await page.evaluate(()=>AGLOCAL.stop());
 await page.evaluate(()=>document.querySelector('[data-own]').click());
 await page.locator('#ownmenu [data-del]').click();
 await expect(page.locator('#ownmenu')).toHaveCount(0);
});

test('the page shows the song the radio is playing',async({page})=>{
 await open(page);
 await page.evaluate(()=>AGRADIO.start(3));
 await expect.poll(()=>page.evaluate(()=>!!AGAPP.sp.cur),{timeout:8000}).toBe(true);
 await page.evaluate(()=>document.querySelector('[data-now]').click());
 await expect.poll(()=>page.evaluate(()=>document.getElementById('npt').textContent===AGAPP.sp.cur.t),{timeout:8000}).toBe(true);
});

test('keyboard: ? shows the shortcuts and the arrow plays a song', async ({ page }) => {
  await open(page);
  await page.locator('body').click({ position: { x: 5, y: 300 } }).catch(() => {});
  await page.keyboard.press('?');
  await expect(page.locator('#keyhelp')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#keyhelp')).toHaveCount(0);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => page.evaluate(() => !!AGAPP.sp.cur)).toBe(true);
});

test('radio plays best parts one after another and stops when a song is picked by hand', async ({ page }) => {
  await open(page);
  await page.evaluate(() => AGRADIO.start(3)); /* 3-second parts keep the test short */
  await expect.poll(() => page.evaluate(() => !!AGAPP.sp.cur && !AGAPP.sp.paused), { timeout: 8000 }).toBe(true);
  const first = await page.evaluate(() => AGAPP.sp.cur.id);
  await expect.poll(() => page.evaluate(() => AGAPP.sp.cur.id), { timeout: 10000 }).not.toBe(first);
  await expect(page.locator('[data-radio]').first()).toHaveAttribute('aria-pressed', 'true');
  await page.evaluate(() => { const L = AGAPP.A.flatMap(a => a.songs); AGAPP.playSong(L.find(s => s !== AGAPP.sp.cur)); });
  await expect.poll(() => page.evaluate(() => AGRADIO.on), { timeout: 5000 }).toBe(false);
});

test('a song moment link offers that song from that second', async ({ page, context }) => {
  await open(page);
  const id = await page.evaluate(() => AGAPP.A[1].songs[0].id);
  await open(page, '/index.html#s=' + id + '.42');
  await expect(page.locator('#agtoast.in')).toBeVisible();
  await page.locator('#agtoast [data-go]').click();
  await expect.poll(() => page.evaluate(() => AGAPP.sp.cur && [AGAPP.sp.cur.id, AGAPP.sp.cur.start]), { timeout: 8000 }).toEqual([id, 42]);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const link = await page.evaluate(() => AGRADIO.momentLink());
  expect(link).toMatch(new RegExp('#s=' + id + '\\.\\d+$'));
});

test('favourites and listening time show up in Your listening', async ({ page }) => {
  await open(page);
  await page.click('#sound');
  await expect.poll(() => page.evaluate(() => !!AGAPP.sp.cur && !AGAPP.sp.paused), { timeout: 8000 }).toBe(true);
  await page.evaluate(() => document.querySelector('[data-now]').click());
  await page.locator('.npfav').click();
  await expect(page.locator('.npfav')).toHaveAttribute('aria-pressed', 'true');
  await page.waitForTimeout(2500);
  await page.evaluate(() => AGSTATS.open());
  await expect(page.locator('#listenbox .lstats')).toBeVisible();
  await expect(page.locator('#listenbox ul.matchsongs li')).toHaveCount(1);
});

test('the browser tab shows the song that plays', async ({ page }) => {
  await open(page);
  await page.click('#sound');
  await expect.poll(() => page.title(), { timeout: 8000 }).toMatch(/^▶ .+ · Afterglow$/);
  await page.click('#sound');
  await expect.poll(() => page.title(), { timeout: 5000 }).not.toMatch(/^▶/);
});

test('when a song ends by itself, the next song starts', async ({ page }) => {
  await open(page);
  await page.click('#sound');
  await expect.poll(() => page.evaluate(() => !!AGAPP.sp.cur && !AGAPP.sp.paused), { timeout: 8000 }).toBe(true);
  const first = await page.evaluate(() => AGAPP.sp.cur.id);
  await page.evaluate(() => AGAPP.sp.ctrl.seek(299.4));
  await expect.poll(() => page.evaluate(() => AGAPP.sp.cur.id), { timeout: 8000 }).not.toBe(first);
  await expect(page.locator('#agtoast.in')).toContainText('Up next');
});

test('on a computer the player does not cover the hero buttons', async ({ page }) => {
  test.skip(page.viewportSize().width <= 760, 'phones keep the player in Now playing');
  await open(page);
  await page.click('#sound');
  await page.waitForTimeout(1500);
  const overlap = await page.evaluate(() => { const a = document.getElementById('dock').getBoundingClientRect(), b = document.querySelector('.btnwrap').getBoundingClientRect();
    return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top; });
  expect(overlap).toBe(false);
});

test('your own file gets a beat grid, and the meter style can be changed and is remembered',async({page})=>{
 await open(page);
 const chooser=page.waitForEvent('filechooser');
 await page.evaluate(()=>document.querySelector('[data-own]').click());
 await (await chooser).setFiles(path.join(__dirname,'fixtures','beat.wav'));
 /* the file is listened to once on this device and the beats come out on a steady grid */
 await expect.poll(()=>page.evaluate(()=>AGLOCAL.bpm),{timeout:15000}).toBeGreaterThan(60);
 const g=await page.evaluate(()=>AGLOCAL.grid);
 expect(g.times.length).toBeGreaterThan(4);
 const gaps=g.times.slice(1).map((t,i)=>t-g.times[i]),mean=gaps.reduce((a,b)=>a+b)/gaps.length;
 expect(Math.max(...gaps.map(x=>Math.abs(x-mean)))).toBeLessThan(.05);
 await expect(page.locator('.ownp .ownl')).toContainText('BPM');
 /* Now playing: four meter styles, cycled with the button or M, kept after a reload */
 await page.evaluate(()=>document.querySelector('[data-now]').click());
 const m=page.locator('#npmeter');
 await expect(m).toHaveAttribute('data-m','rays');
 for(const s of ['bars','wave','rings']){await m.click();await expect(m).toHaveAttribute('data-m',s);await page.waitForTimeout(150);}
 await page.keyboard.press('m');await expect(m).toHaveAttribute('data-m','rays');
 await page.keyboard.press('m');await expect(m).toHaveAttribute('data-m','bars');
 await expect(m).toHaveAttribute('aria-label',/Bars/);
 await page.evaluate(()=>AGLOCAL.stop());
 await open(page,'/index.html');
 await expect(page.locator('#npmeter')).toHaveAttribute('data-m','bars');
 await page.evaluate(()=>document.querySelector('#toggle [data-l=nl]').click());
 await expect(page.locator('#npmeter .mlbl')).toHaveText('Balken');
});

test('the Now playing buttons keep their places when songs change and while the radio counts down',async({page})=>{
 await open(page);
 await page.evaluate(()=>document.querySelector('[data-now]').click());
 await page.waitForTimeout(1500);
 const spots=()=>page.evaluate(()=>[...document.querySelectorAll('.npctl > *')].filter(b=>b.offsetParent).map(b=>{const r=b.getBoundingClientRect();return b.className+'@'+Math.round(r.left)+','+Math.round(r.top)+','+Math.round(r.width);}).join(' '));
 await page.click('#npplay');
 await expect.poll(()=>page.evaluate(()=>!!AGAPP.sp.cur&&!AGAPP.sp.paused),{timeout:8000}).toBe(true);
 await page.waitForTimeout(400);
 const a=await spots();
 await page.click('#npnext');await page.waitForTimeout(150);expect(await spots()).toBe(a);
 await expect.poll(()=>page.evaluate(()=>!AGAPP.sp.paused),{timeout:8000}).toBe(true);
 expect(await spots()).toBe(a);
 /* radio on: one change when it starts, then nothing moves while it counts */
 await page.evaluate(()=>AGRADIO.start(3));
 await expect.poll(()=>page.evaluate(()=>document.querySelector('.npctl [data-radio] .rcount')?.textContent||''),{timeout:8000}).toMatch(/s$/);
 const b=await spots();
 for(let i=0;i<14;i++){await page.waitForTimeout(400);expect(await spots()).toBe(b);}
});

test('your files play one after another, from the list, by dropping them, and from the lock screen',async({page})=>{
 await open(page);
 /* two files dropped on the page are kept and the first one plays */
 const wav=require('fs').readFileSync(path.join(__dirname,'fixtures','beat.wav')).toString('base64');
 const dt=await page.evaluateHandle(b64=>{const bin=Uint8Array.from(atob(b64),c=>c.charCodeAt(0)),d=new DataTransfer();
  d.items.add(new File([bin],'one.wav',{type:'audio/wav'}));d.items.add(new File([bin.slice(0)],'two.wav',{type:'audio/wav'}));return d;},wav);
 await page.dispatchEvent('body','dragenter',{dataTransfer:dt});
 await expect(page.locator('.owndrop.in')).toHaveCount(1);
 await page.dispatchEvent('body','drop',{dataTransfer:dt});
 await expect(page.locator('.owndrop.in')).toHaveCount(0);
 await expect.poll(()=>page.evaluate(()=>[AGLOCAL.on,AGLOCAL.name]),{timeout:8000}).toEqual([true,'one']);
 /* the lock screen knows the file */
 expect(await page.evaluate(()=>navigator.mediaSession.metadata&&navigator.mediaSession.metadata.title)).toBe('one');
 /* next and previous in Now playing move through the files */
 await page.evaluate(()=>document.querySelector('[data-now]').click());
 await page.click('#npnext');
 await expect.poll(()=>page.evaluate(()=>AGLOCAL.name)).toBe('two');
 await expect(page.locator('#npt')).toHaveText('two');
 await page.click('#npprev');
 await expect.poll(()=>page.evaluate(()=>AGLOCAL.name)).toBe('one');
 /* when a file ends, the next one starts by itself */
 await page.click('#npx');
 const bar=await page.locator('.ownp .ownbar').boundingBox();
 await page.mouse.click(bar.x+bar.width*.97,bar.y+bar.height/2);
 await expect.poll(()=>page.evaluate(()=>AGLOCAL.name),{timeout:8000}).toBe('two');
 await page.evaluate(()=>AGLOCAL.stop());
 /* the list offers play all */
 await page.evaluate(()=>document.querySelector('[data-own]').click());
 await page.locator('#ownmenu [data-all]').click();
 await expect.poll(()=>page.evaluate(()=>AGLOCAL.on),{timeout:8000}).toBe(true);
 expect(await page.evaluate(()=>AGLOCAL.queue.length)).toBe(2);
});

test('full screen in Now playing keeps only the record and the meter, and gives a way out',async({page})=>{
 await open(page);
 await page.evaluate(()=>document.querySelector('[data-now]').click());
 await page.click('#npplay');
 await expect.poll(()=>page.evaluate(()=>!AGAPP.sp.paused),{timeout:8000}).toBe(true);
 await page.waitForTimeout(800);
 await page.click('#npzen');
 await expect(page.locator('html')).toHaveClass(/npzen/);
 await page.waitForTimeout(3200);
 /* words and buttons are gone, the Spotify player stays visible */
 expect(await page.evaluate(()=>getComputedStyle(document.querySelector('.np .npfoot')).opacity)).toBe('0');
 await expect(page.locator('#dock')).toBeVisible();
 await page.screenshot({path:'/tmp/agwork/zen-'+(page.viewportSize().width)+'.png'});
 /* a move shows the way out */
 await page.mouse.move(200,200);await page.mouse.move(220,240);
 await expect(page.locator('#npzenx')).toHaveCSS('opacity','1');
 await page.click('#npzenx');
 await expect(page.locator('html')).not.toHaveClass(/npzen/);
 await page.keyboard.press('f');
 await expect(page.locator('html')).toHaveClass(/npzen/);
 await page.keyboard.press('Escape');
 await expect(page.locator('html')).not.toHaveClass(/npzen/);
 await expect(page.locator('#np')).toBeVisible();
});
