# ChrisWick Marketing Studio (private planning MVP)

A standalone Cloudflare Worker for private campaign planning, deliberately isolated from
the existing React portfolio and its production deployment workflow. No public route,
production deployment, Instagram token, paid advertising, external publishing, R2
listing, or live analytics are enabled by this change. The portfolio remains unchanged.

## Features
- Overview, campaign manager, planned content calendar (America/New_York), analytics placeholder.
- Persistent campaign drafts, edits, rights confirmation and review/approved-plan stages in a dedicated D1 database.
- Approved-plan status does not trigger a post. Editing an approved plan in the UI resets it to review and requires fresh rights confirmation.
- R2 object key references only; no media read, upload, sharing or public exposure.
- Every route checks the Cloudflare Access JWT signature, issuer, audience, expiration,
  exact owner email and configured hostname. Requests without valid identity fail closed.
  State-changing operations require the exact same origin. No campaign content is logged.
- No secrets, third-party assets, trackers, or external network calls except to retrieve
  Access signing keys. No Meta accounts or APIs are contacted.

## Deployment gate (owner approval required)
1. Choose an existing user-owned custom domain/subdomain for the private studio.
   The current public Workers.dev portfolio is not modified. Create a Cloudflare One
   self-hosted Access application for the exact private hostname, with a policy allowing
   only the authorized owner account (MFA recommended). Do not use a bypass policy.
2. Provision a **new** D1 database after confirming cost/quotas. Do not reuse portfolio
   storage. Copy wrangler.example.jsonc to ignored wrangler.jsonc and set actual
   ACCESS_ISSUER (https://TEAM.cloudflareaccess.com), application ACCESS_AUD,
   OWNER_EMAIL (confirm the Access identity, default proposed ChrisWick business email),
   STUDIO_HOST and database ID. Add the matching custom-domain route only after the
   Access policy is active. Keep workers_dev and previews_enabled false.
3. Use Wrangler 4 (existing repository uses Wrangler 4) from this directory.
   Apply migration locally and then to the newly created database only after approval.
   Example: `npx wrangler@4 d1 migrations apply chriswick-marketing --local`.
   Remote migration and deployment are intentionally not automated or executed here.
4. Validate in a protected staging hostname: sign in as owner, verify that anonymous,
   other-email and forged token requests cannot access HTML, assets or API; create,
   edit and approve a test campaign; confirm the public portfolio still works; confirm
   no public alternate Worker URLs, no accessible preview and no unintended publishing.
5. Only then approve launch; do not publish campaign posts until separate Meta
   authorization, exact account verification, content rights, rate limits, deduplication,
   retry policy, revocation/kill switch, and explicit posting authorization are implemented.

## Validation
`node --test marketing-studio/test/worker.test.mjs` from repository root (Node 24).
Tests generate signed RSA tokens and exercise actual SQLite via Node's built-in
SQLite behind a D1-compatible test adapter. This is not a real Cloudflare runtime test.
Before deployment, run Wrangler validation and real protected staging tests.

## Next phase
- Technology owner: configure dedicated private domain/Access and D1; security owner reviews policy.
- Communications owner: prepare 30-day organic campaign drafts; obtain owner approvals.
- Media owner: verify asset rights and approved R2 object references, including minors' privacy.
- Marketing owner: integrate Meta professional-account OAuth, publishing scopes, secure
  tokens, account/format checks, idempotent delivery, approval audit and publishing pause.
- Executive owner: establish baseline for referral visits, qualified leads, bookings and revenue.
  Unknown analytics remain unknown until verified; no paid ads without budget approval.
- Rollback: remove new studio hostname/Worker route and revoke credentials; preserve
  campaign database unless owner explicitly authorizes deletion. Public portfolio remains untouched.

References:
- https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/
- https://developers.cloudflare.com/d1/reference/migrations/
- https://developers.cloudflare.com/workers/configuration/routing/workers-dev/
