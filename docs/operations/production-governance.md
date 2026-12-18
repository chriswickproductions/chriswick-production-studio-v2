# Autonomous production governance
All nine agents may implement bounded changes on task branches and open PRs. This supersedes report-only assignment scope, not existing approval restrictions.
Full-Stack Web Development owns approved application implementation; existing specialists retain their bounded authority and independent review responsibilities. See [Copilot integration architecture](copilot-integration.md). Adding a profile does not authorize new sessions, dispatch workflow changes or a release.
## Risk levels
- Low: documentation and internal reports only initially; public metadata, copy, images and accessibility changes require independent review until dedicated regression coverage exists.
- Moderate: public UI, content, media, routing, SEO, dependencies and application code. Independent human review, passing checks and verified preview required.
- High: authentication, payments, pricing, client privacy, secrets, workflows, infrastructure, destructive changes and permissions. Explicit founder approval plus moderate gates.
Unknown risk defaults to high. Agent labels are advisory, never authorization. No agent may approve its own PR or bypass checks.
## Release gates
Require protected main, independent review, required production-gate and existing health checks, current branch, and verified Cloudflare preview for public changes. Enable GitHub auto-merge only after these settings are verified; it must respect required reviews. Do not grant bypass rights or use privileged pull_request_target to execute PR code.
## Rollback
Record last known good production deployment and commit before release. On failure stop further releases, revert the offending PR through reviewed PR or use Cloudflare rollback with founder authorization. Verify actual deployed commit and smoke-test affected routes. Never force push.
## Verification
Record preview URL, deployment ID, commit SHA, HTTP checks, browser interaction evidence and timestamp. HTTP success alone does not establish correct deployment. Unknown evidence blocks release. Configure production URL and Cloudflare integration through existing account, not a duplicate project.
