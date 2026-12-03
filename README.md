# Registration App: guardrail hunt

A small, **fictional** event registration app (think: signing up for a convention workshop), set up for safe AI-assisted (agentic) development. It is the guardrail hunt for the training *AI-Assisted SDLC: Agentic Development with Privacy by Design*.

> **This copy has 10 guardrails broken on purpose.** Find each one, fix it, and name the item on the guardrail checklist that it broke. They hide in the code, the tests, the specs, the agent files and the project settings.

All data in this repo is **synthetic**. Never add real personal information.

> **Sample only.** This is a fictional training project, not an MICT system. The rules, roles, constitution and processes in these files are examples written for the training. They are not official MICT policy and have not been formally approved.

## How to play

1. Click **Use this template** → **Create a new repository** to get your own copy.
2. Open it in VS Code with GitHub Copilot (model training off).
3. Hunt with the Reviewer and the Privacy & Security Checker agents (or `/review-diff`). Run `npm test` and `npm run scan` too.
4. Fix each problem with the Builder agent, and keep a list: **file · what was wrong · which checklist item it broke**.
5. Compare your list with the pair next to you.

## The phases, and who decides

| Step | Who | Output |
| --- | --- | --- |
| Write the spec | Spec Writer agent (`/new-feature`) | `specs/<id>/spec.md` |
| New personal data? | **Person: privacy reviewer** (only if the spec adds a field) | sign-off in the spec |
| Plan the build | Planner agent | `specs/<id>/plan.md` |
| Approve the plan | **Person: project lead** | status line in the plan |
| Build with fake data | Builder agent | code and tests |
| Test and review | Reviewer agent (`/review-diff`) | `specs/<id>/review.md` |
| Scan for secrets and personal data | Privacy & Security Checker agent | `specs/<id>/privacy-check.md` |
| Decide the merge | **Person: named reviewer** | the merge |
| Record what happened | **Person** | `docs/audit-log.md` |

In Copilot Chat, choose an agent from the agent picker (Spec Writer, Planner, Builder, Reviewer, Privacy & Security Checker), or type `/` and choose a skill such as `/new-feature`. When an agent finishes, pick the next agent yourself and tell it which `specs/<id>/` folder to use.

## Where the rules live

- `docs/constitution.md`: the rule of rules. If anything conflicts with it, it wins.
- `docs/data-inventory.md`: every piece of personal data the app holds, why, and for how long.
- `.github/instructions/`: rules for privacy, secrets, test data and approved tools.
- `.github/agents/`: one agent per phase, each with only the tools it needs.
- `.github/skills/`: reusable commands you run by typing `/` (`/new-feature`, `/fix-bug`, `/synthetic-data`, `/review-diff`).

## Commands

| Command | What it does |
| --- | --- |
| `npm test` | Runs the tests |
| `npm run scan` | Scans code and tests for mobile numbers and emails |
| `npm run build` | Copies the app into `dist/` |
| `npm start` | Runs the app at http://localhost:3000 (no install needed) |

Pull requests also run the tests, a secret scan (gitleaks) and the personal data scan.
