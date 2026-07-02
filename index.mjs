// payout-eligibility — country × platform payment availability lookup.
// Data: ./data/availability.json (primary-sourced; see README).

import { readFileSync } from "node:fs";

const data = JSON.parse(
  readFileSync(new URL("./data/availability.json", import.meta.url), "utf8"),
);

export const generated = data.generated;
export const countries = data.countries;
export const platforms = data.platforms.map((p) => p.slug);

/**
 * Look up availability for a platform in a country.
 * @param {string} platform - platform slug (e.g. "stripe") or name substring
 * @param {string} country - ISO-2 code (e.g. "PK") or country-name substring
 * @returns {{platform:string, capability:string, country:string, status:string, detail:string, source_url:string}|null}
 */
export function lookup(platform, country) {
  const pq = String(platform).toLowerCase().replace(/\s+/g, "-");
  const p =
    data.platforms.find((x) => x.slug === pq) ??
    data.platforms.find(
      (x) => x.slug.includes(pq) || x.name.toLowerCase().replace(/\s+/g, "-").includes(pq),
    );
  if (!p) return null;
  const cq = String(country).toUpperCase();
  const cc =
    data.countries[cq] !== undefined
      ? cq
      : Object.keys(data.countries).find((k) =>
          data.countries[k].toLowerCase().includes(String(country).toLowerCase()),
        );
  const cell = cc && p.rows[cc];
  if (!cell) return null;
  return {
    platform: p.slug,
    capability: p.capability,
    country: data.countries[cc],
    status: cell.status,
    detail: cell.detail,
    source_url: cell.source,
  };
}
