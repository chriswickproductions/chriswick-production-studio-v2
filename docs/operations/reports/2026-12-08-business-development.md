# Business development cadence — 2026-12-08

Review date: 2026-12-09. Owner: founder / business development. Status: recommendations for independent review, not authorization to contact prospects, publish offers, change prices, or deploy.

## Decision and evidence

**Objective:** make it easier to match an inquiry to the right combination of strategy and production, then learn which opportunities are commercially sustainable. Audiences to validate first: communications and advancement teams in education or community organizations; athletes and event organizers; and brands or individuals seeking portraits and visual content. These are hypotheses, not established demand segments.

The site positions ChrisWick as strategy plus production, with five services: photography, video, social campaigns, design and consultation ([service definitions](../../../src/data/site.js#L1-L72)). The [landing](../../../src/pages/Landing.jsx#L26-L43), [home](../../../src/pages/Home.jsx#L10-L29), [about page](../../../src/pages/About.jsx#L5-L9), and [service pages](../../../src/pages/ServicePage.jsx#L14-L28) reinforce this breadth and direct visitors to scheduling. Navigation also exposes services, work, about and a separate Destiny gallery ([navigation](../../../src/components/Shell.jsx#L6-L17)). The [photography gallery](../../../src/components/PhotographyGallery.jsx#L74-L90) presents selectable categories; the other services use filtered portfolio cards ([service page](../../../src/pages/ServicePage.jsx#L25-L28), [portfolio grid](../../../src/components/PortfolioGrid.jsx#L3-L11)).

Portfolio entries include education-related creative, interviews and social pieces ([data](../../../src/data/site.js#L74-L81)); these show existing positioning, not a verified buyer pipeline or proof of results. Some entries display view counts, but the repository does not establish their source, date, denominator or attribution. Verify those before using them as sales evidence. Consultation has no matching portfolio category in that data, so its related-work section displays the empty state rather than a case study. Do not invent a case study to fill it.

**Limits:** The repository-specific agent charter was not available for review; the operating charter supplied with this assignment and production governance were applied. GitHub operations issue listing returned HTTP 403, and a direct issue lookup could not be parsed, so other operations issues and dependencies could not be reviewed. External research attempts on 2026-12-09 could not connect to public sources, including BLS and Census; no current competitor or market claims could be verified. No inquiry records, financials, capacity, partner agreements, conversion analytics, buyer interviews, competitor comparison or verified local demand were available. Repository claims describe the site, not independent market validation. Obtain founder-approved access to relevant issues and business records and independently research current local demand and competitors before setting commercial targets or publishing claims.

## Ranked opportunities

Ranking is qualitative: impact and revenue potential are hypotheses; confidence reflects repository evidence, not market validation. No price or guarantee is proposed.

| Priority | Opportunity and audience | Evidence, hypothesis and scope | Impact / confidence / effort / risk |
| --- | --- | --- | --- |
| 1 | Strategy-to-production discovery for education and community communications teams | Consultation already offers positioning and roadmaps; photo, video, social and design offer complementary deliverables. Hypothesis: a brief that connects audience, message and outputs helps buyers choose a useful scope. Pilot an internal discovery outline and tailored proposal, not a new public package. | High potential / low market confidence / low effort / low internal risk |
| 2 | Event or portrait production with optional follow-on content for organizers, athletes and individuals | Photography and video list event and sports work; social lists short-form edits and calendars. Hypothesis: a client may value a coordinated set of assets. Scope rights, deliverables and revisions individually; do not assume ongoing demand. | Medium potential / low market confidence / medium effort / low internal risk |
| 3 | Partner referrals with complementary providers | The service mix suggests potential fit with event planners, agencies and education/community organizations. Hypothesis: trusted complementary partners can refer appropriate work without exclusivity. No existing partnerships or referral rates are evidenced. | Medium potential / low confidence / medium effort / low internal risk before outreach |

For each potential engagement, founder-approved scoping should specify audience and objective, deliverables and formats, location, production and review time, revision limits, rights and consent, accessibility needs, schedule, dependencies and exclusions. Educational technology and communications consulting are represented in the [profile](../../../src/data/site.js#L5-L13), but buyer demand and deliverable scope are unverified; validate those separately before presenting a new standalone offer.

### Capacity and economics: illustrative only

Capacity and costs are unknown. As a sensitivity exercise, if **80 production hours/month** were available after administration and each project required **20 hours**, the theoretical ceiling is **4 projects/month** (80 ÷ 20); at **40 hours/project** it is **2**. These are assumptions, not availability or forecasts, and exclude schedule variation and subcontractor constraints. For an actual proposed scope, estimate direct labor hours, contractor and production costs, and calculate gross margin as `(project revenue − direct project costs) ÷ project revenue` when revenue is positive. Have the founder validate inputs and financial definitions; no actual margin, revenue or price can be inferred here.

## Bounded internal improvement: qualification and decision rubric

The existing site routes visitors to the same scheduling link from the [home](../../../src/pages/Home.jsx#L29), [navigation](../../../src/components/Shell.jsx#L145) and [service pages](../../../src/pages/ServicePage.jsx#L22-L28); the repository does not establish what the external scheduler collects. Use the following **internal, optional** checklist to prepare for a conversation, rather than adding fields, tracking, integrations or personal-data storage:

1. Identify the audience, intended outcome and decision-maker or decision process.
2. Identify the likely service mix, concrete outputs, deadline and delivery constraints.
3. Ask whether a budget range and decision timeline are available; an unknown answer is not a disqualification.
4. Confirm scope dependencies, rights/consent and accessibility needs before making any proposal.
5. Mark the opportunity **ready to scope**, **needs clarification**, or **not a fit**, with a next action and owner. Do not assume a booking is a qualified lead.

Acceptance checks, using hypothetical cases only:

| Case | Expected disposition / next action |
| --- | --- |
| An organization has a defined audience, feasible deliverables and deadline, and wants a proposal; budget is unknown. | Ready to scope; discuss budget during scoping, not automatic rejection. |
| An organizer wants an unspecified video but has no deadline or decision process. | Needs clarification; ask about audience, outputs, timeline and decision process. |
| A request is outside the founder's confirmed capabilities or capacity. | Not a fit; founder decides whether a suitable referral is appropriate. |

Verify that no new public form, tracking or data repository is introduced. Founder must decide whether and where existing, authorized records can be used; do not place client information in this repository. This rubric is the low-risk internal improvement delivered by this report. A public inquiry change is deferred: buyer evidence, dedicated regression coverage and a verified preview are not available. The project lists a build and image validator, but no test script ([package scripts](../../../package.json#L6-L13)).

## Partnership process

Founder owns relationship decisions; business development prepares a shortlist **without contacting anyone**. Group potential partners by complementary capability and shared audience, not by assumed affiliation. For each candidate, document a publicly verifiable fit, overlap or conflict, potential mutual benefit, consent/rights considerations and the proposed referral handoff. Confirm capacity and service boundaries first; seek founder authorization before outreach, commitments, compensation or use of names. Any referral arrangement requires clear responsibilities and disclosure of material compensation; do not imply an endorsement or existing relationship.

Acceptance: founder can reject or approve each candidate on documented fit and a specific next step; no outreach or agreement occurs through this task. Measure partner-sourced qualified inquiries and resulting wins only through existing authorized records, if available.

## Measurement and handoffs

All baselines are **unknown**. In the first 30 days after founder approval, target recording a disposition and next action for **100% of inquiries reviewed** in an existing authorized process, if any; report the count and missing-data rate rather than claiming conversion improvement. Review whether the rubric is useful before setting numeric revenue targets. An inquiry is qualified only when audience/objective, feasible scope and next step are sufficiently clear for the founder to pursue; missing budget alone does not disqualify it.

| KPI | Definition / next measurement | Owner and dependency |
| --- | --- | --- |
| Qualified pipeline | Count qualified opportunities and their stage at review date; distinguish from total inquiries. | Founder; authorized inquiry records and consistent qualification |
| Win rate and sales cycle | Wins ÷ decided opportunities; median days from first inquiry to decision, reporting period and sample size. Exclude still-open opportunities from the win-rate denominator. | Founder; dated outcomes |
| Average project value and gross margin | Total revenue ÷ won projects; aggregate margin from revenue and direct costs using the formula above. Report sample size. | Founder; financial records and cost definitions |
| Repeat and referral | Returning-client wins ÷ all wins; partner-sourced qualified inquiries and wins, with source known or unknown. | Founder; consent-appropriate existing records |

Handoffs: business development owns the rubric and proposed partner shortlist; UX/technology reviews any later inquiry-flow proposal for accessibility and regression tests; communications verifies public positioning and evidence for claims; founder approves scope, partnerships and any commercial decisions. Each handoff requires a named assignee, dependency availability and acceptance criteria before implementation.

## Release, rollback and next actions

This report changes no public functionality, prices, authentication, privacy controls, secrets, permissions or workflows. Review the rubric using the hypothetical cases above. If it is unsuitable, stop using it and revert this report through a reviewed change; no production rollback is needed for the internal document.

1. Founder: restore access to relevant operations issues and verify available inquiry, cost, capacity and consent records; share only the minimum needed.
2. Business development: after approval, review recent inquiries with the rubric and prepare a small partner shortlist for founder review; document unknowns, sample size and decisions.
3. UX/technology and communications: only after buyer evidence supports a public change, propose scope and regression coverage. Public changes require independent review, passing checks and a verified preview under [production governance](../production-governance.md#risk-levels). Record preview URL, deployment ID, commit, HTTP checks, browser evidence and timestamp; unknown evidence blocks release. Record the last known good deployment and commit before any release, and follow the governance rollback procedure if needed. No merge or deployment is authorized by this report.
