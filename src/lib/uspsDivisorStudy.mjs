// USPS dimensional weight before and after 12 July 2026, for the same box sizes.
// Both rules come from USPS's own Domestic Mail Manual text:
// - Before: DMM 223.1.4.1 (archive edition updated 18 Jan 2026): round each side off to the nearest
//   whole inch; above 1,728 in³ divide by 166 and round up to the next whole pound.
// - From 12 July 2026: Postal Bulletin 22705: round each side up to the next whole inch; above
//   1,728 in³ divide by 139 and round up.
// Both editions say: if the dimensional weight exceeds 70 pounds, the customer pays the 70-pound price.
import { PRESETS, calculatePackage } from './shipping.mjs';

export const USPS_OLD_RULE_SOURCE = 'https://pe.usps.com/Archive/PDF/DMMArchive20260118/223.pdf';
export const USPS_NEW_RULE_SOURCE = 'https://about.usps.com/postal-bulletin/2026/pb22705/html/updt_001.htm';

/** The USPS rule in force until 11 July 2026. */
export const USPS_PRE_JULY_2026 = {
  label: 'USPS until 11 July 2026 · 166 in³/lb · over 1,728 in³',
  unit: 'imperial',
  divisor: 166,
  dimThreshold: 1728,
  dimRounding: 'nearest',
  billableStep: 1,
  dimWeightCap: 70,
};

/** The same 26 outside box sizes used on the dimensional weight chart. */
export const STUDY_BOXES = [
  [6, 6, 6], [8, 6, 4], [8, 8, 8], [9, 6, 3], [10, 8, 6], [10, 10, 10], [12, 9, 3], [12, 9, 6], [12, 10, 4],
  [12, 12, 6], [12, 12, 8], [12, 12, 12], [14, 10, 6], [14, 12, 10], [14, 14, 14], [16, 12, 8], [16, 12, 12],
  [16, 16, 16], [18, 12, 10], [18, 14, 12], [18, 18, 18], [20, 14, 10], [20, 20, 20], [24, 12, 12], [24, 18, 18], [24, 24, 24],
];

/** DIM weight under a rule, or null when the parcel is priced by actual weight. */
const dimUnder = (rule, [length, width, height]) => {
  const r = calculatePackage({ length, width, height, actualWeight: 0, ...rule });
  return r.dimApplies ? r.dimWeight : null;
};

/**
 * One row per box: DIM weight under the old and new rules, and the change in pounds.
 * The change is what a light product pays extra, because DIM weight sets the price for it.
 */
export function studyRows(boxes = STUDY_BOXES) {
  return boxes.map((box) => {
    const before = dimUnder(USPS_PRE_JULY_2026, box);
    const after = dimUnder(PRESETS.usps139, box);
    return {
      box,
      volume: box[0] * box[1] * box[2],
      before,
      after,
      change: before === null || after === null ? null : after - before,
      percent: before === null || after === null ? null : ((after - before) / before) * 100,
    };
  });
}

/** Headline numbers for the page, computed from the rows. */
export function studySummary(rows = studyRows()) {
  const affected = rows.filter((row) => row.change !== null);
  const total = (key) => affected.reduce((sum, row) => sum + row[key], 0);
  return {
    boxes: rows.length,
    affected: affected.length,
    exempt: rows.length - affected.length,
    beforeTotal: total('before'),
    afterTotal: total('after'),
    averageChange: affected.length ? total('change') / affected.length : 0,
    averagePercent: affected.length ? total('percent') / affected.length : 0,
    largest: affected.reduce((best, row) => (best === null || row.change > best.change ? row : best), null),
  };
}
