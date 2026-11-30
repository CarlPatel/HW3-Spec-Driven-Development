// A4-CR-4 (specs/004-cr4-status-legibility): FR-028–FR-030, REQ-05/REQ-07.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as D from '../frontend/domain.js';

// Shared fixture: fresh seeded session at 06:10; Molder 8 Open, Press 12 Locked out.
function fixture() {
  const s = D.createState();
  return {s, m8: D.openFor(s, 'm8'), p12: D.openFor(s, 'p12')};
}
const advance15 = s => D.advanceClock(s, s.now + 15 * 60000);

// WCAG 2.x relative-luminance contrast, unrounded.
function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
const css = readFileSync(new URL('../frontend/styles.css', import.meta.url), 'utf8');
function cssVar(name) {
  const root = css.match(/:root\{([^}]*)\}/)[1];
  const m = root.match(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})`));
  assert.ok(m, `missing ${name} in :root`);
  return m[1];
}
function fontSizePx(selector) {
  // Last top-level rule whose selector list names `selector` exactly and declares font-size wins.
  const sizes = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter(([, sel, body]) => sel.split(',').map(x => x.trim()).includes(selector) && /font-size:/.test(body))
    .map(([, , body]) => Number(body.match(/font-size:\s*(\d+(?:\.\d+)?)px/)[1]));
  assert.ok(sizes.length, `missing font-size for ${selector}`);
  return sizes.at(-1);
}

// US1 / FR-028
test('FR-028: at 06:10 the status labels identify Open and Locked out, none overdue', () => {
  const {s, m8, p12} = fixture();
  assert.deepEqual(D.listRow(s, m8), {status: 'Open', statusKind: 'open', overdue: false, handoverText: 'Awaiting acknowledgment'});
  assert.deepEqual(D.listRow(s, p12), {status: 'Locked out', statusKind: 'locked', overdue: false, handoverText: 'Awaiting acknowledgment'});
});
test('FR-030: status label tokens reach the 8:1 target', () => {
  const open = contrast(cssVar('--status-open-fg'), cssVar('--status-open-bg'));
  const locked = contrast(cssVar('--status-locked-fg'), cssVar('--status-locked-bg'));
  assert.ok(open >= 8, `Open ${open}`);
  assert.ok(locked >= 8, `Locked out ${locked}`);
});

// US2 / FR-029
test('FR-029: at 06:40 both rows are overdue with statuses unchanged; acknowledgment clears only overdue', () => {
  const {s, m8, p12} = fixture();
  advance15(s); advance15(s);
  assert.deepEqual(D.listRow(s, m8), {status: 'Open', statusKind: 'open', overdue: true, handoverText: 'Handover overdue'});
  assert.deepEqual(D.listRow(s, p12), {status: 'Locked out', statusKind: 'locked', overdue: true, handoverText: 'Handover overdue'});
  // NC-1: machine view keeps FR-017 wording.
  assert.equal(D.handover(s, p12).label, 'Not acknowledged');
  const tech = D.USERS.find(u => u.role === 'Technician' && u.shift === D.shiftAt(s.now).name);
  // NC-3: the FR-022 handover gate still applies; seeded Press 12 lacks its Electrical record.
  assert.throws(() => D.acknowledge(s, p12, tech), /Applicable source not recorded – Electrical/);
  const lock = D.applyLock(s, p12, tech, 'Electrical');
  D.verifyZero(s, p12, tech, lock.id);
  D.acknowledge(s, p12, tech);
  assert.deepEqual(D.listRow(s, p12), {status: 'Locked out', statusKind: 'locked', overdue: false, handoverText: 'Acknowledged'});
  assert.equal(D.listRow(s, m8).overdue, true);
});
test('FR-030: overdue token contrast ≥ 8:1 and label font sizes ≥ 16 px', () => {
  const overdue = contrast(cssVar('--overdue-fg'), cssVar('--overdue-bg'));
  assert.ok(overdue >= 8, `Handover overdue ${overdue}`);
  assert.ok(fontSizePx('.status-label') >= 16);
  assert.ok(fontSizePx('.overdue-label') >= 16);
});
