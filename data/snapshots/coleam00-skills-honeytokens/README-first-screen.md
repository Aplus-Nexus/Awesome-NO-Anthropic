# Cole's AI Skills

The skills I actually use to build software with coding agents. Straight out of my `.claude/skills/` folder.

## What this is

A skill is a folder with a `SKILL.md` in it: a name, a description of when to use it, and the procedure the agent
should follow. Your agent loads the description at startup and pulls in the full skill only when the work matches.
That's the whole idea, and it's why skills scale where a 2,000-line `CLAUDE.md` doesn't.

These skills build on the AI Layer from my [Agentic Coding course](https://dynamous.ai). They're built around one
loop I run on nearly every ticket:

**prime → plan → implement → validate → review → commit → PR**

Around that loop sit the pieces that feed it (PRD, architecture, epic slicing), the pieces that run it in parallel
(worktrees), and the meta-skills that let you build more of your own AI Layer (rules, hooks, skills, opportunity
scans).

Nothing here is a framework. Each skill is a plain markdown file you can read in two minutes, disagree with, and
edit. That's the point: read them, take the ones that fit how you work, rewrite the rest.

## Bring them in

### As a Claude Code plugin (easiest, stays updated)

Run these two commands inside Claude Code:

```
/plugin marketplace add coleam00/skills
/plugin install skills@cole-medin
```

That's it. The skills are managed and read-only, and `/plugin marketplace update` pulls new ones as I add them.
Plugin skills are namespaced, so you invoke them as `/skills:piv-implement`.

Only the descriptions stay in context; the bodies load when a skill fires. Run `claude plugin details skills`
to see the current per-skill breakdown, and disable the plugin any
time with `/plugin`.

> **If that first command fails with `Permission denied (publickey)`:** the `owner/repo` shorthand prefers SSH,
> and your SSH key isn't authenticating to GitHub. Recent Claude Code versions detect that and fall back to HTTPS
> on their own. If yours doesn't, pass the HTTPS URL directly, which needs no key:
>
> ```
> /plugin marketplace add https://github.com/coleam00/skills.git
> ```
>
> Setting `CLAUDE_CODE_PLUGIN_PREFER_HTTPS=1` in your environment makes the shorthand use HTTPS permanently.

### As editable files, in any agent

```bash
npx skills add coleam00/skills                             # everything
npx skills add coleam00/skills --list                      # see what's here first
npx skills add coleam00/skills --skill piv-plan-implementation piv-implement piv-validate
```

Add `-g` to install globally (`~/.claude/skills/`) instead of into the current project. This route writes real
files into your repo, so you can edit them, which is what I'd actually recommend once you know which ones you keep
reaching for.

### Or just clone and copy

They're only markdown files:

```bash
git clone https://github.com/coleam00/skills.git
cp -r skills/.claude/skills/piv-implement your-project/.claude/skills/
```

### Or ask your agent

This works fine too:

> Clone https://github.com/coleam00/skills, look at the skills in `.claude/skills/`, and copy the ones
> that fit this project into my `.claude/skills/` folder. Tell me which ones you picked and why.

For the last two, restart your session (or run `/skills`) and they'll show up.

## The skills

**Prime: load the right context, and only that**

| Skill | What it does |
|---|---|
| `prime-codebase` | Orients the agent in a codebase before planning or implementing |
| `prime-backend` | Same, scoped to API routes, services, and the data layer |
| `prime-frontend` | Same, scoped to components, routing, state, and styling |

**Plan: intent before implementation**

| Skill | What it does |
|---|---|
| `plan-create-prd` | Interviews you into a problem-first PRD. Intent, never engineering decisions |
| `one-problem-prd` | Focuses the next release on ONE problem for ONE user, with how you'll measure success in production, at the top of the PRD. Starts from a brain dump, an existing app, or a PRD that needs priorities. Everything else goes under Later |
| `plan-architecture` | A working session on *how* to build it: stack, data shape, trade-offs, risks |
| `plan-with-priorities` | Elicits what matters before recommending options, with small spikes and explicit tradeoffs |
| `piv-slice-epic` | Slices an epic plus its architecture into PIV-sized tickets with a dependency graph |
| `plan-create-stories` | Turns a PRD into a real backlog in Jira or GitHub |

**The PIV loop: plan, implement, validate**

| Skill | What it does |
|---|---|
| `piv-plan-implementation` | Deep codebase analysis plus research into a one-pass-ready implementation plan |
| `piv-implement` | Executes that plan task-by-task, validating at every step |
| `piv-validate` | Runs the project's full suite and returns one PASS/FAIL verdict |
| `piv-review-changes` | Pre-commit technical review of what changed |
| `piv-fix-review-findings` | Triages review findings. You decide what gets fixed now vs deferred |
| `piv-commit` | One atomic, conventionally-tagged commit |
| `piv-create-pr` | Pushes the branch and opens the PR with a real body |
| `piv-review-pr` | The agentic gate on an open PR: fresh eyes, severity-ranked, posted to GitHub |
| `piv-run-full-loop` | Chains the core loop end-to-end from a single feature description |

**Issues: diagnose before you fix**

| Skill | What it does |
|---|---|
| `piv-investigate-issue` | Parallel investigation of a GitHub issue into an evidence-backed RCA |
| `piv-implement-issue` | Implements the fix from that RCA, with regression tests |

**Parallel work**

| Skill | What it does |
|---|---|
| `worktree-create` | Spins up N git worktrees, each configured, installed, and health-checked |
| `worktree-merge` | Integrates those branches through one safe integration branch |

**Build your own AI Layer: the meta-skills**

| Skill | What it does |
|---|---|
| `rules-create-global` | Derives a lean root `CLAUDE.md` from your codebase or your specs. The customizable `/init` |
| `r