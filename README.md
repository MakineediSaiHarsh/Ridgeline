# Ridgeline: prove the fit, earn the shortlist

**An interactive prototype that shows how a brand can help a shopper's personal AI agent make a better product decision.**

Built by **Makineedi Sai Harsh** for the DaVinci Commerce PM case. Ridgeline is a fictional outdoor brand. This is an independent candidate prototype, not an official DaVinci product.

## Start with the one-click demo

Open the website and click the purple **Play demo guide** button at the top, or **Play full demo** in the welcome card.

The walkthrough runs automatically for about **7 minutes** at the default reading pace. You do not need to enter a request, switch pages, open evidence or run tests yourself. The guide performs those actions and explains what to notice at each step.

- **Pause / Resume:** take as much time as you need.
- **Back / Next:** revisit a point or move ahead.
- **Reading pace:** choose Relaxed (0.75x), Comfortable (1x) or Quick (1.5x).
- **Explore while watching:** clicking, scrolling or editing outside the player pauses the walkthrough. Resume to return to the current guided step.
- **Switch tabs:** the guide pauses so you do not miss anything.
- **Exit demo:** restores the workspace you had before starting, including its request and local log.
- **Replay:** start the complete story again.

To share a link that starts the guide when the page opens, append `?demo=1` to the deployed URL:

```text
https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/?demo=1
```

The guide uses on-screen explanations, without audio. No external agent or AI service is required.

## What problem are we solving?

A shopper asks their personal agent:

> Find a jacket for a rainy Scottish hike, under £150, to wear over a fleece, arriving in Glasgow by Friday.

The shopper has not named a brand. A product must match several requirements before it deserves a recommendation: rain protection, fit, total cost, available size and delivery timing.

DaVinci already offers product knowledge and distribution through Product Context Memory and Brand Agent. Our proposal explores an addition: **explicit checks for the current shopping request**, with evidence and visible uncertainty.

The service helps a compatible agent identify suitable Ridgeline products when it can access the catalog or service. Existing distribution is still needed for reach. The personal agent keeps the final decision; the brand does not instruct it to buy.

## What have we built?

This website is a working, browser-based demonstration of those checks. It evaluates six invented jackets using editable requirements, fictional product evidence and mock buying options.

| Answer | What it means |
| --- | --- |
| **Met** | Available evidence supports this requirement. |
| **Not met** | Available evidence shows the requirement fails. |
| **Unknown** | Information is missing, conflicting, inaccessible or too old to confirm. |

A jacket is **Eligible** only when all required checks pass. It is **Conditional** when nothing fails but at least one required check is unknown. It is **Not eligible** when a required check fails. If nothing qualifies and no unresolved candidate remains, the service says **No match**.

Weight is a preference used to order otherwise comparable results. It does not silently override a requirement.

## What the demo shows

| Situation | What changes | Why it matters |
| --- | --- | --- |
| Complete Scottish-hike request | Stormline qualifies, with reasons for each check. | Shows the proposed capability. |
| Missing chest measurement | A seemingly suitable jacket becomes conditional. | A relaxed-fit description does not prove personal fit. |
| Budget falls to £60 | No suitable sustained-rain jacket is returned. | The service preserves requirements instead of forcing a recommendation. |
| Offer data is three hours old | Purchase conditions become unknown. | Suitability and current purchasability are different questions. |
| Product records conflict | Rain protection cannot be confirmed. | Contradictory evidence should be surfaced. |
| Retailer access is unavailable | A chain fixture cannot supply a verified buying path. | Retailer data is an access dependency. |
| Mock retailer access is enabled | RidgeFlex can qualify through a £136 chain offer. | The opportunity includes retailer purchase paths. |

The guided walkthrough opens these results, their evidence and the relevant pages automatically. Every price, source and offer is fictional.

## The four pages

| Page | What a viewer can do |
| --- | --- |
| **Decision studio** | Edit the brief, try scenarios, compare results and inspect assessments. |
| **Agent contract** | See generated JSON, its evidence trail and proposed connection examples. |
| **Evidence library** | Inspect specifications, garment measurements, offer records and category rules. |
| **Pilot measurement** | Understand the experiment, inspect local activity and run functional checks. |

The **Compare outputs** panel explains the addition against an existing enriched experience. It does not manufacture a weak baseline or claim measured improvement.

## What is real, and what is mocked?

**Working:** request editing, a limited phrase parser, deterministic rules, three-state outcomes, evidence inspection, uncertainty handling, offer freshness checks, mock retailer controls, JSON exports and the automatic tour.

**Invented data:** all products, prices, performance records, fit charts, stock, delivery estimates and retailer relationships. The clock is fixed at **2 December 2026, 09:00 UTC**, with a default deadline of **4 December 2026**. Rain and fit thresholds are illustrative rather than real product or safety guidance.

**Production work still required:** a backend, validated rules, authorised integrations, agent discovery and sessions, and independent measurement. This static website is not a working MCP server, Poppy implementation, personal-agent connection or checkout.

The Poppy example uses reserved `ridgeline.example` endpoints. It is not a live discovery file. The dashboard contains no real recommendation uplift, conversion or sales attribution. Its log records only actions in this browser tab.

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the production boundary and experiment.

## Run locally

Open `index.html` in a modern browser. No installation, build step, API key or external font is needed. All code and graphics are included.

Alternatively, from this folder:

```sh
python -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080`.

## Deploy on GitHub Pages

1. Create a GitHub repository.
2. Extract the ZIP and upload its **contents** to the repository root. `index.html`, `styles.css`, `tour.css`, `catalog.js`, `engine.js`, `app.js`, `tour.js` and `assets/` belong together.
3. Commit the files to `main`.
4. Open **Settings > Pages > Build and deployment**.
5. Choose **Deploy from a branch**, then **main** and **/(root)**. Save.
6. Once deployment finishes, use the address displayed by GitHub. Put it on the separate prototype slide requested by the case.

Asset paths are relative, so repository URLs work without a base-path change. A `.nojekyll` file is included. Upload extracted files rather than only uploading the ZIP.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Files and customisation

| File | Purpose |
| --- | --- |
| `index.html` | App structure, inputs, welcome panel and demo player |
| `styles.css` | Main design and responsive layout |
| `tour.css` | Demo player, highlighted controls and focus states |
| `catalog.js` | Fictional products, evidence, rules and scenarios |
| `engine.js` | Validation, eligibility rules and response generation |
| `app.js` | Page interactions and the bridge used by the tour |
| `tour.js` | Automatic walkthrough, explanations, pacing and controls |
| `tests/` | Domain, application and tour checks |
| `scripts/package.py` | Optional ZIP and standalone-HTML packaging |

To change narration or reading times, edit the `steps` array in `tour.js`. Each step has a title, explanation, takeaway, target and duration. The default full route takes 414 seconds, or about 7 minutes.

No requests are sent and no analytics are installed. The local log stays in memory and clears on refresh. Use fictional shopper inputs during presentations.

## Verification

With Node.js 18 or later:

```sh
node tests/engine.test.js
node tests/app-smoke.test.js
node tests/tour.test.js
```

Domain checks exercise the product rules. Smoke checks use a DOM stub; they do not replace visual browser testing. Browser preview was unavailable in the creation environment, so review desktop and mobile presentation after deployment.

## Context references

- DaVinci Brand Agent: https://davincicommerce.ai/brand-agent/
- DaVinci Agentic BrandStore: https://davincicommerce.ai/agentic-brandstore/
- Personal Agent Protocol: https://personalagentprotocol.org/docs/1.0/spec
- Sierra, Releasing Poppy: https://sierra.ai/blog/releasing-poppy
