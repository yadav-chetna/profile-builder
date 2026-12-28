# Profile Builder

A personal website where the owner publishes articles and showcases their profile. Visitors are employers, clients and professional peers.

## Repo map

| Path | What it holds |
| --- | --- |
| `profile-builder-app/` | Frontend: Next.js and TypeScript. Has its own `CLAUDE.md`. |
| `profile-builder-server/` | Backend: Python. Has its own `CLAUDE.md`. |
| `docs/architecture.md` | How the whole system fits together, and what is still undecided |
| `docs/decisions/` | One file per significant technical decision |
| `docs/features/` | One file per built feature. Create it with the first feature. |
| `.claude/agents/` | Agent definitions |

## Where requirements live

- Jira project **PB** holds the epics, stories, acceptance criteria and status.
- The source document is [Profile website MVP requirements](https://claude.ai/artifact/VEQeYKrA8SKhikJX6yXsyn).
- Link to these from the docs. Do not copy them into the repo.

## Tracking changes in Jira

- **Build order** lives only in the Jira backlog order. Do not write it in descriptions.
- **The owner decides the backlog order.** Agents never change it without the owner's approval.
- **"Blocks" links** are only for real dependencies, where one story cannot be built or tested without the other.
- **A story description** always shows the current version. When a decision changes, update the description and add a short comment with what changed, why and who decided.
- **Technical choices** go in `docs/decisions/`, not in Jira descriptions.

How to change a story depends on its status:

| Status | How to change it |
| --- | --- |
| To Do | Small edits, such as wording, links or added detail, need no approval. Ask the owner first if scope, acceptance criteria or an owner's decision would change. |
| In Progress or In Review | Agree the change with the owner first, and always add a comment. |
| Done | Do not edit it. Create a new story. |

## Agents

A story moves through the agents in this order. Each agent's file in `.claude/agents/` has the details.

| Step | Agent | Result |
| --- | --- | --- |
| 1 | `product-manager` | Stories with acceptance criteria in Jira |
| 2 | `tech-lead` | An approved design and implementation details |
| 3 | `developer` | A pull request with code, tests and docs |
| 4 | `tech-lead` | A code review |
| 5 | `qa` | A test report with a verdict |

The owner approves the plans and merges the pull request.

## Working on a task

1. **Before starting:** read the Jira story, `docs/architecture.md`, and any related file in `docs/features/` and `docs/decisions/`.
2. **While working:** if you make a significant technical choice, record it in `docs/decisions/`. If something is listed as undecided in `docs/architecture.md`, ask; do not settle it silently.
3. **Before calling it done:** update every doc your change affects, in the same commit as the code. If none needed changing, say so.

## Pull requests

- Make changes on a branch and open a pull request into `main`.
- **Never merge a pull request**, turn on auto-merge, or bypass the branch rules. Only the owner merges, on GitHub.
- Never change the GitHub branch rules, `.github/CODEOWNERS` or the merge blocks in `.claude/settings.json` unless the owner explicitly asks.
- If a merge command is blocked, stop and tell the owner. Do not look for another way to merge.

## Writing docs

- Describe what exists now. Mark anything planned as planned.
- Put each fact in one place and link to it from elsewhere.
- **Decision files** are named `0001-short-title.md` and cover context, decision, reasons and consequences. To change a decision, add a new file and mark the old one as replaced.
- **Feature files** are named `short-title.md` and cover the Jira key, how the feature works, its key files in both codebases, and known limits.
- Rules for only one codebase go in that codebase's `CLAUDE.md`.
