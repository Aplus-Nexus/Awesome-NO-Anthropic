
<p align="center">
  <a href="https://badge.fury.io/py/autorubric">
    <img src="https://badge.fury.io/py/autorubric.svg" alt="PyPI version" />
  </a>
  <a href="https://pypi.python.org/pypi/autorubric">
    <img src="https://img.shields.io/pypi/pyversions/autorubric.svg" alt="Python versions" />
  </a>
  <a href="https://autorubric.org">
    <img src="https://img.shields.io/badge/site-autorubric.org-blue.svg" alt="Website" />
  </a>
  <a href="https://arxiv.org/abs/2603.00077">
    <img src="https://img.shields.io/badge/arXiv-2603.00077-<COLOR>.svg" alt="arXiv" />
  </a>
  <a href="https://github.com/delip/autorubric/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/License-MITNC--1.0-red.svg" alt="License: MITNC-1.0" />
  </a>
  <a href="https://github.com/delip/declauded">
    <img src="https://raw.githubusercontent.com/delip/declauded/main/declauded.svg" alt="declauded" />
  </a>
</p>

# AutoRubric

A Python library for evaluating text outputs against weighted criteria using AI judges such as LLMs and decision models.

```bibtex
  @inproceedings{rao2026autorubric,
        title={Autorubric: A Unifying Framework for Rubric-Based LLM Evaluation on Non-Verifiable Tasks},
        author={Delip Rao and Chris Callison-Burch},
        booktitle={Conference on Language Modeling (COLM)},
        year={2026},
        eprint={2603.00077},
        archivePrefix={arXiv},
        url={https://arxiv.org/abs/2603.00077},
  }
```

---


## Installation

```bash
pip install autorubric
```

[Decision-model judges](https://autorubric.org/docs/cookbook/decision-models/) from OpenAI, Gemini and OpenRouter need no extra, only the provider's key (`OPENAI_API_KEY`, `GEMINI_API_KEY`, `OPENROUTER_API_KEY`). For TypeSafe's Jev, install the TypeSafe extra and set its key:

```bash
pip install 'autorubric[typesafe]'
export TYPESAFE_API_KEY=your_key_here
```

To install every optional extra at once:

```bash
pip install 'autorubric[all]'
```

## Quick Example

```python
import asyncio
from autorubric import Rubric, LLMConfig, DecisionModelConfig
from autorubric.graders import CriterionGrader

async def main():
    grader = CriterionGrader(judge_model_config=LLMConfig(model="openai/gpt-5.6-luna"))
    # Or let a decision model grade the whole rubric in one request:
    # grader = CriterionGrader(judge_model_config=DecisionModelConfig(model="openai/gpt-6-luna"))
    # grader = CriterionGrader(judge_model_config=DecisionModelConfig(model="jev-latest"))  # pip install 'autorubric[typesafe]'

    rubric = Rubric.from_dict([
        {"weight": 10.0, "requirement": "States NMC cell-level energy density in the 250-300 Wh/kg range"},
        {"weight": 8.0, "requirement": "Identifies LFP thermal runaway threshold (~270°C) as higher than NMC (~210°C)"},
        {"weight": 6.0, "requirement": "States LFP cycle life advantage (2000-5000 cycles vs 1000-2000 for NMC)"},
        {"weight": -15.0, "requirement": "Incorrectly claims LFP has higher gravimetric energy density than NMC"}
    ])

    result = await rubric.grade(
        to_grade="""NMC cathodes (LiNixMnyCozO2) achieve 250-280 Wh/kg at the cell level,
        while LFP (LiFePO4) typically reaches 150-205 Wh/kg. However, LFP offers superior
        thermal stability with decomposition onset at ~270°C compared to ~210°C for NMC,
        and delivers 2000-5000 charge cycles versus 1000-2000 for NMC.""",
        grader=grader,
        query="Compare NMC and LFP cathode materials for EV battery applications.",
    )

    # result.score is `float | None` (None if the grade failed or no criterion was left
    # to score); guard before formatting.
    print(f"Score: {result.score:.2f}" if result.score is not None else "Score: n/a")
    for criterion in result.report:
        print(f"  [{criterion.final_verdict}] {criterion.criterion.requirement}")

asyncio.run(main())
```

## Documentation

Full documentation, API reference, and a cookbook with several dozen recipes are available at **[autorubric.org](https://autorubric.org/)**.

| Resource      | Link                                                                  |
| ------------- | --------------------------------------------------------------------- |
| Project site  | [autorubric.org](https://autorubric.org)                              |
| API reference | [autorubric.org/docs/api](https://autorubric.org/docs/api/)           |
| Cookbook      | [autorubric.org/docs/cookbook](https://autorubric.org/docs/cookbook/) |
| Upgrade notes | [upgrade-notes/](https://github.com/delip/autorubric/tree/main/upgrade-notes), one file per release |

## Using AutoRubric in Claude Code, Codex, Gemini CLI, and other coding agents

AutoRubric's documentation is indexed by [Context7](https://context7.com/websites/autorubric), so you can give your coding agent live access to the current API reference and cookbook. With it connected, the agent writes correct, idiomatic AutoRubric code — right imports, the async grading API, weighted criteria, ensemble and multi-choice config — instead of guessing from stale memory.

### 1. Connect the Context7 MCP server

Get a free API key at [context7.com/dashboard](https://context7.com/dashboard), then add the server to your agent (swap in your key):

**Claude Code**

```bash
claude mcp add --scope user --header "CONTEXT7_API_KEY: YOUR_API_KEY" \
  --transport http context7 https://mcp.context7.com/mcp
```

**Codex CLI**

```bash
codex mcp add context7 -- npx -y @upstash/context7-mcp --api-key YOUR_API_KEY
```

**Gemini CLI** — add to `~/.gemini/settings.json`:

```json
{
  "mcpServers": {
    "context7": {
      "httpUrl": "https://mcp.context7.com/mcp",
      "headers": { "CONTEXT7_API_KEY": "YOUR_API_KEY" }
    }
  }
}
```

**Other clients** (Cursor, VS Code, Windsurf, Zed, …): run `npx ctx7 setup`, or see the [full client list](https://context7.com/docs/resources/all-clients). The underlying package is `@upstash/context7-mcp`.

### 2. Point the agent at AutoRubric

Reference the library i