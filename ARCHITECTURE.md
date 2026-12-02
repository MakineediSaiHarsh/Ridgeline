# Architecture and production boundary

## In this package

The browser runs `engine.js` directly against `catalog.js`. Input validation and the evaluation function are shared by the UI and the Node tests. No server is involved.

The interface demonstrates a proposed application capability, not a new protocol:

1. Consumer requirements arrive as structured fields.
2. Approved product evidence supplies specifications and garment dimensions.
3. Category rules produce independent per-requirement checks.
4. Accessible offer snapshots are evaluated for destination, total cost, variant stock, arrival and freshness.
5. Any failed hard constraint excludes a candidate. An unresolved hard constraint keeps it conditional. Only all-Met candidates qualify.
6. Weight affects ordering within a status group. It never silently changes eligibility.
7. The response includes source IDs, rule IDs, timestamps, tradeoffs and questions.

The default 6-product fixture returns 1 eligible, 2 conditional and 3 not eligible. Changing the budget to £60 produces no match for sustained rain.

## A future production service

Reuse existing PCM and Brand Agent infrastructure. Put product-evaluation logic behind one service with an MCP interface and, if useful, an HTTP API described using OpenAPI. Keep category policy and merchant adapters configurable rather than hard-coding a particular brand.

Poppy discovery could advertise the service on a merchant-controlled domain. Supporting Poppy requires the protocol’s actual discovery, session, identity and access behaviour. A JSON file alone does not supply that functionality or guarantee personal-agent invocation. MCP transport and authorisation also require a real backend. GitHub Pages hosts only this demonstration UI.

Retailer access is a merchant integration dependency, not a shopper-controlled permission in production. The checkbox in the prototype is solely a test fixture. A real integration would require authorisation, variant identity mapping, agreed freshness semantics and a defined treatment of delivery estimates and failed requests.

Do not expose raw support logs or infer missing fit data. Use approved product evidence and report missing, conflicting or stale facts explicitly. A stock observation is not a reservation, and an arrival estimate is not a guarantee.

## Incremental value and experiment

The comparison baseline is existing PCM + Brand Agent, not an artificially weak feed-only answer. Give both experiences comparable knowledge and authorised offer access. The treatment adds explicit request-specific eligibility outputs. The prototype does not reproduce DaVinci’s actual production baseline or claim functions are definitively absent there.

Pre-register relevant unbranded prompts and eligibility labels. Repeat fresh sessions, record model/platform versions, and independently assess suitability and valid purchase paths. Report controlled connected-agent results separately from ordinary platform observations. Include no-match cases, incorrect confirmations and abstention coverage. Measure autonomous discovery and invocation separately from a manually connected demo.

Month 1 is an adoption/access gate. Month 4 is an outcome gate. If agents do not use the capability, change the access route before broad expansion. Existing distribution remains essential to reach agents in the first place.

## Evidence interpretation

Specifications, consumer-reported experience and inference have different evidentiary roles. This demo deliberately refuses to turn a favourable review into a missing waterproof rating. A product revision conflict prevents a confirmed rain claim. Rule thresholds are invented to make the prototype testable and must be validated by category specialists before any real use.

## Brand report and presentation routes

`brand-report.js` derives product-data actions and purchase-path work from the same assessment. It separates missing shopper inputs from catalog defects, assigns owners and next actions, and avoids promising recommendation lift. Enabling the existing mock retailer switch re-evaluates the purchase route; it does not create real retailer access.

The quick route (`?demo=quick`) takes 120 seconds at the default pace and includes the brand view. The full route (`?demo=full`, or the legacy `?demo=1`) takes 434 seconds. Both preserve the original workspace on exit and pause during manual exploration or when the tab is hidden. The README links to the user-supplied live GitHub Pages address; publishing updated repository files remains a separate deployment step.

The displayed Poppy example is intentionally API-only. Poppy 1.0 sections 3.1 and 7 define `apis[].url`. Conversation channels use `agent.protocols[].endpoint`; optional authentication and extensions are not required in this minimal signed-out example. No live discovery endpoint is published by this static prototype.
