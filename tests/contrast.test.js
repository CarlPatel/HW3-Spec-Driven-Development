// REQ-10, FR-028 (A4-CR-4): automated contrast pre-check for the Open repairs labels.
// This guards against regressions in the declared colour tokens. It does NOT replace the
// manual AC-1 inspection in Chromium DevTools (spec §6A), which measures what is rendered.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const css = await readFile(new URL('../frontend/styles.css', import.meta.url), 'utf8');
const tokens = Object.fromEntries([...css.matchAll(/--(label-[a-z-]+):\s*(#[0-9a-fA-F]{6})/g)].map(m => [m[1], m[2]]));

export function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// Each label paints its own opaque background (styles.css), so text vs. label fill is the pair.
const pairs = [
  ['Open (row-status)', 'label-ink', 'label-paper'],
  ['Awaiting closeout (row-status)', 'label-ink', 'label-paper'],
  ['Running (row-status)', 'label-ink', 'label-paper'],
  ['Locked out (row-status.is-locked-out)', 'label-locked-ink', 'label-locked-bg'],
  ['Handover overdue (row-handover.is-overdue)', 'label-overdue-ink', 'label-overdue-bg'],
  ['Other acknowledgment states (row-handover)', 'label-handover-ink', 'label-paper']
];

test('A4-CR-4 AC-1 pre-check: every label token pair reaches at least 7:1 (target 8:1)', () => {
  for (const [label, fg, bg] of pairs) {
    assert.ok(tokens[fg] && tokens[bg], `missing token for ${label}`);
    const ratio = contrast(tokens[fg], tokens[bg]);
    assert.ok(ratio >= 7, `${label}: ${ratio.toFixed(3)}:1 is below the 7:1 minimum`);
    if (ratio < 8) console.log(`note: ${label} ${ratio.toFixed(3)}:1 is below the 8:1 target`);
  }
});

test('contrast helper matches known WCAG values', () => {
  assert.equal(contrast('#000000', '#ffffff').toFixed(2), '21.00');
  assert.equal(contrast('#777777', '#ffffff').toFixed(2), '4.48');
});
