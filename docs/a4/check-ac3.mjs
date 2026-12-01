import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [frontend, output, revision] = process.argv.slice(2);
if (!frontend || !output || !revision) {
  throw new Error('Usage: node check-ac3.mjs FRONTEND_DIR OUTPUT_DIR REVISION');
}
const playwrightPath = process.env.PLAYWRIGHT_MODULE_PATH;
const { chromium } = await import(playwrightPath ? pathToFileURL(playwrightPath).href : 'playwright');
await mkdir(output, { recursive: true });
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, headless: true });
  const viewport = { width: 768, height: 1024 };
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  const origin = 'http://pressroom.test';
  await page.route(origin + '/**', async (route) => {
    const requestPath = new URL(route.request().url()).pathname;
    const file = requestPath === '/' ? '/index.html' : requestPath;
    if (!/^\/[a-zA-Z0-9_.-]+$/.test(file) || !mime[extname(file)]) {
      await route.fulfill({ status: 404 });
      return;
    }
    const body = await readFile(resolve(frontend, file.slice(1)));
    await route.fulfill({ contentType: mime[extname(file)], body });
  });
  await page.goto(origin);
  const button = (name) => page.getByRole('button', { name, exact: true });
  await button('Open repairs').click();
  const advance = button('+15 min');
  await advance.click();
  await advance.click();
  const clock = await page.locator('.clock strong').innerText();
  if (!clock.includes('06:40')) throw new Error('Expected fixture at 06:40, got ' + clock);

  const rows = page.getByRole('navigation', { name: 'Machines' });
  const readLabel = async (label) => {
    if (!await label.isVisible()) return null;
    return label.evaluate((element) => {
      const copy = element.cloneNode(true);
      copy.querySelectorAll('.sr-only, [aria-hidden="true"], svg').forEach((node) => node.remove());
      return copy.textContent.replace(/\s+/g, ' ').trim();
    });
  };
  const readRow = async (machine) => {
    const row = rows.locator('.machine').filter({ has: page.getByText(machine, { exact: true }) });
    return {
      status: await readLabel(row.locator('.row-status, .status-label, .machine-select > .badge')),
      handover: await readLabel(row.locator('.row-handover, .overdue-label, .ack-state, :scope > div > .badge')),
    };
  };
  const check = async (id, machine, expectedStatus, acknowledged = false) => {
    const actual = await readRow(machine);
    const handoverMatches = acknowledged
      ? /^(?:Handover:\s*)?Acknowledged$/i.test(actual.handover ?? '')
      : /\bHandover overdue\b/i.test(actual.handover ?? '');
    return { id, machine, actual, pass: actual.status === expectedStatus && handoverMatches };
  };

  const checks = [await check('A', 'Molder 8', 'Open'), await check('B', 'Press 12', 'Locked out')];
  await page.screenshot({ path: resolve(output, 'before.png') });

  const user = page.getByLabel('Working as');
  const eligible = await user.locator('option').evaluateAll((options) =>
    options.find((option) => /·\s*Technician\s*·\s*Day\s*$/i.test(option.textContent))?.value);
  if (!eligible) throw new Error('No incoming day technician is available');
  await user.selectOption(eligible);
  await rows.getByRole('button', { name: /Molder 8/ }).click();
  await button('Acknowledge handover').click();

  checks.push(await check('C', 'Molder 8', 'Open', true), await check('D', 'Press 12', 'Locked out'));
  await page.screenshot({ path: resolve(output, 'after.png') });
  const passed = checks.filter((result) => result.pass).length;
  const report = { revision, chromium: browser.version(), viewport, zoom: '100%', clock, checks, passed, total: checks.length };
  const json = JSON.stringify(report, null, 2) + '\n';
  await writeFile(resolve(output, 'result.json'), json);
  process.stdout.write(json);
  process.exitCode = passed === checks.length ? 0 : 1;
} finally {
  await browser?.close();
}
