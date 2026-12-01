// Step 5 (living): AC-1/AC-2 on V2 baseline and living candidate, plus regression walkthroughs.
// Usage: node step5-living.mjs <baselineUrl> <candidateUrl> <outDir>
import {chromium} from 'playwright-core';
import {mkdirSync, writeFileSync} from 'node:fs';
const [BASE, CAND, OUT] = process.argv.slice(2); mkdirSync(OUT, {recursive: true});
const b = await chromium.launch({executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const lum = ([r, g, b]) => {const f = c => {c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;}; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b);};
const ratio = (a, c) => {const [x, y] = [lum(a), lum(c)].sort((p, q) => q - p); return (x + .05) / (y + .05);};

async function measure(version, url) {
  const p = await b.newPage({viewport: {width: 768, height: 1024}, deviceScaleFactor: 1, locale: 'en-US'});
  await p.goto(url); await p.waitForSelector('.machine');
  const states = [];
  for (const tag of ['0610', '0640']) {
    if (tag === '0640') { for (let i = 0; i < 2; i++) await p.locator('[data-action=advance][data-minutes="15"]').click(); }
    await p.locator('[data-action=open]').click();
    const rows = await p.evaluate(() => {
      const rgb = s => s.match(/[\d.]+/g).map(Number);
      const bgOf = el => { for (let n = el; n; n = n.parentElement) { const c = rgb(getComputedStyle(n).backgroundColor); if (c.length < 4 || c[3] > 0) return c.slice(0, 3); } return [255, 255, 255]; };
      return [...document.querySelectorAll('nav .machine')].map(m => {
        // candidate: .row-status/.row-handover; V2: status badge in the button, handover badge below
        let labels = [...m.querySelectorAll('.row-status,.row-handover')];
        if (!labels.length) labels = [m.querySelector('.machine-select .badge'), m.querySelector(':scope > div .badge')].filter(Boolean);
        const mr = m.getBoundingClientRect();
        return {machine: m.querySelector('b').textContent, labels: labels.map((l, i) => {
          const cs = getComputedStyle(l), r = l.getBoundingClientRect();
          const visible = [...l.childNodes].filter(n => !(n.classList && n.classList.contains('sr-only'))).map(n => n.textContent).join('').trim();
          return {kind: i === 0 ? 'repair status' : 'handover', text: visible, fg: rgb(cs.color).slice(0, 3), bg: bgOf(l), fontPx: parseFloat(cs.fontSize),
            clipped: l.scrollWidth > l.clientWidth + 1 || r.right > mr.right + 1 || r.left < mr.left - 1, inViewport: r.bottom <= innerHeight};
        })};
      });
    });
    for (const r of rows) for (const l of r.labels) l.contrast = +ratio(l.fg, l.bg).toFixed(3);
    const hOverflow = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    await p.screenshot({path: `${OUT}/${version}-${tag}.png`, clip: {x: 0, y: 0, width: 768, height: 1024}});
    const cdp = await p.context().newCDPSession(p);
    await cdp.send('Emulation.setEmulatedVisionDeficiency', {type: 'achromatopsia'});
    await p.screenshot({path: `${OUT}/${version}-${tag}-achromatopsia.png`, clip: {x: 0, y: 0, width: 768, height: 1024}});
    await cdp.send('Emulation.setEmulatedVisionDeficiency', {type: 'none'});
    states.push({state: tag, hOverflow, rows});
  }
  // Row opens its repair (AC-2 boundary / US5-4)
  await p.locator('[data-action=select][data-machine=p12]').click();
  const opened = await p.evaluate(() => ({title: document.querySelector('h2').innerText.split('\n')[0], next: document.querySelector('.next-action h3')?.innerText}));
  await p.close();
  return {version, url, states, press12RowOpens: opened};
}

async function regression(url) {
  const p = await b.newPage({viewport: {width: 1280, height: 800}, locale: 'en-US'});
  await p.goto(url); await p.waitForSelector('.machine');
  const c = s => p.locator(s).first().click(), u = id => p.selectOption('#user', id), notice = () => p.locator('#notice').textContent();
  const r = {};
  // REQ-01: manual stop on a sensorless press opens with no other field (2 taps from list)
  await u('maya'); await c('[data-action=select][data-machine=p3]'); await c('[data-action=report][data-machine=p3]');
  r.REQ01_manualStop = await p.locator('main').innerText().then(t => t.includes('manual – no sensor'));
  // REQ-03: closing without reason / first good part is refused and lists missing items
  await c('[data-action=close]'); r.REQ03_closeRefused = await notice();
  // REQ-04: note + REQ-05 summary
  await p.fill('#entry-form [name=next]', 'Step5 next action'); await c('#entry-form button.primary');
  r.REQ04_noteSaved = (await notice()) === 'Record updated.';
  r.REQ05_nextActionShown = await p.locator('.next-action h3').innerText();
  // REQ-06/09: release refused while a lock is applied; full cycle then release
  await c('[data-action=lock][data-source=Hydraulic]'); await c('[data-action=zero]');
  await u('sup'); await c('[data-action=release]'); r.REQ06_releaseRefusedWithLock = await notice();
  await u('op'); await p.locator('#good-form button').click(); r.REQ06_goodPartRefusedBeforeRelease = await notice();
  await u('maya'); await c('[data-action=lock][data-source=Electrical]'); await c('[data-action=zero]');
  await p.locator('[data-action=advance][data-minutes="15"]').click();
  await c('[data-action=remove]'); await c('[data-action=remove]');
  await u('sup'); await c('[data-action=release]'); r.REQ06_releaseAfterRemoval = await notice();
  await u('op'); await p.locator('#good-form button').click(); r.REQ02_firstGoodPart = await notice();
  r.REQ02_downtimeFrozen = await p.locator('.duration').innerText();
  await u('maya'); await p.selectOption('#reason-form [name=reason]', 'Hydraulic'); await p.locator('#reason-form button').click();
  await c('[data-action=close]'); r.REQ03_closeAfterComplete = await notice();
  r.REQ08_verificationLabel = await p.locator('.verification-evidence b').innerText();
  // REQ-07: operator cannot acknowledge; current-shift technician can
  await c('[data-action=select][data-machine=m8]'); await u('op'); await c('[data-action=ack]'); r.REQ07_operatorRefused = await notice();
  await u('maya'); await c('[data-action=ack]'); r.REQ07_ackByMaya = await p.locator('.handover .badge').innerText();
  // REQ-09: Press 12 handover refused while Electrical source is unrecorded
  await c('[data-action=select][data-machine=p12]'); await c('[data-action=ack]'); r.REQ09_handoverRefused = await notice();
  await p.close();
  return r;
}

const result = {measuredAt: new Date().toISOString(), viewport: '768x1024 @1x, 100% zoom, Chromium (Chrome)',
  baseline: await measure('v2-baseline', BASE), candidate: await measure('living-candidate', CAND),
  regressionCandidate: await regression(CAND), regressionBaseline: await regression(BASE)};
writeFileSync(`${OUT}/step5-measurements.json`, JSON.stringify(result, null, 2));
await b.close();
for (const v of [result.baseline, result.candidate]) {
  console.log(`== ${v.version}`);
  for (const s of v.states) { console.log(` state ${s.state} hOverflow=${s.hOverflow}`); for (const r of s.rows) for (const l of r.labels) console.log(`  ${r.machine.padEnd(9)} ${l.kind.padEnd(13)} "${l.text}" fg=${l.fg} bg=${l.bg} ${l.fontPx}px ${l.contrast}:1 clipped=${l.clipped} inView=${l.inViewport}`); }
  console.log(' Press 12 opens:', JSON.stringify(v.press12RowOpens));
}
console.log('regression candidate:', JSON.stringify(result.regressionCandidate, null, 1));
console.log('regression baseline :', JSON.stringify(result.regressionBaseline, null, 1));
