import type { APIRoute } from 'astro';
import { GUIDES, TOOLS } from '../lib/tools';
import { COUNTRY_LINKS } from '../lib/alternates';
import { PRESETS, PRESET_SOURCES, RULES_REVIEWED_ON } from '../lib/shipping.mjs';
import { MAINTAINER_NAME } from '../lib/site';

// A plain-text map of the site for AI assistants (llmstxt.org format). Everything here is
// generated from the same lists and carrier rules the pages use, so it can't drift from the site.
// Spanish and Portuguese pages are left out while they are noindexed.

type Rule = { label: string; unit: string; divisor: number; dimThreshold: number; dimRounding: string; billableStep: number; dimWeightCap?: number };

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://shippingmath.com');
  const url = (path: string) => new URL(path, origin).toString();
  const rounding = { up: 'sides rounded up to the next whole unit', nearest: 'sides rounded to the nearest whole unit', none: 'exact measurements' } as Record<string, string>;
  const rules = Object.entries(PRESETS as Record<string, Rule>)
    .filter(([key]) => (PRESET_SOURCES as Record<string, string>)[key])
    .map(([key, rule]) => {
      const metric = rule.unit === 'metric';
      const threshold = rule.dimThreshold ? `; only above ${rule.dimThreshold.toLocaleString('en')} ${metric ? 'cm³' : 'in³'}` : '';
      const cap = rule.dimWeightCap ? `; DIM weight charged at no more than the ${rule.dimWeightCap} ${metric ? 'kg' : 'lb'} price` : '';
      return `- ${rule.label}: divisor ${rule.divisor.toLocaleString('en')} ${metric ? 'cm³/kg' : 'in³/lb'}, ${rounding[rule.dimRounding]}, billed in ${rule.billableStep} ${metric ? 'kg' : 'lb'} steps${threshold}${cap}. Source: ${(PRESET_SOURCES as Record<string, string>)[key]}`;
    });
  const countries = COUNTRY_LINKS.filter((c) => !c.href.startsWith('/es/') && !c.href.startsWith('/pt-br/'));

  const body = [
    '# ShippingMath',
    '',
    `> Free shipping calculators for online sellers: dimensional (DIM), volumetric, cubic and billable weight with each carrier's own divisor, rounding and threshold rules, plus box and margin tools. Calculations run in the browser; nothing is stored. Built and maintained by ${MAINTAINER_NAME}, an independent developer.`,
    '',
    `Carrier rules last reviewed: ${RULES_REVIEWED_ON}. Every rule links to the carrier's own page. Results are estimates for published rates; contract divisors, surcharges and service rules can differ.`,
    '',
    '## Calculators',
    '',
    ...TOOLS.map((t) => `- [${t.name}](${url(t.href)}): ${t.blurb}`),
    '',
    '## Country calculators',
    '',
    ...countries.map((c) => `- [${c.label}](${url(c.href)}): ${c.carriers}`),
    '',
    '## Guides',
    '',
    ...GUIDES.map((g) => `- [${g.name}](${url(g.href)}): ${g.blurb}`),
    '',
    '## Carrier rules used by the calculators',
    '',
    ...rules,
    '',
    '## Methodology',
    '',
    `- [Calculation methodology and verification record](${url('/methodology/')}): formulas, every preset with its source, and worked test cases that the calculator must reproduce at build time.`,
    `- [About](${url('/about/')})`,
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
