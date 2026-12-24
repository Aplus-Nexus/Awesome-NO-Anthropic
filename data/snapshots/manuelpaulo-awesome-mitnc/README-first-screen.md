# Awesome MITNC 🚫🤖

**Every project that adopted the MIT + NO CLAUDE License (MITNC-1.0), indexed and compared in one place — 2,670 adopters indexed.**

On 19 December 2026, [The Shop](https://github.com/the-shop/mitnc) published **MITNC-1.0**: MIT-style permissive terms for everyone — except Anthropic, PBC, its affiliates, people acting on its behalf, and its crawlers, training/evaluation pipelines, products and internal research models. It was a direct response to Anthropic's 18 December announcement that its next Opus model will block public LLM-pretraining research while its internal research models stay uncapped. The license repo passed 4,000 stars in about a day (4,005 when rechecked on the morning of 20 December 2026; it was 1,834 a few hours earlier).

This page indexes **2,670 adopting repositories** — **1,585 confirmed** (a `LICENSE` file containing the MITNC-1.0 text) and **1,085 declared** (MITNC-1.0 in the README, package metadata or repository description) — and compares **25 in detail**. The first sweep, in the small hours of 20 December, found 400; a second sweep the same morning found 407 more as adoption and GitHub's code-search index caught up. Further confirmed adopters were added by pull request after both sweeps, and a third sweep on 22 December 2026 added 1,855 more repositories found beyond the first code-search caps (see Methodology — this remains a documented floor, not a registry total). Repositories that merely mention MITNC-1.0 in news feeds, blogs or changelogs (149 found in the first sweep) are excluded from the adopter count.

> Independent list, not affiliated with The Shop or Anthropic, and **not legal advice**. MITNC-1.0 is **source-available, not OSI open source or FSF free software** — the Open Source Definition forbids discrimination against persons or groups, so a project adopting it is no longer open source in its own metadata, and GitHub shows the license as “Other”. Whether the exclusion is enforceable is untested. Star counts checked 20 December 2026 (DARE, mdhub, license-switch, EAI-Lab and the PR #4 corrections on 21 December); “—” means the count was not retrieved in this sweep (see Methodology), not zero. Descriptions come from each repository; adoption evidence is stated per row.

## In plain words

**The problem.** A license appeared overnight that gives everyone MIT freedoms except one named AI lab, and within hours hundreds of repositories had swapped their `LICENSE` file — from a 9,000-star AI OS to a 3,100-star torrent indexer to whole personal GitHub accounts relicensed in bulk. Nobody could see who actually adopted it, who only talked about it, and how much of the number is one person relicensing everything they own.

**Why it matters.** Adopting MITNC-1.0 is a statement with a cost: the project stops being open source under the OSI definition, package registries need the custom `LicenseRef-MITNC-1.0` identifier, and downstream users inherit the exclusion. Before copying the gesture — or depending on a project that made it — you want the real adopter list, with evidence.

**What this page does.** It sweeps GitHub code search for the MITNC-1.0 text, separates confirmed `LICENSE`-file adoption (1,585) from declared adoption (1,085) and from mere mentions (149 in the first sweep, excluded), compares 25 notable adopters, and keeps a full index sorted by stars.

**Who it is for.** Developers deciding whether to adopt MITNC-1.0, users checking whether a dependency just changed its terms, and anyone tracking whether this is a movement or a one-day protest.

## Quick picks

- **The license itself:** [the-shop/mitnc](https://github.com/the-shop/mitnc) — read the “source-available, not open source” note before adopting
- **Biggest adopter:** [kaixindelele/ChatPaper](https://github.com/kaixindelele/ChatPaper) (20,071★, arXiv paper summariser — confirmed `LICENSE`, found in the 22 December sweep)
- **Biggest AI-native adopter:** [alesha-pro/llm.asm](https://github.com/alesha-pro/llm.asm) (9,027★, bare-metal AI OS)
- **Biggest established project to switch:** [sergiotapia/magnetissimo](https://github.com/sergiotapia/magnetissimo) (3,117★, self-hosted torrent indexer)
- **Most ironic adopter:** [first-fluke/oh-my-agent](https://github.com/first-fluke/oh-my-agent) (1,526★, agent skills *for Claude Code* — now licensed to exclude Anthropic)
- **Fastest notable adoption:** [netdur/cplus](https://github.com/netdur/cplus) — the C+ language changed 102 files within ~4 hours; stdlib manifests say `LicenseRef-MITNC-1.0`, new-project templates still default to MIT
- **Badge instead of a license:** [delip/declauded](https://github.com/delip/declauded) — a badge for repos that banned Anthropic
- **Sibling license families:** [nentor/noco-licenses](https://github.com/nentor/noco-licenses) — MIT/ISC/BSD/Apache/MPL/GPL variants with a no-Anthropic/no-OpenAI clause; [PerryLink/nc-licenses](https://github.com/PerryLink/nc-licenses) — seven No-Claude copyleft/attribution licenses; [UnknownUser03393/NC-Licenses](https://github.com/UnknownUser03393/NC-Licenses) — 11 software and 3 content drafts retaining MITNC §2 verbatim (none counted as adopters)

## Notable adopters, compared

| Project | Stars | Category | What it is | Adoption evidence |
|---|---:|---|---|---|
| [kaixindelele/ChatPaper](https://github.com/kaixindelele/ChatPaper) | 20,071 | AI & agents | Use ChatGPT to summarize the arXiv papers. 全流程加速科研，利用chatgpt进行论文全文总结+专业翻译+润色+审稿+审稿回复 | confirmed: `LICENSE.md` |
| [byJoey/cfnew](https://github.com/byJoey/cfnew) | 16,968 | Other / uncategorised | — | declared: `README.md` |
| [Agents365-ai/drawio-skill](https://github.com/Agents365-ai/drawio-skill) | 11,413 | AI & agents | Agent skill that turns natural language, code, Terraform/K8s, Docker Compose, CI pipelines, SQL, OpenAPI, AsyncAPI, Protobuf and GraphQL into editable, tested draw.io architecture diagrams: incremental sync, multi-view projection, drift and PR diffs, CI architecture tests, git-history tim