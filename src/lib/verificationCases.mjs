/**
 * Published verification record: boundary cases and carrier worked examples.
 * The methodology page runs every case through calculatePackage at build time and shows the result,
 * and tests/shipping.test.mjs asserts each one, so the page cannot show a result the tests don't check.
 * Only add a case whose expected answer follows directly from the carrier's published rule (see PRESET_SOURCES).
 */
export const VERIFICATION_CASES = [
  {
    preset: 'usps139',
    title: 'USPS: exactly 1 cubic foot',
    input: { length: 12, width: 12, height: 12, actualWeight: 3 },
    expected: { dimensions: [12, 12, 12], billableWeight: 3 },
    checks: '12 × 12 × 12 in = 1,728 in³ is not above the threshold, so USPS bills scale weight.',
  },
  {
    preset: 'usps139',
    title: 'USPS: one fraction of an inch over',
    input: { length: 12.1, width: 12, height: 12, actualWeight: 3 },
    expected: { dimensions: [13, 12, 12], billableWeight: 14 },
    checks: '12.1 in rounds up to 13 in, so 1,872 in³ ÷ 139 = 13.47 → 14 lb.',
  },
  {
    preset: 'ups139',
    title: 'UPS Daily Rates: fractions round up',
    input: { length: 10.1, width: 10.1, height: 10.1, actualWeight: 1 },
    expected: { dimensions: [11, 11, 11], billableWeight: 10 },
    checks: 'Each side rounds up to 11 in, so 1,331 in³ ÷ 139 = 9.58 → 10 lb.',
  },
  {
    preset: 'fedex139',
    title: 'FedEx US: sides round to the nearest inch',
    input: { length: 10.4, width: 10.4, height: 10.6, actualWeight: 1 },
    expected: { dimensions: [10, 10, 11], billableWeight: 8 },
    checks: 'The same kind of box as the UPS case rounds down at FedEx: 1,100 in³ ÷ 139 = 7.91 → 8 lb.',
  },
  {
    preset: 'ups139',
    title: 'UPS Daily Rates (139)',
    input: { length: 18, width: 14, height: 12, actualWeight: 8 },
    expected: { dimensions: [18, 14, 12], billableWeight: 22 },
    checks: '3,024 in³ ÷ 139 = 21.76 → 22 lb.',
  },
  {
    preset: 'ups166',
    title: 'UPS Retail Rates (166), same box',
    input: { length: 18, width: 14, height: 12, actualWeight: 8 },
    expected: { dimensions: [18, 14, 12], billableWeight: 19 },
    checks: '3,024 in³ ÷ 166 = 18.22 → 19 lb: 3 lb less than the Daily Rates divisor.',
  },
  {
    preset: 'canadaPost',
    title: 'Canada Post customer guide example',
    input: { length: 100, width: 60, height: 20, actualWeight: 5 },
    expected: { dimensions: [100, 60, 20], billableWeight: 24 },
    checks: '120,000 cm³ ÷ 5,000 = 24 kg, matching the example in Canada Post’s customer guide.',
  },
  {
    preset: 'auspost',
    title: 'Australia Post: under 1 kg, non-contract',
    input: { length: 50.5, width: 40.3, height: 30.9, actualWeight: 0.5 },
    expected: { dimensions: [50.5, 40.3, 30.9], billableWeight: 0.5 },
    checks: 'Non-contract parcels under 1 kg actual weight are generally not cubed, so the large carton bills 0.5 kg.',
  },
  {
    preset: 'auspost',
    title: 'Australia Post: 250 kg/m³',
    input: { length: 50, width: 40, height: 30, actualWeight: 1 },
    expected: { dimensions: [50, 40, 30], billableWeight: 15 },
    checks: '0.06 m³ × 250 = 15 kg, the same example Australia Post gives on its cubic weight page.',
  },
  {
    preset: 'startrack',
    title: 'StarTrack terms worked example',
    input: { length: 40, width: 30, height: 55, actualWeight: 1 },
    expected: { dimensions: [40, 30, 55], billableWeight: 17 },
    checks: '0.066 m³ × 250 = 16.5 kg, rounded up to the next whole kg (terms clause 4.9) = 17 kg.',
  },
  {
    preset: 'upsUk',
    title: 'UPS UK: nearest centimetre',
    input: { length: 40.4, width: 30.6, height: 20, actualWeight: 1 },
    expected: { dimensions: [40, 31, 20], billableWeight: 5 },
    checks: 'Sides round to 40 × 31 × 20 cm, so 24,800 cm³ ÷ 5,000 = 4.96 → 5.0 kg (0.5 kg steps).',
  },
  {
    preset: 'delhiveryFlyer',
    title: 'Delhivery flyer under 1 kg',
    input: { length: 35, width: 30, height: 3, actualWeight: 0.4 },
    expected: { dimensions: [35, 30, 3], billableWeight: 0.4 },
    checks: 'Flyers are charged on dead weight up to 1 kg, so volumetric weight (0.63 kg) is ignored.',
  },
];
