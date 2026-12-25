# Awesome MITNC 🚫🤖

**Every project that adopted MITNC — MIT + No Capture (MITNC-1.1) and the original MIT + NO CLAUDE (MITNC-1.0) — indexed and compared in one place: 2,750 adopters indexed.**

On 19 December 2026, [The Shop](https://github.com/the-shop/mitnc) published **MITNC-1.0**: MIT-style permissive terms for everyone except one named AI company, in response to that company restricting public LLM-pretraining research while its internal models stayed uncapped. On **24 December 2026** it published **MITNC-1.1, “MIT + No Capture”**: no company or product is named. NC means No Capture, not NonCommercial — commercial use, forks and resale stay free for everyone who is not an Excluded Party. Exclusion is now conduct-based: a lab that trains on public knowledge and then (i) blocks or degrades lawful public research while its internal model stays unrestricted, or (ii) VIP-gates frontier models to a hand-picked few, loses the license; stop the conduct, and 30 days of verifiable cure restore prospective rights. Safe harbors cover open weights, narrow safety safeguards, law, limited red-team windows and published pricing/quotas. The 1.0 text is frozen at `versions/MITNC-1.0/LICENSE`; copies already released under 1.0 stay under 1.0, and upgrading needs the copyright holder's (or every contributor's) consent. The license repo stood at 24,212 stars when rechecked on 25 December 2026.

This page indexes **2,750 adopting repositories** — **1,669 confirmed** (license text in a `LICENSE` file) and **1,081 declared** (README, package metadata or description) — and compares **25 in detail**. By version: **83 confirmed MITNC-1.1 adopters** found in the 25 December sweep (79 new to this index, 4 upgrades from 1.0; biggest: extesy/hoverzoom, 2,104★) and **2,667 indexed under MITNC-1.0**. The 1.0 population is still far larger in raw code search (4,544 `LICENSE` files containing MITNC-1.0 vs 86 for MITNC-1.1 on 25 December) — most adopters have not upgraded, and this index does not pretend otherwise. Sweeps: 400 found in the small hours of 20 December, 807 that morning, 2,670 on 22 December, and the 1.1 sweep plus pull requests #12–#14 on 25 December (see Methodology — a documented floor, not a registry total). Mention-only repositories (149 in the first sweep) are excluded.

> Independent list, not affiliated with The Shop, and **not legal advice**. Both versions are **source-available, not OSI open source or FSF free software** — the Open Source Definition forbids discrimination against persons or groups, so an adopting project is no longer open source in its own metadata, and GitHub shows the license as “Other”. Whether either exclusion is enforceable is untested; 1.1 status depends on verifiable conduct, with no blacklist or registry. “—” means a star count was not retrieved, not zero. Descriptions come from each repository; evidence and version are stated per row.

## In plain words

**The problem.** A license appeared overnight giving everyone MIT freedoms except one named AI lab, and hundreds of repositories swapped their `LICENSE` file within hours. Five days later the license changed its own rule: no names, exclusion by conduct — capture public knowledge, then lock the public out, and you lose the license. Nobody could see who adopted which version, who upgraded, who only talked about it, and how much of the number is one person relicensing everything they own.

**Why it matters.** Adopting MITNC is a statement with a cost: the project stops being open source under the OSI definition, registries need the custom `LicenseRef-MITNC-1.0` / `LicenseRef-MITNC-1.1` identifier, and downstream users inherit the exclusion. The version matters too — 1.0 names a company, 1.1 judges conduct and lets a cured lab back in after 30 days. Before copying the gesture, or depending on a project that made it, you want the real adopter list, by version, with evidence.

**What this page does.** It sweeps GitHub code search for both license texts, separates confirmed `LICENSE`-file adoption (1,669) from declared adoption (1,081) and from mere mentions (149, excluded), marks the 83 confirmed MITNC-1.1 adopters, compares 25 notable adopters, and keeps a full index sorted by stars.

**Who it is for.** Developers deciding whether to adopt MITNC-1.1 or upgrade from 1.0, users checking whether a dependency just changed its terms, and anyone tracking whether this is a movement or a one-week protest.

## Quick picks

- **The license itself:** [the-shop/mitnc](https://github.com/the-shop/mitnc) — MITNC-1.1 (No Capture) since 24 December 2026; 1.0 frozen under `versions/`
- **Biggest adopter overall:** [kaixindelele/ChatPaper](https://github.com/kaixindelele/ChatPaper) (20,071★, arXiv paper summariser — MITNC-1.0, confirmed `LICENSE`)
- **Biggest MITNC-1.1 adopter so far:** [extesy/hoverzoom](https://github.com/extesy/hoverzoom) (2,104★, Chrome image-zoom extension — confirmed `LICENSE`, found 25 December)
- **Biggest AI-native adopter:** [alesha-pro/llm.asm](https://github.com/alesha-pro/llm.asm) (9,027★, bare-metal AI OS — MITNC-1.0)
- **Biggest established project to switch:** [sergiotapia/magnetissimo](https://github.com/sergiotapia/magnetissimo) (3,117★, self-hosted torrent indexer — MITNC-1.0)
- **Most ironic adopter:** [first-fluke/oh-my-agent](https://github.com/first-fluke/oh-my-agent) (1,526★, agent skills for coding agents — MITNC-1.0)
- **Fastest notable adoption:** [netdur/cplus](https://github.com/netdur/cplus) — the C+ language changed 102 files within ~4 hours of 1.0; manifests say `LicenseRef-MITNC-1.0`, templates still default to MIT
- **Sibling license families (not counted):** [nentor/noco-licenses](https://github.com/nentor/noco-licenses), [PerryLink/nc-licenses](https://github.com/PerryLink/nc-licenses), [UnknownUser03393/NC-Licenses](https://github.com/UnknownUser03393/NC-Licenses)

## MITNC-1.1 early adopters

83 repositories carry the MITNC-1.1 text in a license file (25 December sweep; no declared-onl