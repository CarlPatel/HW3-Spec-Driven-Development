import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../frontend/domain.js';
import {rowLabels} from '../frontend/row-labels.js';

const at = (h, m = 0, day = 15) => +new Date(2026, 10, day, h, m);
const [teo, maya] = D.USERS;
// Mirrors status() in app.js for open records.
const status = e => D.activeLocks(e).length ? 'Locked out' : e.firstGoodAt !== null ? 'Awaiting closeout' : 'Open';
const labelsFor = (s, id) => { const e = D.openFor(s, id); return rowLabels(status(e), D.handover(s, e)); };

test('CR-4: locked-out row with overdue handover shows both labels separately', () => {
  const l = rowLabels('Locked out', {label: 'Not acknowledged', overdue: true});
  assert.deepEqual(l.status, {text: 'Locked out', variant: 'locked'});
  assert.deepEqual(l.handover, {text: 'Handover overdue · Not acknowledged', overdue: true});
});

test('CR-4: open row with overdue handover', () => {
  const l = rowLabels('Open', {label: 'Not acknowledged', overdue: true});
  assert.equal(l.status.variant, 'open');
  assert.equal(l.handover.text, 'Handover overdue · Not acknowledged');
});

test('CR-4: non-overdue handover never mentions overdue', () => {
  for (const label of ['Awaiting acknowledgment', 'Reacknowledgment required', 'Acknowledged', 'Current shift']) {
    const l = rowLabels('Open', {label, overdue: false});
    assert.equal(l.handover.text, `Handover: ${label}`);
    assert.equal(l.handover.overdue, false);
    assert.doesNotMatch(l.handover.text, /overdue/i);
  }
});

test('CR-4: awaiting closeout gets its own variant', () => {
  assert.deepEqual(rowLabels('Awaiting closeout', {label: 'Current shift', overdue: false}).status,
    {text: 'Awaiting closeout', variant: 'closeout'});
});

test('CR-4 fixture: 06:10 shows statuses without overdue; 06:40 adds overdue with statuses unchanged', () => {
  const s = D.createState();
  assert.equal(s.now, at(6, 10));
  let m8 = labelsFor(s, 'm8'), p12 = labelsFor(s, 'p12');
  assert.equal(m8.status.text, 'Open'); assert.equal(p12.status.text, 'Locked out');
  assert.equal(m8.handover.overdue, false); assert.equal(p12.handover.overdue, false);
  assert.equal(p12.handover.text, 'Handover: Awaiting acknowledgment');
  D.advanceClock(s, at(6, 25)); D.advanceClock(s, at(6, 40));
  m8 = labelsFor(s, 'm8'); p12 = labelsFor(s, 'p12');
  assert.equal(m8.status.text, 'Open'); assert.equal(p12.status.text, 'Locked out');
  assert.equal(p12.handover.text, 'Handover overdue · Not acknowledged');
  assert.equal(m8.handover.text, 'Handover overdue · Not acknowledged');
});

test('CR-4 fixture: acknowledging Molder 8 clears its overdue label; Press 12 stays locked out and overdue', () => {
  const s = D.createState(); D.advanceClock(s, at(6, 40));
  assert.throws(() => D.acknowledge(s, D.openFor(s, 'm8'), teo), /current clock shift/);
  assert.throws(() => D.acknowledge(s, D.openFor(s, 'p12'), maya), /Applicable source not recorded – Electrical/);
  D.acknowledge(s, D.openFor(s, 'm8'), maya);
  assert.deepEqual(labelsFor(s, 'm8').handover, {text: 'Handover: Acknowledged', overdue: false});
  const p12 = labelsFor(s, 'p12');
  assert.equal(p12.status.text, 'Locked out');
  assert.equal(p12.handover.text, 'Handover overdue · Not acknowledged');
});
