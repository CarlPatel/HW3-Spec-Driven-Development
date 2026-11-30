// CR-4 T018: headless Chrome measurement of /v2/ and /candidate/ at 768x1024, 100% zoom.
import {spawn} from 'node:child_process';
// Usage: node docs/cr4-evidence/measure.mjs <base-url> <out-dir> <chrome-profile-dir>  (with `npm start` running)
const [,, base, outDir, profile] = process.argv;
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ['--headless=new', '--remote-debugging-port=9333', `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], {stdio: 'ignore'});
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws;
for (let i = 0; i < 50; i++) { try { const t = await (await fetch('http://127.0.0.1:9333/json')).json(); const p = t.find(x => x.type === 'page'); if (p) { ws = p.webSocketDebuggerUrl; break; } } catch {} await sleep(200); }
const sock = new WebSocket(ws); await new Promise(r => sock.onopen = r);
let id = 0; const pending = new Map();
sock.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } };
const cmd = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); sock.send(JSON.stringify({id: i, method, params})); });
const evalJs = async expr => (await cmd('Runtime.evaluate', {expression: expr, returnByValue: true, awaitPromise: true})).result.result.value;
await cmd('Emulation.setDeviceMetricsOverride', {width: 768, height: 1024, deviceScaleFactor: 1, mobile: false});
const measure = `(()=>{
 const L=c=>{const v=c.match(/\\d+(\\.\\d+)?/g).slice(0,3).map(Number).map(x=>x/255).map(x=>x<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2];};
 const ratio=(a,b)=>{const[x,y]=[L(a),L(b)].sort((p,q)=>q-p);return (x+.05)/(y+.05);};
 const bg=el=>{for(let n=el;n;n=n.parentElement){const c=getComputedStyle(n).backgroundColor;if(!/rgba\\(.*, 0\\)|transparent/.test(c))return c;}return 'rgb(255, 255, 255)';};
 const rows=[...document.querySelectorAll('nav[aria-label=Machines] .machine')].map(r=>{
  const name=r.querySelector('b').textContent;
  const labels=[...r.querySelectorAll('.status-label,.overdue-label,.badge')].map(l=>{const cs=getComputedStyle(l);return {text:l.textContent.trim(),color:cs.color,background:bg(l),fontSize:cs.fontSize,ratio:ratio(cs.color,bg(l)),clipped:l.scrollWidth>l.clientWidth+1}});
  const rect=r.getBoundingClientRect();return {name,labels,inViewport:rect.top>=0&&rect.bottom<=innerHeight,next:r.querySelector('p')?.textContent,overdueRowClass:r.classList.contains('overdue')};});
 return {clock:document.querySelector('.clock strong')?.textContent,scrollWidth:document.documentElement.scrollWidth,innerWidth,rows};})()`;
const results = {};
for (const version of ['v2', 'candidate']) {
  await cmd('Page.enable');
  await cmd('Page.navigate', {url: `${base}/${version}/`}); await sleep(1200);
  await evalJs(`document.querySelector('[data-action=open]').click()`); await sleep(200);
  results[version] = {t0610: JSON.parse(JSON.stringify(await evalJs(measure)))};
  let shot = await cmd('Page.captureScreenshot', {format: 'png'});
  await (await import('node:fs/promises')).writeFile(`${outDir}/${version}-0610.png`, Buffer.from(shot.result.data, 'base64'));
  for (let k = 0; k < 2; k++) { await evalJs(`document.querySelector('[data-action=advance][data-minutes="15"]').click()`); await sleep(200); }
  results[version].t0640 = await evalJs(measure);
  shot = await cmd('Page.captureScreenshot', {format: 'png'});
  await (await import('node:fs/promises')).writeFile(`${outDir}/${version}-0640.png`, Buffer.from(shot.result.data, 'base64'));
  // grayscale (achromatopsia) screenshot at 06:40
  await cmd('Emulation.setEmulatedVisionDeficiency', {type: 'achromatopsia'});
  shot = await cmd('Page.captureScreenshot', {format: 'png'});
  await (await import('node:fs/promises')).writeFile(`${outDir}/${version}-0640-achromatopsia.png`, Buffer.from(shot.result.data, 'base64'));
  await cmd('Emulation.setEmulatedVisionDeficiency', {type: 'none'});
  // row tap opens repair (NC-2)
  results[version].tap = await evalJs(`(()=>{const out={};for(const m of ['m8','p12']){document.querySelector('[data-action=select][data-machine='+m+']').click();out[m]=document.querySelector('h2')?.textContent.trim();}return out;})()`);
}
console.log(JSON.stringify(results, null, 1));
sock.close(); chrome.kill();
