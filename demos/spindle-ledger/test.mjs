import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const core = html.match(/<script id="ledger-core">([\s\S]*?)<\/script>/)[1];
const context = createContext({});
const { totals, costAt, samplesFor, examples } = runInContext(
  core + '\n;({ totals, costAt, samplesFor, examples });', context
);

test('energy uses each actual interval length and only exact zero RPM counts as stopped', () => {
  const values = totals([
    {power: 1.5, rpm: 0, seconds: 600},
    {power: 3, rpm: 1, seconds: 1200}
  ]);
  assert.equal(values.total, 1.25);
  assert.equal(values.stopped, 0.25);
  assert.equal(values.seconds, 1800);
  assert.equal(costAt(values.total, '0.24'), 0.3);
});

test('missing or invalid tariff has no estimate, and a zero tariff costs zero', () => {
  for (const text of ['', ' ', '-0.1', 'Infinity', 'n/a']) assert.equal(costAt(3, text), null);
  assert.equal(costAt(3, '0'), 0);
});

test('all replay intervals stay inside the plotted units and durations', () => {
  for (const [id, seconds] of Object.entries({'two-pass': 1200, inspection: 1260, warmup: 1020})) {
    const samples = samplesFor(examples[id]);
    const values = totals(samples);
    assert.equal(values.seconds, seconds);
    assert.ok(values.total > values.stopped && values.stopped > 0);
    for (const row of samples) {
      assert.ok(row.seconds === 30 && row.rpm >= 0 && row.rpm <= 6000 && row.power >= 0 && row.power <= 8);
    }
  }
});
