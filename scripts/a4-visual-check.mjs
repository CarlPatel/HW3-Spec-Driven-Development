// REQ-10, FR-028 (A4-CR-4): scripted Chromium measurement of the Open repairs labels on the
// spec §6A fixture at 768 x 1024 CSS px, device scale factor 1, 100% zoom.
//
// Runs on the CANDIDATE only (frontend/). Baseline values come from the group's shared V2
// baseline (the separately deployed v2 branch), not from this script.
// This script supports, but does not replace, the manual AC-1/AC-2 DevTools inspection.
//
// Requirements: Node 22+ (built-in WebSocket) and a local Chrome/Chromium/Edge.
// Usage: node scripts/a4-visual-check.mjs   (set CHROME=<path> to choose the browser)
import http from 'node:http';
import {spawn} from 'node:child_process';
import {readFile, writeFile, mkdir, mkdtemp, rm, access} from 'node:fs/promises';
import {resolve, extname, join, sep} from 'node:path';
import {tmpdir} from 'node:os';
import {setTimeout as sleep} from 'node:timers/promises';

const OUT = resolve('docs/a4-evidence');
const ROOT = resolve('frontend');
const VIEWPORT = {width: 768, height: 1024, deviceScaleFactor: 1, mobile: false};

// ---- static server for frontend/ (avoids build.mjs, whose V1 checksum fails on autocrlf checkouts)
const server = http.createServer(async (req, res) => {
  try {
    let path = resolve(ROOT, '.' + decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (path !== ROOT && !path.startsWith(ROOT + sep)) throw Error();
    if (path === ROOT) path = join(ROOT, 'index.html');
    const type = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css'}[extname(path)] || 'application/octet-stream';
    const body = await readFile(path);
    res.writeHead(200, {'Content-Type': type, 'Cache-Control': 'no-store'}).end(body);
  } catch { if (!res.headersSent) res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const appUrl = `http://127.0.0.1:${server.address().port}/`;

// ---- launch headless Chrome with the DevTools Protocol
const candidates = [process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean);
let chromePath;
for (const c of candidates) { try { await access(c); chromePath = c; break; } catch {} }
if (!chromePath) { server.close(); throw new Error('No Chrome/Chromium found; set CHROME=<path>.'); }
const profile = await mkdtemp(join(tmpdir(), 'a4-visual-'));
const chrome = spawn(chromePath, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--force-device-scale-factor=1',
  `--window-size=${VIEWPORT.width},${VIEWPORT.height}`, 'about:blank'], {stdio: 'ignore'});

let port;
for (let i = 0; i < 100 && !port; i++) {
  try { port = (await readFile(join(profile, 'DevToolsActivePort'), 'utf8')).split('\n')[0].trim(); } catch { await sleep(100); }
}
if (!port) throw new Error('Chrome did not expose a DevTools port.');
const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
const page = targets.find(t => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let seq = 0; const pending = new Map();
ws.onmessage = ev => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
const cdp = (method, params = {}) => new Promise((res, rej) => {
  const id = ++seq; pending.set(id, m => m.error ? rej(new Error(`${method}: ${m.error.message}`)) : res(m.result));
  ws.send(JSON.stringify({id, method, params}));
});
const evaluate = async expression => {
  const r = await cdp('Runtime.evaluate', {expression, awaitPromise: true, returnByValue: true});
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || 'evaluate failed');
  return r.result.value;
};
const shot = async name => {
  const {data} = await cdp('Page.captureScreenshot', {format: 'png', captureBeyondViewport: false});
  await writeFile(join(OUT, name), Buffer.from(data, 'base64')); return name;
};

// ---- WCAG contrast from computed rgb()/rgba() strings
const parse = c => c.match(/[\d.]+/g).map(Number);
const lum = rgb => { const [r, g, b] = rgb.slice(0, 3).map(v => v / 255).map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (fg, bg) => { const [a, b] = [lum(parse(fg)), lum(parse(bg))].sort((x, y) => y - x); return (a + 0.05) / (b + 0.05); };

// In-page measurement of every Open repairs row.
const MEASURE = `(() => {
  const effectiveBg = el => { for (let n = el; n; n = n.parentElement) { const c = getComputedStyle(n).backgroundColor; const a = c.match(/[\\d.]+/g).map(Number); if (a.length < 4 || a[3] > 0) return {color: c, alpha: a.length < 4 ? 1 : a[3], from: n === el ? 'self' : n.className || n.tagName}; } return {color: 'rgb(255, 255, 255)', alpha: 1, from: 'canvas'}; };
  const label = el => { if (!el) return null; const cs = getComputedStyle(el), r = el.getBoundingClientRect(), row = el.closest('.machine').getBoundingClientRect(), bg = effectiveBg(el);
    const sr = el.querySelector('.sr-only');
    return {text: el.textContent.replace(sr ? sr.textContent : '', '').trim(), className: el.className, color: cs.color, background: bg.color, backgroundAlpha: bg.alpha, backgroundFrom: bg.from,
      fontSizePx: parseFloat(cs.fontSize), fontWeight: cs.fontWeight, rect: {left: r.left, right: r.right, top: r.top, bottom: r.bottom},
      clipped: el.scrollWidth > el.clientWidth + 0.5 || el.scrollHeight > el.clientHeight + 0.5 || r.right > row.right + 0.5 || r.left < row.left - 0.5,
      inViewport: r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth}; };
  const rows = [...document.querySelectorAll('nav[aria-label="Machines"] .machine')].map(m => {
    const next = m.querySelector(':scope > p');
    return {machine: m.querySelector('.machine-name b').textContent, rowClass: m.className, status: label(m.querySelector('.row-status')), handover: label(m.querySelector('.row-handover')),
      nextAction: next ? {text: next.textContent, fontSizePx: parseFloat(getComputedStyle(next).fontSize), color: getComputedStyle(next).color, background: effectiveBg(next).color} : null,
      opensRepair: !!m.querySelector('button.machine-select[data-action="select"]')}; });
  return {clock: document.querySelector('.clock strong').textContent, activeTab: document.querySelector('.tabs .active')?.textContent,
    innerWidth, innerHeight, devicePixelRatio, docScrollWidth: document.documentElement.scrollWidth, docClientWidth: document.documentElement.clientWidth,
    horizontalScroll: document.documentElement.scrollWidth > document.documentElement.clientWidth, rows};
})()`;

const report = {generatedAt: new Date().toISOString(), version: 'candidate (frontend/ in this branch)',
  baselineNote: 'Baseline values are not measured here; they come from the group\'s shared V2 baseline (separately deployed v2 branch).',
  browser: (await cdp('Browser.getVersion')).product, viewport: VIEWPORT, zoom: '100%', states: {}, checks: [], screenshots: []};
try {
  await mkdir(OUT, {recursive: true});
  await cdp('Page.enable'); await cdp('Runtime.enable');
  await cdp('Emulation.setDeviceMetricsOverride', VIEWPORT);
  await cdp('Page.navigate', {url: appUrl});
  for (let i = 0; i < 100; i++) { if (await evaluate(`!!document.querySelector('nav[aria-label="Machines"] .machine')`)) break; await sleep(100); }
  await evaluate(`document.querySelector('[data-action="open"]').click()`);
  for (const [key, advance] of [['0610', 0], ['0640', 2]]) {
    for (let i = 0; i < advance; i++) await evaluate(`document.querySelector('[data-action="advance"][data-minutes="15"]').click()`);
    const m = await evaluate(MEASURE);
    for (const row of m.rows) for (const k of ['status', 'handover']) if (row[k]) row[k].contrast = Number(ratio(row[k].color, row[k].background).toFixed(3));
    for (const row of m.rows) if (row.nextAction) row.nextAction.contrast = Number(ratio(row.nextAction.color, row.nextAction.background).toFixed(3));
    report.states[key] = m;
    await cdp('Emulation.setEmulatedVisionDeficiency', {type: 'none'});
    report.screenshots.push(await shot(`open-repairs-${key}.png`));
    await cdp('Emulation.setEmulatedVisionDeficiency', {type: 'achromatopsia'});
    report.screenshots.push(await shot(`open-repairs-${key}-achromatopsia.png`));
    await cdp('Emulation.setEmulatedVisionDeficiency', {type: 'none'});
  }
  // US5-4: tapping the Press 12 row opens the full repair with its next action and handover workflow.
  await evaluate(`document.querySelector('button.machine-select[data-machine="p12"]').click()`);
  report.press12Opened = await evaluate(`({heading: document.querySelector('.page-heading h2').textContent.trim(), nextAction: document.querySelector('.next-action h3')?.textContent,
    acknowledgeButton: [...document.querySelectorAll('button')].some(b => b.textContent === 'Acknowledge handover'), releaseSection: !!document.querySelector('.release')})`);
  report.screenshots.push(await shot('press12-opened-0640.png'));

  // ---- summarised checks against spec FR-028 / AC-1 / AC-2 thresholds (script evidence only)
  const expect = {'0610': {'Molder 8': ['Open', false], 'Press 12': ['Locked out', false]}, '0640': {'Molder 8': ['Open', true], 'Press 12': ['Locked out', true]}};
  for (const [key, m] of Object.entries(report.states)) {
    report.checks.push({state: key, check: 'no horizontal page scroll', pass: !m.horizontalScroll, detail: `${m.docScrollWidth}/${m.docClientWidth}`});
    report.checks.push({state: key, check: 'viewport 768x1024 @1x', pass: m.innerWidth === 768 && m.innerHeight === 1024 && m.devicePixelRatio === 1, detail: `${m.innerWidth}x${m.innerHeight}@${m.devicePixelRatio}`});
    for (const [name, [status, overdue]] of Object.entries(expect[key])) {
      const row = m.rows.find(r => r.machine === name);
      report.checks.push({state: key, check: `${name}: status text "${status}"`, pass: row?.status?.text === status, detail: row?.status?.text});
      report.checks.push({state: key, check: `${name}: overdue cue ${overdue ? 'present' : 'absent'}`, pass: (row?.handover?.text === 'Handover overdue') === overdue, detail: row?.handover?.text});
      report.checks.push({state: key, check: `${name}: both labels in starting viewport`, pass: !!(row?.status?.inViewport && row?.handover?.inViewport)});
      for (const k of ['status', 'handover']) {
        const l = row?.[k]; if (!l) continue;
        report.checks.push({state: key, check: `${name} ${k} "${l.text}": font >= 14px (target 16)`, pass: l.fontSizePx >= 14, detail: `${l.fontSizePx}px`});
        report.checks.push({state: key, check: `${name} ${k} "${l.text}": contrast >= 7:1 (target 8:1)`, pass: l.contrast >= 7, detail: `${l.contrast}:1`});
        report.checks.push({state: key, check: `${name} ${k} "${l.text}": not clipped`, pass: !l.clipped});
      }
      report.checks.push({state: key, check: `${name}: row opens repair`, pass: !!row?.opensRepair});
    }
  }
  report.checks.push({state: '0640', check: 'Press 12 row opens full repair with next action', pass: report.press12Opened.heading.startsWith('Press 12') && !!report.press12Opened.nextAction, detail: report.press12Opened.nextAction});
  report.allScriptChecksPass = report.checks.every(c => c.pass);
  await writeFile(join(OUT, 'visual-check.json'), JSON.stringify(report, null, 2) + '\n');

  const md = ['# A4-CR-4 scripted visual check (candidate only)', '',
    `Generated ${report.generatedAt} by \`node scripts/a4-visual-check.mjs\`. Browser: ${report.browser}. Viewport 768 × 1024 CSS px, DPR 1, zoom 100%.`, '',
    `> ${report.baselineNote}`, '> Script evidence only. AC-1 and AC-2 still require the manual DevTools inspection in spec §6A; AC-3 is the revised browser check (group runner docs/a4/check-ac3.mjs).', '',
    '| State | Machine | Label | Text | Font px | Weight | Text colour | Effective background | Contrast | Clipped | In viewport |', '|---|---|---|---|---|---|---|---|---|---|---|'];
  for (const [key, m] of Object.entries(report.states)) for (const row of m.rows) for (const k of ['status', 'handover']) {
    const l = row[k]; if (l) md.push(`| ${key.slice(0, 2)}:${key.slice(2)} | ${row.machine} | ${k} | ${l.text} | ${l.fontSizePx} | ${l.fontWeight} | ${l.color} | ${l.background} | ${l.contrast}:1 | ${l.clipped ? 'yes' : 'no'} | ${l.inViewport ? 'yes' : 'no'} |`);
  }
  md.push('', `Horizontal page scroll: 06:10 ${report.states['0610'].horizontalScroll ? 'YES' : 'no'}, 06:40 ${report.states['0640'].horizontalScroll ? 'YES' : 'no'}.`,
    `Press 12 opened at 06:40: heading "${report.press12Opened.heading}", next action "${report.press12Opened.nextAction}", acknowledge button ${report.press12Opened.acknowledgeButton ? 'present' : 'absent'}, release section ${report.press12Opened.releaseSection ? 'present' : 'absent'}.`,
    '', `Script checks: ${report.checks.filter(c => c.pass).length}/${report.checks.length} pass.`, '', 'Screenshots: ' + report.screenshots.map(s => `[${s}](${s})`).join(', '), '');
  await writeFile(join(OUT, 'visual-check.md'), md.join('\n'));
  console.log(md.join('\n'));
  if (!report.allScriptChecksPass) { console.error('FAILED checks:', report.checks.filter(c => !c.pass)); process.exitCode = 1; }
} finally {
  ws.close(); chrome.kill(); server.close();
  await sleep(300); await rm(profile, {recursive: true, force: true}).catch(() => {});
}
