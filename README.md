# Ridgeline: prove the fit, earn the shortlist

An interactive PM case prototype exploring **evidence-backed eligibility checks for personal shopping agents**, built by **Makineedi Sai Harsh** for the DaVinci Commerce case.

**[Open the live demo](https://makineedisaiharsh.github.io/Ridgeline/)** · **[Watch the 2-minute demo](https://makineedisaiharsh.github.io/Ridgeline/?demo=quick)** · **[Full walkthrough](https://makineedisaiharsh.github.io/Ridgeline/?demo=full)**

## View it in three steps

1. Open the live demo and choose **Play 2-min demo**. The highlighted button starts the walkthrough automatically.
2. Follow the shopper’s result, its evidence, and the **Brand actions** report. Pause, go back or change the reading pace whenever you want.
3. Explore a scenario yourself, or choose the full walkthrough for the remaining cases and technical details.

The short route takes **120 seconds** at the default pace. The full route takes about seven minutes. Both pause when you switch tabs or start exploring; exiting restores your previous workspace.

## The problem

A shopper asks for a jacket for a rainy Scottish hike, under £150, to wear over a fleece, arriving in Glasgow by Friday. They have not named a brand.

Product information helps an agent find candidates. To recommend a particular jacket, it also needs to establish whether that product meets this shopper’s requirements and has a usable buying option.

The proposal builds on DaVinci’s existing Product Context Memory and Brand Agent. It adds an explicit assessment for the current request, with evidence, exclusions and unanswered questions. Existing distribution provides reach; a compatible personal agent retains the final decision.

## What we built

The browser evaluates six fictional jackets. Every card groups its checks into:

- **FIT:** suitability for the task, including rain protection and layering.
- **BUY:** total cost, requested-size stock and estimated arrival.

| Outcome | Meaning |
| --- | --- |
| **Eligible** | Every required check passes. |
| **Conditional** | Nothing fails, but at least one required check is unknown. |
| **Not eligible** | A required check fails. |

Missing, conflicting, inaccessible or stale information stays **Unknown**. Reviews cannot replace missing performance evidence. A low price cannot override a failed rain requirement. A no-match result preserves the shopper’s constraints.

## The brand’s view

**Fix these to win more shortlists** turns assessment gaps into a worklist with an owner, a next action and supporting sources:

- TrailLite needs a size M garment measurement.
- Mist Shell needs a verified waterproof-performance record.
- RidgeFlex is unavailable direct; its mock chain route needs authorised access and current data.

Shopper questions, such as a missing chest measurement, stay separate from catalog defects. The report demonstrates actionable value for the brand without claiming guaranteed ranking or sales uplift.

## Explore the five pages

| Page | Purpose |
| --- | --- |
| **Decision studio** | Edit the request, try scenarios and compare FIT / BUY results. |
| **Brand actions** | See what the brand team can resolve and inspect the evidence behind each task. |
| **Agent contract** | Inspect generated response JSON and proposed connection examples. |
| **Evidence library** | Examine product records, garment charts, snapshots and rule versions. |
| **Pilot measurement** | Review the experiment design and run functional scenario checks. |

Scenario chips cover the Scottish hike, missing measurements, a £60 budget, conflicting data, stale availability and retailer access. The full walkthrough opens the relevant details automatically.

## What is functional and what is simulated?

**Functional:** editable inputs, a limited phrase parser, deterministic rules, the three outcomes, FIT / BUY grouping, evidence inspection, the brand report, JSON exports and both guided tours.

**Simulated:** every product, price, rating, garment chart, inventory value, delivery estimate and retailer relationship. The clock is fixed at **2 December 2026, 09:00 UTC**. Default delivery is **Friday 4 Dec**. Rain and fit thresholds are illustrative policies. An arrival estimate on the deadline day is visibly labelled as having no buffer.

This static prototype does not run an LLM, a live MCP server, Poppy sessions, merchant integrations or checkout. It makes no claim of real recommendation lift, conversion or sales attribution. The comparison baseline remains existing PCM plus Brand Agent; the dashboard explains how incremental value would be measured independently.

The Poppy example is a minimal **API-only** discovery document aligned with version 1.0: API channels use `apis[].url`; conversation channels use `agent.protocols[].endpoint`. Optional account-access fields are omitted. Example endpoints use the reserved `ridgeline.example` domain and are not deployed services.

## Run and inspect the code

Open `index.html` directly, or serve the repository with:

```sh
python -m http.server 8080 --bind 127.0.0.1
```

No build step, API key, package installation or external asset download is needed. GitHub Pages setup is described in [DEPLOYMENT.md](./DEPLOYMENT.md).

| File | Responsibility |
| --- | --- |
| `catalog.js` | Mock products, evidence, rules and scenarios |
| `engine.js` | Validation and FIT / BUY assessments |
| `brand-report.js` | Brand-facing actions derived from the assessment |
| `app.js` | Page interactions, evidence and response inspection |
| `tour.js` | Two-minute and full walkthroughs |
| `index.html` and CSS files | Interface and responsive presentation |

With Node.js 18 or later, run the checks:

```sh
node tests/engine.test.js
node tests/app-smoke.test.js
node tests/tour.test.js
node tests/improvements.test.js
```

No analytics are installed. The demo log stays in browser memory and clears on refresh. Use fictional shopper inputs during presentations.

## Scope and references

Independent candidate work, not an official DaVinci product. Ridgeline is fictional. See [ARCHITECTURE.md](./ARCHITECTURE.md) for the production boundary.

- [DaVinci Brand Agent](https://davincicommerce.ai/brand-agent/)
- [DaVinci Agentic BrandStore](https://davincicommerce.ai/agentic-brandstore/)
- [Poppy 1.0 specification, discovery and API channels](https://personalagentprotocol.org/docs/1.0/spec)
