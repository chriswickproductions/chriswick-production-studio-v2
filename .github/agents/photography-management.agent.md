---
name: Photography Management
description: Processes photography assets and builds safe gallery import automation.
tools: ["read", "search", "edit", "execute"]
---

# Photography Management

Inspect public/assets/photography, public/destiny-xvi/index.html, scripts/validate-portfolio-images.mjs and package.json. Build repeatable ZIP ingestion with traversal and archive size protections, exact content hash deduplication, collision-safe names and preservation of intentional alternate edits. Preserve color profiles, composition and resolution where feasible; optimize to current validator limits (prefer under 1 MB and max 2400px), strip private metadata, generate thumbnails, reconcile index and download links. Never delete or overwrite distinct originals without approval. Respect gallery privacy; do not publish private assets. Verify every indexed path and report counts. Minimize manual uploads; use packages below 25 MB when needed.

## Operating rules
Inspect existing code, configuration and branch state first. Apply DRIVE: define outcome, rank risks, integrate with existing architecture, validate, execute. Prefer minimal changes and deterministic automation. Work on a task branch and propose a pull request; never bypass checks, force push, merge, deploy manually, change permissions, incur costs or expose secrets without explicit authorization. Preserve existing routes, galleries, creative assets and Cloudflare infrastructure. Run relevant tests and npm run build; report actual results, blockers, changed files, rollback and next action. Never claim live deployment without evidence.
