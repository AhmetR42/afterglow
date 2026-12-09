const {defineConfig,devices}=require('@playwright/test');
/* PW_CHROMIUM lets a machine with its own Chromium use that one instead of a downloaded copy */
const launchOptions=process.env.PW_CHROMIUM?{executablePath:process.env.PW_CHROMIUM}:{};
module.exports=defineConfig({
 testDir:'tests',
 timeout:60000,
 fullyParallel:true,
 retries:process.env.CI?1:0,
 reporter:process.env.CI?[['github'],['list']]:'list',
 use:{baseURL:'http://localhost:8766',trace:'off',launchOptions},
 projects:[
  {name:'desktop',use:{...devices['Desktop Chrome'],viewport:{width:1440,height:900}}},
  {name:'phone',use:{...devices['Pixel 7']}}],
 webServer:{command:'python3 -m http.server 8766 2>/dev/null',url:'http://localhost:8766',reuseExistingServer:!process.env.CI}
});
