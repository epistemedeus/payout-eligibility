# payout-eligibility

**Can founders, sellers, and creators in payment-blocked countries actually use {Stripe, PayPal, Shopify Payments, TikTok Shop, Google Play, KDP, X payouts, Etsy, Mercury, Wise/Payoneer}?**

A country × platform availability dataset for 13 countries where "your country is not supported" is the daily reality — every cell backed by a **primary-source URL** (the platform's own docs, not blog hearsay) and a checked-date.

Last full verification: **2026-07-01**. Re-checked when watched sources change (automated sentinel) and at least monthly.

## The matrix

| Platform | PK | NG | IN | BD | TR | EG | VN | ID | BR | NP | SA | AE | MA |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Stripe | 🚫 | ⚠️ | ✉️ | 🚫 | 🚫 | 🚫 | 🚫 | ✉️ | ✅ | 🚫 | 🚫 | ✅ | 🚫 |
| PayPal (receive) | 🚫 | ⚠️ | ⚠️ | 🚫 | 🚫 | ⚠️ | ✅ | ✅ | ✅ | 🚫 | ✅ | ✅ | ✅ |
| Shopify Payments | 🚫 | 🚫 | 🚫 | 🚫 | 🚫 | 🚫 | 🚫 | 🚫 | 🚫 | 🚫 | 🚫 | ⚠️ | 🚫 |
| TikTok Shop US | 🚫 | 🚫 | 🚫 | 🚫 | 🚫 | 🚫 | 🚫 | 🚫 | 🚫 | 🚫 | 🚫 | 🚫 | 🚫 |
| Google Play merchant | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 🚫 | ✅ | ✅ | 🚫 |
| Amazon KDP payouts | ✅ | ⚠️ | ✅ | ⚠️ | ⚠️ | ✅ | ⚠️ | ✅ | ⚠️ | ⚠️ | ⚠️ | ⚠️ | ⚠️ |
| X creator payouts | 🚫 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 🚫 | 🚫 | ✅ | ✅ | ✅ |
| Etsy | ✅ | 🚫 | ⚠️ | 🚫 | ✅ | ✅ | ✅ | ✅ | ✅ | 🚫 | 🚫 | ✅ | ✅ |
| Mercury banking | 🚫 | 🚫 | ✅ | 🚫 | ✅ | ✅ | 🚫 | 🚫 | ✅ | 🚫 | ✅ | ✅ | ✅ |
| Wise/Payoneer USD | ⚠️ | ⚠️ | ⚠️ | ⚠️ | ⚠️ | ⚠️ | ⚠️ | ⚠️ | ✅ | ⚠️ | ✅ | ⚠️ | ⚠️ |

✅ supported · 🚫 not supported · ⚠️ limited/partial · ✉️ invite-only · ❓ unclear

Countries: PK=Pakistan, NG=Nigeria, IN=India, BD=Bangladesh, TR=Turkey, EG=Egypt, VN=Vietnam, ID=Indonesia, BR=Brazil, NP=Nepal, SA=Saudi Arabia, AE=United Arab Emirates, MA=Morocco

## Data

Everything is in [`data/availability.json`](data/availability.json): per-cell `status`, a one-sentence `detail` (with effective dates where known), and `source_url`. Per-platform: the exact `capability` assessed (e.g. *merchant signup* vs *receiving payouts* — they differ!), honest `workaround_notes` (when a free Wise/Payoneer route is enough), and `us_llc_unlock` (what a US entity does and does NOT fix, with caveats).

Also served as a live JSON API: `https://ein.llc/api/availability.json` (same data), and browsable as an interactive checker: **[ein.llc/tools/can-i-use](https://ein.llc/tools/can-i-use)** — blocked cells link to a dated, sourced breakdown of the actual fix.

## Quick lookup

```bash
npx github:epistemedeus/payout-eligibility stripe PK
# → not_supported — Pakistan is absent from Stripe's official supported-countries list…
```

```js
import { lookup } from "payout-eligibility";
lookup("stripe", "PK"); // { status, detail, source_url }
```

## Method & honesty rules

1. **Primary sources only** — every cell cites the platform's own documentation.
2. **`unclear` over guessing** — if the source is ambiguous, the cell says so.
3. **Dates are real** — `generated` reflects actual verification, never bumped cosmetically.
4. **Capability precision** — "PayPal works" is meaningless; the dataset separates *receiving* from *sending*, *merchant signup* from *payouts*.
5. **The free route first** — where a free Wise/Payoneer account solves the real need, `workaround_notes` says so before anything else.

## Corrections

Platforms change policies without notice. If a cell is stale, [open an issue](../../issues) with a link to the platform's current page — corrections ship the same week.

## Who maintains this

Maintained by [EIN.LLC](https://ein.llc) — a flat-fee US LLC + EIN service for non-resident founders. Obvious disclosure: we sell the "US entity" fix that some (not all) of these cells point to; the dataset exists because we have to keep these facts current anyway, and honest data is more useful to everyone — including when the honest answer is "you don't need us."

## License

[CC BY 4.0](LICENSE) — use it anywhere, attribute `payout-eligibility (ein.llc)`.
