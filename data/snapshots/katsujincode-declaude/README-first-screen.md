# DeClaude

**Take control of Claude Code. Save tokens. Work smarter.**

Claude Code is incredible, but it comes with overhead. Every tool, every capability, every feature costs tokens - before you even type your first message.

DeClaude fixes that.

---

## Table of Contents

- [The Problem](#the-problem-your-context-window-is-already-half-gone)
- [The Solution](#the-solution-18-tokens-total)
- [What is DeClaude?](#what-is-declaude)
- [Why This Tool Needs to Exist](#why-this-tool-needs-to-exist)
- [Features](#features)
  - [Profile System](#profile-system)
  - [18 Tools, Your Choice](#18-tools-your-choice)
  - [CLI Flags](#cli-flags-with-real-options)
  - [Six Shells, Six Agents](#six-shells-six-agents-aspirational)
  - [Smart Install Script](#smart-install-script)
  - [Explain Mode](#explain-mode)
- [Beginner vs Expert Mode](#beginner-vs-expert-mode)
- [**Quick Start**](#quick-start) ← **Start here!**
- [Help Wanted: Multi-Agent Support](#we-need-your-help-multi-agent-support)
- [Privacy & Security](#privacy--security)
- [Development](#development)
- [Contributing](#seriously-we-need-contributors)
- [License](#license)

---

## The Problem: Your Context Window is Already Half Gone

<img src="screenshots/lean-setup-standard.png" align="right" width="450" alt="An extremely lean Claude Code setup still uses 49k tokens">

This screenshot shows an **extremely lean setup** - no MCP servers, no complex CLAUDE.md files, minimal configuration. Even then:

- **49k tokens already used** (24% of your context)
- System prompt: 2.2k tokens
- Memory files: 1.7k tokens
- Autocompact buffer: 45k tokens
- **Free space: only 151k (75.6%)**

**Most users are far worse off.** Add MCP servers, skills, custom CLAUDE.md files, plugins, and multiple tools? You're looking at **60-80k tokens** consumed before you start. Some power users report starting conversations with **100,000+ tokens already used** - half their context gone before typing a single message.

That's every compacting event. Every context refresh. Every new conversation.

If you're burning through hundreds of millions or billions of tokens a week, that overhead is costing you real money and real productivity.

<br clear="both">

---

## The Solution: 18 Tokens. Total.

<img src="screenshots/token-savings.png" align="right" width="450" alt="DeClaude extreme setup">

With DeClaude's extreme configuration (Bash-only + custom system prompt):

- **0k/200k tokens (0%)**
- System prompt: **10 tokens**
- Messages: 8 tokens
- **Free space: 200k (100.0%)**

That's essentially **zero overhead**. Your entire context window is yours.

**The math:**
- Standard Claude Code: 49,000 tokens used before you start
- DeClaude extreme: 18 tokens
- **Savings: 49,000 tokens. Every. Single. Time.**

At scale, this is transformative. If you're hitting context limits, if you're watching costs climb, if you're tired of Claude forgetting things mid-conversation - this is why.

*(The `--system-prompt` flag lets you override Claude's default prompt. Combined with using the Bash tool as an all-in-one tool to accomplish almost anything via simple commands, you get virtually unlimited context.)*

<br clear="both">

---

## What is DeClaude?

Did you know Claude Code has flags to control which tools it can use?

Most people don't. Buried in the CLI documentation are `--allowedTools` and `--disallowedTools` flags that let you specify exactly which of Claude's 18 tools are available. Want Claude to only use Bash? Want to disable file editing? Want a read-only research mode? The capability exists - it's just nearly impossible to use.

**DeClaude makes it usable.** It's a visual command generator that creates custom Claude Code shell functions:

1. Check boxes for the tools you want
2. Set your flags
3. Copy one command
4. Now `declaude` runs your custom config, `declaude RESET` restores full access

It's the missing control panel for Claude Code's tool system.

---

## Why This Tool Needs to Exist

Claude Code's built-in tool management is... a nightmare. The flags exist (`--allowedTools`, `--disallowedTools`), but actually using them?

### The Persistence Problem

Here's what most people don't realize: **these flags are permanent**. When you run `claude --disallowedTools "Bash"`, Bash doesn't just get disabled for that session - it gets added to your config. Permanently. Until you explicitly re-enable it.

This means:

- Disable a tool once, it stays disabled forever
- To re-enable it, you need to know the exact flag syntax
- **There's no command to check which tools are currently disabled** - you only find out when you try to use a tool and it fails
- The only way to verify your setup is to try each tool individually
- No visual indicator, no status command, nothing

**The workflow for manually managing tools:**

1. Remember which of the 18 tools you want enabled
2. Remember which you want disabled
3. Type them all correctly (one typo and it silently fails)
4. Launch Claude
5. Try to use a tool... did it work? Is it disabled? Who knows?
6. Realize something's wrong mid-conversation
7. Close Claude
8. Retype the entire command with a guess at the fix
9. Repeat until you give up

Nobody is doing this. I guarantee less than 1% of Claude Code users even know these flags exist, let alone use them regularly. And nobody is going to manually type `--allowedTools "Bash,Read,Edit,Write,Glob,Grep" --disallowedTools "Task,TaskOutput,KillShell,WebFetch,WebSearch..."` every time they want to switch workflows.

### What DeClaude Does

- **Visual toggles** - see exactly what's enabled/disabled at a glance
- **Profile system** - save configurations, switch workflows with a single word
- **Both flags always set** - every command sets a complete, known state - no surprises, no persistence issues
- **RESET profile** - one command to restore full Claude Code functionality
- **Automated installation** - one-liner install scripts that detect your shell, back up your config, and set everything up
- **Exp