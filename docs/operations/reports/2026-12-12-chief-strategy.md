# Chief strategy cadence — 12 December 2026

## Executive decision

Prioritize accessible discovery and a trustworthy inquiry journey before adding features or paid acquisition. The portfolio spans five services, not just one gallery. Revenue impact is a hypothesis, not a measured result. The proposed Q1 2027 targets below are operational targets, not forecasts; the founder should confirm owners and deadlines.

**Evidence and limits.** This review used the repository at baseline commit `8b3622c511a55b0d2c8b18f91726409e05b6f29f` and the task-branch changes. The supplied issue is #18. GitHub issue-list requests returned HTTP 403, so existing operations issues, overlap and prior decisions could not be verified. No external market research, production analytics, Cal.com records, inquiry counts, current deployment, branch protection, preview or review status were available. Do not treat repository configuration as evidence of live settings. Validate these gaps with the founder and relevant owners before committing to work or release.

## Journey and operating evidence

- **Entry and discovery:** the [landing page](../../../src/pages/Landing.jsx#L14-L22) waits 3.2 seconds after interaction before navigating home. The [home page](../../../src/pages/Home.jsx#L48-L84) presents five services, selected work and booking. Whether the delay causes abandonment is unknown.
- **Consideration and conversion:** [service pages](../../../src/pages/ServicePage.jsx#L162-L190) include specialized photography and design galleries, other service portfolios, scope and booking; [navigation](../../../src/components/Shell.jsx#L102-L146) also exposes booking and discovery. [About](../../../src/pages/About.jsx#L93-L117) offers historical proof, email and booking. Actual handoffs and completed bookings are unknown.
- **Claim integrity:** [portfolio cards](../../../src/data/site.js#L74-L80) include view counts without source or period in the data. [About](../../../src/pages/About.jsx#L93-L99) attributes its historical results to a résumé, and [social case studies](../../../src/pages/ServicePage.jsx#L106-L144) distinguish periods and post-tenure results. Underlying documentation was not available for verification; this is not evidence that claims are false.
- **Operations:** the [image validator](../../../scripts/validate-portfolio-images.mjs#L10-L45) runs before the [build](../../../package.json#L6-L12); it is not a full accessibility or journey test. The [gallery worker](../../../worker/gallery.mjs#L17-L25) has a maintenance switch; its live state and asset permissions are unknown.
- **Release:** [governance](../production-governance.md#L3-L13) requires independent review and passing checks, plus a verified Cloudflare preview for public changes. Unknown evidence blocks release.

## Ranked opportunity register and Q1 roadmap

Impact and revenue potential are relative hypotheses; confidence reflects repository evidence, not customer validation. Proposed owners are roles, not confirmed assignments. Timeframes and targets require founder agreement.

### P1 — Accessible navigation and release readiness

- **Objective / audience:** make service and portfolio discovery usable for visitors who reduce motion. **Baseline:** same-page navigation previously forced smooth scrolling while route-hash navigation honored the preference; user impact is unmeasured.
- **Rank:** impact medium, confidence high for the code inconsistency, effort low, risk moderate (public UI), revenue potential indirect; strategic fit high.
- **Deliverable / implementation:** task branch aligns same-page scrolling with the preference using [scrollBehavior](../../../src/utils/scrollBehavior.js) and [Shell](../../../src/components/Shell.jsx#L31-L86). Proposed owner: UX/UI with deployment; independent reviewer: human reviewer.
- **SMART target / acceptance:** by 15 January, independently verify both preference settings for same-page Services/Work navigation and return-to-top, keyboard operation, and unchanged navigation destinations on a preview. The [focused test](../../../tests/scrollBehavior.test.js) covers the preference decision, not browser interaction.
- **Dependencies / next action:** independent review, passing checks, preview and device/browser verification. Request a reviewer and preview; do not self-approve. **Rollback:** revert this branch's change via a reviewed PR if behavior regresses, following governance.

### P2 — Establish a consent-respecting inquiry baseline

- **Objective / audience:** understand prospective clients' path from discovery to qualified inquiry without installing tracking. **Baseline:** visits, inquiries, appointments and close rate are unknown; booking and email destinations exist in [site data](../../../src/data/site.js#L1-L8).
- **Rank:** impact high, confidence medium, effort low to medium, risk low for an internal measurement plan; any tracking or privacy change is out of scope and needs separate authorization. Revenue potential high but unproven; strategic fit high.
- **Hypothesis / deliverable:** consistent, aggregate definitions and a founder-reviewed manual baseline will reveal where to investigate the journey. Proposed owner: business development; dependencies: founder access to existing booking and inquiry records, cybersecurity and performance/SEO review. Do not copy client details into the repository.
- **SMART target / implementation:** by 31 January, define and record one 30-day aggregate baseline if records are available: qualified inquiries, completed consultations and projects booked. Define a qualified inquiry and denominator before comparison; if data is unavailable, record unknown and its owner. No installation or new permissions.
- **Acceptance / next action:** founder confirms definitions, data source, availability and a follow-up target; do not infer web conversion from appointment counts alone. **Rollback:** discard the proposed internal aggregate worksheet if unsuitable; no public change.

### P3 — Validate entry, discovery and performance

- **Objective / audience:** reduce potential friction for visitors exploring services across devices. **Baseline:** the landing delay is 3.2 seconds; abandonment, Core Web Vitals and indexing are unknown. The local build produces a large-chunk warning; deployed performance has not been measured.
- **Rank:** impact potentially high, confidence low until tested, effort medium, risk moderate for public changes, revenue potential indirect; strategic fit high.
- **Hypothesis / deliverable:** users may reach relevant work and inquiry options more easily with a clearer entry path; test rather than assume that the cinematic transition is harmful. Proposed owner: UX/UI, with deployment and performance/SEO; dependency: P2 definitions and representative user feedback.
- **SMART target / implementation:** by 28 February, manually test entry, home, about and each of the five service routes at mobile and desktop sizes, including keyboard and reduced motion; record route outcomes, preview commit and measured performance. Review [global metadata](../../../index.html#L4-L8) and search visibility separately before proposing SEO changes.
- **Acceptance / next action:** document reproducible blockers and one prioritized, founder-reviewed proposal; no claimed conversion gain without baseline and comparison. **Rollback:** revert any separately approved public change through a reviewed PR; retain the current experience until evidence supports replacement.

### P4 — Verify proof and portfolio permissions

- **Objective / audience:** strengthen credibility for prospective clients while protecting subjects and client assets. **Baseline:** source records, permissions and claim coverage are unknown; examples are in the claim-integrity evidence above.
- **Rank:** impact high, confidence high that evidence needs review but low about any specific claim, effort medium, risk high if privacy or permissions are affected; revenue potential indirect; strategic fit high.
- **Hypothesis / deliverable:** a private source-and-permission inventory enables accurate, contextual public proof. Proposed owner: communications/brand, with photography management and founder; cybersecurity reviews handling. Keep sensitive source material outside the repository.
- **SMART target / implementation:** by 31 March, review each public quantitative claim and portfolio category for source, period, permission status and owner; mark missing evidence unknown, and propose corrections separately.
- **Acceptance / next action:** founder verifies source records and any consent before public use; public changes need independent review, and privacy-control changes need explicit founder approval. **Rollback:** withdraw a separately approved public change through the governed process; do not expose private evidence.

## KPI and handoff map

| KPI | Baseline | Q1 target / owner | Dependency |
| --- | --- | --- | --- |
| Qualified inquiries per 30 days | Unknown | Establish aggregate baseline by 31 January; business development | Founder-approved definition and existing records |
| Completed consultations / qualified inquiries | Unknown | Establish comparable 30-day counts by 31 January, if available; business development | Same cohort and definitions; no invented conversion rate |
| Route checks completed | Unknown | Entry, home, about and all five services, mobile and desktop, by 28 February; UX/UI | Verified preview and keyboard/reduced-motion checks |
| Claims and portfolio categories with source/permission status | Unknown | Inventory all public quantitative claims and portfolio categories by 31 March; communications/brand | Founder records and photography management |
| Public releases with required evidence | Unknown | 100% of proposed releases have the governance evidence before release; deployment | Independent reviewer, protected branch, checks and verified preview |

Chief strategy coordinates prioritization and checks for duplicate operations issues once access is restored. Business development owns P2; UX/UI owns P1 and P3; performance/SEO supports discovery measurement; communications/brand owns P4; photography management verifies media scope; cybersecurity reviews trust and handling; deployment owns preview, checks and rollback evidence. The founder confirms ownership, source access and any high-risk authorization. These are proposed handoffs, not completed assignments.

## Decisions and gates

- **Stop:** treating page views or historic campaign figures as evidence of current booking conversion; do not add unconsented tracking or change pricing, authentication, privacy controls, permissions, secrets or workflows.
- **Start:** recover issue visibility, establish aggregate definitions, and verify accessibility and claim evidence before expanding scope.
- **Continue:** presenting the full service portfolio, existing booking options and image validation; preserve intentional creative work.
- **Stage gates:** research/source verification and founder input → creative and accessibility review → security/privacy review where applicable → targeted checks and browser validation → independent human review and verified preview → authorized release. High-risk changes additionally require explicit founder approval. Record preview URL, deployment ID, commit SHA, HTTP and browser evidence, timestamp and last known-good deployment as required by [governance](../production-governance.md#L8-L13). None was available for this review; no release is approved here.

## Task-branch verification

On 12 December, `node --test tests/scrollBehavior.test.js` passed both preference cases in one test; `npm run build` and its image validation passed, with Vite's large-chunk warning. Headless Chromium rendered the local home heading, services heading and booking CTA. This smoke check did not exercise navigation or establish preview behavior. The change needs independent browser interaction and assistive-technology review before release. No merge or deployment was performed.
