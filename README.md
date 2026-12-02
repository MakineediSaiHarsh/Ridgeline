# Ridgeline — Brand Agent Eligibility Studio

A detailed, interactive prototype for Makineedi Sai Harsh’s DaVinci Commerce PM case. It explores an extension to an existing Brand Agent: explicit, evidence-backed eligibility checks for a specific shopper request.

## Run immediately

Open `index.html` in a modern browser. All application code and assets are included. There is no build step, package installation, API key or external font dependency. Classic JavaScript files are used, so the application also works when opened directly from disk.

For an HTTP preview, run from this folder:

```sh
python -m http.server 8080 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8080`.

## Deploy on GitHub Pages

1. Create a GitHub repository, for example `ridgeline-decision-studio`.
2. Upload the **contents** of this folder to the repository root. `index.html` must be at the publishing root, alongside `styles.css`, `catalog.js`, `engine.js`, `app.js`, and `assets/`.
3. Commit to `main`.
4. Go to **Settings → Pages → Build and deployment**.
5. Set **Source → Deploy from a branch**, **Branch → main**, and **Folder → /(root)**. Save.
6. Wait for the Pages deployment to finish. GitHub displays the published address, typically `https://YOUR_USERNAME.github.io/ridgeline-decision-studio/`.

All asset URLs are relative, so a repository project URL works without a base-path change. The `.nojekyll` file is included. The project does not require a GitHub Actions workflow or a custom domain. Do not upload only the ZIP to the repository: extract it and upload the files.

Official deployment reference: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Five-minute evaluator walkthrough

1. **Scottish hike:** one jacket qualifies. Inspect Stormline’s evidence, rule definitions, timestamps and purchase path.
2. **Missing measurements:** a relaxed-cut description cannot prove individual fit. The output becomes conditional.
3. **Under £60:** the inexpensive packaway fails the sustained-rain rule. No matching jacket is returned; the requirements are not relaxed.
4. **Stale availability:** rain and fit suitability stay separate from unverified purchase conditions. Stock and delivery are never confirmed from an expired snapshot.
5. **Retailer access:** RidgeFlex is unavailable direct. A mock chain offer becomes usable only when the authorised-access fixture is enabled.
6. **Agent contract:** inspect actual JSON from the local engine, a proposed tool schema, a Poppy discovery example and a local execution trace.
7. **Evidence library:** inspect the invented specifications, garment charts, commerce records, review context and rule versions.
8. **Pilot measurement:** run functional scenario checks and explain the proposed baseline experiment. No business lift is fabricated.

Put the deployed URL on the separate prototype slide requested by the case. Useful direct links are `#studio`, `#contract`, `#evidence` and `#measurement`.

## What is functional

- Structured shopper inputs and a deliberately limited phrase parser.
- Six fictional products and explicit Met / Not met / Unknown checks.
- Product suitability separate from merchant purchase-path validity.
- Total cost including VAT and mock shipping, variant stock, deadline, supported destination and offer age.
- Optional mock retailer access, stale snapshots and conflicting product evidence.
- Evidence inspection, source/rule IDs, conditional follow-up questions and no-match outcomes.
- Soft weight preference used for ranking, not hidden exclusion.
- JSON downloads, a request/response inspector, evidence search, local run logging and built-in scenario checks.
- Responsive layout, keyboard-operable controls, native modal dialogs and reduced-motion support.

## What is simulated or deliberately absent

Every product, specification, price, inventory value, delivery estimate, measurement chart and evidence record is invented. The clock is fixed at **2 December 2026, 09:00 UTC**. Default arrival is 4 December 2026. Offer freshness is assessed against the frozen clock, not the viewer’s current date.

The rain and fit thresholds are illustrative policies, not universal outdoor or sizing guidance. The fictional rain rule uses rating, seams and hood; the fictional fit rule adds clearance to the shopper’s chest measurement. No cross-brand size prediction is made.

There is no LLM, live personal-agent connection, Poppy session implementation, actual MCP server, retailer API, stock reservation, checkout, real recommendation uplift or sales attribution. Static GitHub Pages hosting cannot serve an MCP backend. See `ARCHITECTURE.md` for the production boundary.

The Poppy example uses the reserved `ridgeline.example` domain and is not published as a live `/.well-known/poppy.json` file. It must not be described as a working Muse integration.

## Testing

Node.js 18+ is sufficient; there are no test dependencies:

```sh
node tests/engine.test.js
node tests/app-smoke.test.js
```

The browser’s **Pilot measurement → Run scenario checks** provides a smaller, evaluator-friendly functional check suite. These are rule checks, not experiments on real shopping agents.

## Modify the prototype

| File | Purpose |
| --- | --- |
| `index.html` | Application shell, shopper form and accessible dialogs |
| `styles.css` | Layout, purple visual theme, responsive and print styles |
| `catalog.js` | Fictional products, evidence, rules, defaults and scenarios |
| `engine.js` | Pure validation, eligibility logic, offer checks, parser and agent response |
| `app.js` | UI rendering, interactions, JSON exports and local demonstration log |
| `tests/engine.test.js` | Domain regression tests |
| `assets/mark.svg` | Self-contained brand mark |

No requests are sent and no analytics are installed. The run log is kept in memory only and is cleared on refresh. A downloaded log contains the structured inputs used in that tab; use fictional shopper inputs during a presentation.

## Attribution and scope

Independent candidate prototype by **Makineedi Sai Harsh**. Ridgeline is fictional. DaVinci Commerce is the case context; this is not an official DaVinci product or an assertion about an undisclosed gap in its production implementation.

References for context, not endorsements:

- DaVinci Brand Agent: https://davincicommerce.ai/brand-agent/
- DaVinci Agentic BrandStore: https://davincicommerce.ai/agentic-brandstore/
- Poppy specification: https://personalagentprotocol.org/docs/1.0/spec
- Sierra, Releasing Poppy: https://sierra.ai/blog/releasing-poppy

The DOM-stub smoke test checks startup, view switching and interaction wiring. It does not verify rendered browser layout. Browser preview was unavailable in the creation environment; review the desktop and mobile layout after deployment.
