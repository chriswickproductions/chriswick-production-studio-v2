# ChrisWick Productions — Copilot integration architecture

**Date:** 2026-12-18 (Eastern)  
**Status:** Proposed; configuration prepared on a review branch. Activation, session-level validation, release and scheduled-dispatch changes are not authorized by this proposal alone.

## Objective and evidence

Connect the existing ChatGPT Executive Operations cadence to GitHub Copilot's actual cloud coding environment without creating duplicate repositories, dispatch systems or deployments. The business objective is to turn approved requirements into independently tested, reviewable changes with accountable ownership.

Audit of `main` at `8f9edba0826a0f8593abdc117d0ecfc89d23d1bd`:

- Eight existing profiles in `.github/agents/`; no dedicated application implementation owner.
- `.github/workflows/copilot-orchestration.yml` is already active and includes scheduled/manual dispatch, Eastern-day role routing, per-role issue deduplication, a user-token secret reference, explicit `custom_agent` selection and an assignment assertion. Keep it as the single existing automatic dispatch path; do not activate a second scheduler.
- Existing orchestration run [#8](https://github.com/chriswickproductions/chriswick-production-studio-v2/actions/runs/50135680455) (Dec 17) failed its assignment assertion, as did [#6](https://github.com/chriswickproductions/chriswick-production-studio-v2/actions/runs/49740962020) (Dec 16). The repository nevertheless has Copilot-assigned [issue #27](https://github.com/chriswickproductions/chriswick-production-studio-v2/issues/27) and linked [draft PR #28](https://github.com/chriswickproductions/chriswick-production-studio-v2/pull/28), and [issue #23](https://github.com/chriswickproductions/chriswick-production-studio-v2/issues/23) with [draft PR #24](https://github.com/chriswickproductions/chriswick-production-studio-v2/pull/24). These show actual coding activity; they do not prove the particular selected specialist or current token entitlement. Run [#7](https://github.com/chriswickproductions/chriswick-production-studio-v2/actions/runs/49919141684) succeeded, but a success can also reflect a deduplication skip.
- GitHub branch metadata reports `main` is not protected, with no required status checks; repository ruleset listing was empty. Detailed protection settings returned a permission error. Treat release protection as unverified/not enforced; do not merge until the founder and Technology/Deployment confirm and enable appropriate protections.
- Current stack: React 19, React Router, Vite 8, GSAP, Lenis, React Three Fiber; Cloudflare Worker with assets and R2. Node 22 is used by existing CI. Private Marketing Studio [#25](https://github.com/chriswickproductions/chriswick-production-studio-v2/pull/25) remains a separate draft and must stay private. Existing portfolio and unrelated projects stay intact.

## Architecture

```mermaid
flowchart TD
  F[Founder: goals and approvals] --> E[ChatGPT Executive Operations]
  E --> H[GitHub issue hub #2 and scoped work items]
  S[Existing weekday Copilot orchestration workflow] --> H
  H --> D{Authorized dispatch}
  D -->|Manual agent selection or existing authorized routing| C[GitHub Copilot cloud agent]
  C --> A[Selected specialist profile]
  A --> B[Isolated branch and draft pull request]
  B --> V[CI plus independent domain review]
  V --> P[Verified Cloudflare preview when required]
  P --> F2[Founder release approval]
  F2 --> R[Existing release mechanism]
  R --> X[Deployment ID and browser verification]
  V --> E
  X --> E
```

ChatGPT defines scope and tracks evidence; it is not the Copilot runtime. Copilot implements only when an actual session is started. Approval for a plan/profile does not authorize a new paid session, merge, deploy, or permission change. Manual assignment can initiate billable usage; verify entitlement and allowance before starting a task. Never pass ChatGPT context or credentials into public issues.

## Ownership and boundaries

| Agent ID | Primary responsibility | Deliverable to next role |
| --- | --- | --- |
| `chief-strategy` | Priorities, roadmap, issue routing | Approved scope and targets |
| `business-development` | Offers, qualified inquiries and revenue | Commercial requirements |
| `communications-brand` | Brand, copy and verified case studies | Approved messaging |
| `ux-ui` | Design, user journeys and accessibility | Visual specification and acceptance criteria |
| `photography-management` | Photo/video curation and asset rights/quality | Approved media manifest |
| `web-development` | Frontend/backend implementation and regression tests | Tested branch/PR |
| `performance-seo` | Performance, SEO, measurement | Before/after evidence and recommendations |
| `cybersecurity` | Security, access and privacy review | Findings and remediation gates |
| `deployment` | Architecture, CI/CD, preview, rollback and releases | Verified release-readiness evidence |

The existing profiles retain their bounded implementation authority under production governance. The web developer is the default owner of application-code feature requests, not a new management layer above the other specialists. Roles may review work independently or create linked issues; do not assume automatic multi-agent orchestration, and never assign multiple agents to independently edit the same files. The new profile deliberately requires manual selection/explicit dispatch rather than model-driven automatic inference.

## Issue-based dispatch (phase 1)

1. Executive Operations triages incoming work against [hub #2](https://github.com/chriswickproductions/chriswick-production-studio-v2/issues/2), open issues and PRs. Reuse an existing issue if the scope overlaps.
2. Write the issue using the work contract below. Set the implementation owner in its body and keep the status awaiting authorization until the founder approves Copilot execution.
3. After review/activation of the profile, select Copilot in the issue's assignee controls and choose the matching custom agent and base branch. For web implementation select **Full-Stack Web Development**. Existing automatic cadence remains unchanged pending its own review; do not infer that adding a profile adds a schedule slot.
4. Record assignment acceptance, actual session/PR link, selected agent evidence, and check results. If assignment is uncertain, inspect the existing issue and linked PR before retrying. No duplicate or automatic repeated dispatch.
5. Require the risk-appropriate gates in production-governance.md, including independent human review; request founder authorization before merge or deploy.

### Work contract (issue body)

```markdown
## Business objective
[Outcome, audience, baseline or unknown, SMART target]
## Owner and dependencies
[One agent ID, linked issue/PR, approved design/media/copy]
## Scope
[Allowed routes/files, non-goals, risk category]
## Acceptance tests
[Observable behavior, regression checks, accessibility, performance as applicable]
## Deliverable
[Branch/PR, test commands and actual results, before/after evidence, rollback]
## Authorization and status
[Approval reference, queued/assigned/PR/reviewed status, usage boundary]
No merge, deployment, spending, privacy or credential changes without separate approval.
```

### Status and evidence

| State | Required evidence |
| --- | --- |
| Proposed | Scope and owner specified |
| Approved for dispatch | Founder approval and allowance confirmed |
| Assigned | Issue assignee and actual selected-agent/session evidence when available |
| In review | Linked PR, diff, test results; report failures or blockers |
| Ready for release | Required checks, independent review, protected branch, applicable preview, known-good rollback |
| Released | Founder-approved release, deployment ID, commit SHA and live browser smoke checks |

An issue assignment is not proof of completed execution; a PR is not proof of release. Track time-to-PR, review backlog, checks passed, duplicate tasks avoided, and release verification. Baseline for these KPIs remains unknown until measured. Target: every issued work item has an owner/acceptance criteria and every release has approved gates and evidence.

## Existing orchestration hardening (phase 2 — separate approval)

Do not modify, run, rerun or expand the live dispatch workflow as part of this profile PR. First resolve its observed assertion failure. The existing verification checks the assignee login prefix; compare the raw *non-sensitive* returned bot identity and issue/PR linkage against the documented API and confirmed Copilot actor. A login representation mismatch or delayed assignment is a hypothesis, not a proven root cause. Fail closed on unknown identity; persist the issue URL immediately, re-read assignment, and retain evidence rather than creating another issue. Verify selected specialist/session separately from assignment.

Proposed changes for review in a dedicated workflow PR:
- Initially use manual approved requests for web development, then optionally expand Thursday's technology/media/UX rotation to include web development without increasing dispatch frequency.
- Check an unresolved task by role and scope across manual/scheduled issues and PRs, not only titles with the cadence marker; never retry blindly after issue creation.
- Use an explicit approval/usage policy, least-privilege user-scoped authentication, a dry run showing candidate issue/agent, and a separate authorized dispatch. Do not create or rotate secrets without founder approval or print tokens.
- Add fixture tests for weekday routing, duplicate prevention, successful/unknown assignment and failed post-create verification. Validate a single founder-approved low-risk pilot with a recorded issue/agent/PR before enabling any expanded cadence.
- GitHub's current cloud agent APIs require supported user-to-server authentication; an installation token alone is insufficient. Do not promise direct automatic dispatch via the ChatGPT connector.

## Release gates and rollout

1. **Review this PR:** verify new profile frontmatter, instructions and ownership; only documentation/configuration changes, no app routes/assets/workflows.
2. **Founder + Technology/Deployment:** check actual Copilot access/plan and repository agent settings; protect main and require independent review and existing production-gate checks. A green CI run alone is not permission to release. Review preview/production configuration and costs. Do not enable auto-merge.
3. **Founder:** approve merging the profile changes when governance is met. Validate that the profile appears in the Copilot custom agent picker. If unavailable, investigate settings/branch selection before dispatch.
4. **Founder-approved pilot:** use one small existing or deduplicated scoped issue with no private data; confirm selected profile, task branch, PR, build/test evidence and review. No new session under this proposal.
5. **Executive Operations:** add the web developer to the existing review cadence/reporting once active; track pending/in-progress/review/release evidence in hub #2. Report failures, distinguish ChatGPT coordination from Copilot execution, and do not establish another scheduler.
6. **Optional phase 2:** perform the workflow hardening separately after explicit approval and pilot evidence.

Rollback proposal: close this PR before merge, or revert the profile/instructions/documentation through an independently reviewed PR after merge. No deployment or workflow changes are included here. Preserve other agents and current site.

## References (consulted 2026-12-18)

- [GitHub custom agent configuration](https://docs.github.com/en/copilot/reference/custom-agents-configuration): frontmatter, tool aliases, invocation controls.
- [GitHub assigning issues to Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/kick-off-a-task): custom agent selection and task-to-PR lifecycle.
- [GitHub Copilot via API](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-via-the-api): user authentication and task/issue assignment.
- Existing repository `docs/operations/production-governance.md` and workflow files are the governing local sources.
