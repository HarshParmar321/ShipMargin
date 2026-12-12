import test from 'node:test';
import assert from 'node:assert/strict';
import { studyRows, studySummary } from '../src/lib/uspsDivisorStudy.mjs';

const row = (l, w, h) => studyRows([[l, w, h]])[0];

test('USPS study: boxes at or under 1,728 in³ are priced by actual weight under both rules', () => {
  assert.deepEqual([row(12, 12, 12).before, row(12, 12, 12).after], [null, null]);
});

test('USPS study: hand-checked boxes (old ÷166 vs new ÷139, both rounded up to whole lb)', () => {
  // 18 × 14 × 12 = 3,024 in³: 18.22 → 19 lb before, 21.76 → 22 lb after.
  assert.deepEqual([row(18, 14, 12).before, row(18, 14, 12).after, row(18, 14, 12).change], [19, 22, 3]);
  // 16 × 12 × 12 = 2,304 in³: 13.88 → 14 lb before, 16.58 → 17 lb after.
  assert.deepEqual([row(16, 12, 12).before, row(16, 12, 12).after], [14, 17]);
  // 24 × 24 × 24 = 13,824 in³: 83.3 and 99.5 lb, both above the 70 lb price cap.
  assert.deepEqual([row(24, 24, 24).before, row(24, 24, 24).after, row(24, 24, 24).change], [70, 70, 0]);
});

test('USPS study summary counts every box', () => {
  const s = studySummary();
  assert.equal(s.boxes, 26);
  assert.equal(s.affected + s.exempt, 26);
  assert.ok(s.averageChange > 0);
});
