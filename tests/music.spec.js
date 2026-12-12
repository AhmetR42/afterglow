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
 /* playing Spotify again stops the file */
 await page.click('#sound');
 await expect.poll(()=>page.evaluate(()=>AGLOCAL.on)).toBe(false);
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
