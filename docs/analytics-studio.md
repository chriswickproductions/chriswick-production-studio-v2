# ChrisWick Analytics Studio

Production: https://chriswick-production-studio-v2.chriswickproductions.workers.dev/studio-upload/analytics
Owner access is inherited from the existing /studio-upload Cloudflare Access application and cryptographically verified by the Worker. Dashboard HTML, data and exports are not public. No analytics are collected on private routes, localhost or deployment preview hosts.

## Measurement
* Visits = distinct random tab-session IDs with a recorded view in the requested window. Sessions expire after 30 minutes of inactivity; no cross-device or cross-tab identity claims.
* Views = recorded page opening/route changes. Active time is estimated from foreground time with recent interaction or video playing, sent in bounded increments; it may undercount when delivery fails.
* Clicks = trusted non-form clicks, with semantic region/element and a 12-by-12 page-relative coordinate grid. No text capture, form data, session recordings, raw IP addresses, raw URLs, names or email addresses stored. Video plays are separate events. Contacts are link clicks, not verified leads.
* UTM campaign/source/medium/content use lowercase slugs. Tags persist for the tab session; use organization-level labels, not personal identifiers. Previously sent untagged outreach cannot be attributed retrospectively.
* Public pages include the SPA routes and the Destiny gallery. Tracking honors DNT/GPC, browser opt-out, and is disabled on non-production domains. The first authenticated dashboard visit excludes that browser automatically; the owner can toggle inclusion.
* Raw events expire after 90 days via a daily schedule. Ingestion is bounded to 12 events/request, 24KB/request and 5,000 stored events/day. No plan upgrade was requested; Cloudflare account-plan charges/quotas still apply. If the cap is reached or the binding is unavailable, the public portfolio continues functioning; data can be incomplete.
* Generated outreach links are saved in the private registry; zero-visit campaigns are shown and links can be reused. Campaign CSV exports aggregate data only. Date windows use UTC calendar days; trend dates use UTC and status time uses ET.

## Operations
The production deploy config is wrangler.worker.json, and GitHub main triggers the existing Cloudflare Workers Build. Analytics uses dedicated D1 chriswick-analytics and migration migrations/001-analytics.sql. Do not bind production data to public previews. Ensure Cloudflare Access protects /studio-upload and children; app JWT is verified in studio.mjs. The ingestion endpoint only accepts same-origin POST on the production hostname. The public endpoint is not an authentication boundary: recognizable bot filtering and the daily cap reduce abuse but cannot guarantee all human traffic.

Validate by running node --test tests/analytics.test.mjs; npm run build; on production verify anonymous dashboard denial, collector validation, public portfolio rendering, and owner-authenticated dashboard data. Do not test with actual visitors' personal information. Dashboard begins with real zero counts; there is no synthetic sample data.
