#!/usr/bin/env node
import { lookup, platforms, countries, generated } from "../index.mjs";

const [p, c] = process.argv.slice(2);
if (!p || !c) {
  console.log(`payout-eligibility (data: ${generated})`);
  console.log(`usage: payout-eligibility <platform> <country>`);
  console.log(`platforms: ${platforms.join(", ")}`);
  console.log(`countries: ${Object.entries(countries).map(([k, v]) => `${k}(${v})`).join(", ")}`);
  process.exit(1);
}
const r = lookup(p, c);
if (!r) {
  console.error(`no data for platform="${p}" country="${c}"`);
  process.exit(2);
}
console.log(`${r.platform} × ${r.country} — ${r.capability}`);
console.log(`status: ${r.status}`);
console.log(r.detail);
console.log(`source: ${r.source_url}`);
