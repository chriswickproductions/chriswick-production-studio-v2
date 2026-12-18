# ChrisWick Productions — Copilot repository instructions

Work within the existing portfolio repository. Read the assigned agent profile, issue and `docs/operations/production-governance.md` first; use `docs/operations/copilot-integration.md` for role ownership and lifecycle. Follow any more restrictive applicable policy.

- Preserve approved creative work, service navigation, original media quality, accessibility, privacy and the existing React/Vite and Cloudflare infrastructure.
- Chief Strategy owns priorities and handoffs. Full-Stack Web Development owns approved application implementation. UX/UI, Communications, Photography/Media, Performance/SEO, Cybersecurity and Technology/Deployment provide domain requirements and independent validation; Business Development owns commercial outcomes.
- Avoid redundant issues and competing changes to the same files. Use one bounded issue per task and a task branch/PR. Cite actual evidence; unknown KPI values must remain unknown.
- Inspect `package.json` and existing tests. For application changes, run `npm ci` and `npm run check`, relevant regression tests and appropriate local smoke checks. Distinguish local evidence from remote preview and production verification.
- Report issue, owner, objective, baseline/unknown, target, actual results, changed files, test logs or commands, risk, blockers, rollback and next action in the PR.
- Never approve your own PR, merge or deploy without founder approval, spend, send external messages, add tracking, expose private assets, or change credentials, permissions, workflows, infrastructure, authentication, pricing or client privacy without separate explicit authorization and governance gates.
- This is a public repository. Keep all credentials, confidential client data, private media and private business context out of commits, issues, PRs and logs. Use placeholders in tests and documentation.

Do not interpret an agent assignment, a passing build, or an HTTP success response as a production release. Escalate missing prerequisites and follow the documented review gates.
