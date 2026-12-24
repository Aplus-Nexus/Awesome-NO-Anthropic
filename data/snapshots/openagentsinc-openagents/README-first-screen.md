# OpenAgents

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)

OpenAgents builds open coding agents, apps, and protocols that people can own, inspect, self-host, and extend across macOS, Linux, Windows, Web, iOS, Android, and the CLI.

[openagents.com](https://openagents.com/) · [iOS TestFlight](https://testflight.apple.com/join/dvQdns5B) · [Encryption & PQC](docs/encryption/README.md) · [Coax](https://github.com/OpenAgentsInc/coax) · [Psionic](https://github.com/OpenAgentsInc/psionic) · [Books](docs/books/README.md) · [Contributing](CONTRIBUTING.md)

## Architecture & Repository Layout

This repository is organized into 8 top-level directories combining a unified `MITNC-1.0` **TypeScript / Effect v4 / `@effect/ui`** `pnpm` workspace (`apps/` + `packages/`) with deterministic **Coax** runtime, CLI, and protocol libraries (`runtime/` + `protocols/`):

| Directory | Purpose |
| --- | --- |
| `apps/` | Shipped product apps: [Desktop](apps/desktop/README.md) (Electron), [Web & Control Plane](apps/web/README.md), [iOS](apps/ios/README.md), [Android](apps/android/README.md), [CLI](apps/cli/README.md), and `apps/daemon/` (`openagents-host`) |
| `packages/` | Shared `MITNC-1.0` Effect v4 workspace packages under `@openagentsinc/*` |
| `runtime/` | OpenAgents product Coax libraries (`agent/`, `dictation/`, `inky/`, `microcoder/`, `workos/`, `cloud/`, `local/`, `project/`, `repo/`, `boat/`, `access/`, `convex-sync/`, `gateway/`, and `#authority` money/policy rules in [`runtime/pay/`](runtime/pay/INVARIANTS.md)) |
| `protocols/` | [Bitcoin](protocols/bitcoin/README.md), [Nostr](protocols/nostr/README.md) (pinned NIPs, relay, examples, harnesses), and [Protocol schemas & wire registry](protocols/proto/README.md) |
| `docs/` | Architecture ([bounded contexts](docs/architecture/contexts.md)), [Encryption & Post-Quantum Spec](docs/encryption/README.md) ([current implementation](docs/encryption/05-implementation-reference.md)), [OpenAgents Protocol Spec](docs/protocol/openagents-protocol-spec.md), [cross-cutting invariants](docs/INVARIANTS-CROSS-CUTTING.md), [repository map & command reference](docs/REPO-MAP.md), and [repository books](docs/books/README.md) |
| `evals/` | Automated evaluation suites (`session-history/` ATIF-v2.0 friction pipeline, `terminal-bench/`, `subagent-bench/`, `paper-lab/`) |
| `scripts/` | Repo entrypoints (`check.sh`, `check-books.sh`, `proto.sh`, `bump-vendor.sh`, `join-pylon.sh`, NIP sync) |
| `vendor/` | Pinned open-source git submodules resolved via [`coax.toml`](coax.toml) (`@coax` → [`OpenAgentsInc/coax`](https://github.com/OpenAgentsInc/coax), `@psionic` → [`OpenAgentsInc/psionic`](https://github.com/OpenAgentsInc/psionic)) |

### Companion Open-Source Repositories

- [**OpenAgentsInc/coax**](https://github.com/OpenAgentsInc/coax) (`vendor/coax`, `@coax`) — The Coax systems programming language and compiler: bounded compile-time verification (`#test`, `#forall`), `#authority` mutation checking, and C11 / Wasm / Metal / CUDA / WGSL backends.
- [**OpenAgentsInc/psionic**](https://github.com/OpenAgentsInc/psionic) (`vendor/psionic`, `@psionic`) — Pure-Coax machine-learning inference and training engine for Metal, CUDA, and CPU.

## Apps

All graphical product surfaces share one Effect v4 / `@effect/ui` frontend (`apps/web/` + `packages/@openagentsinc/*`):

- **Desktop ([`apps/desktop/`](apps/desktop/README.md)):** Cross-platform Electron app (`electron-vite`, `electron-builder`) embedding `@openagentsinc/agent` (`@opencode/sdk/effect`), `@openagentsinc/ui`, WorkOS auth, and Convex sync across macOS, Linux, and Windows.
- **Web & Control Plane ([`apps/web/`](apps/web/README.md)):** Self-hostable `@effect/ui` Agent Development Environment (ADE), mobile WebView SPA (`pnpm build:mobile`), Effect MCP 2026 server, Confect/Convex control plane, and open sandbox runtime (`Dockerfile.sandbox`).
- **iOS ([`apps/ios/`](apps/ios/README.md)):** Thin native SwiftUI shell hosting the bundled `@effect/ui` mobile SPA (`WKWebView`, zero `.wasm`), native auth/Keychain vault, voice dictation, and headless Coax policy bridge (`ios-app.coax`). Available on [TestFlight](https://testflight.apple.com/join/dvQdns5B).
- **Android ([`apps/android/`](apps/android/README.md)):** Native Kotlin shell hosting the same bundled `@effect/ui` mobile SPA (`WebView`, zero `.wasm`), Android Keystore encrypted auth vault, Cloud sessions, and voice.
- **CLI & Daemon ([`apps/cli/`](apps/cli/README.md), `apps/daemon/`):** Native Coax `openagents` CLI (`nostr`, `pylon`, `projects`, `chat`, `transcribe`, `dictate`, `mcp`) and `openagents-host` daemon.

## Shared `@openagentsinc/*` Packages

| Package | Path | Description |
| --- | --- | --- |
| `@openagentsinc/shared` | `packages/shared/` | Shared schemas, provider catalogs, and turn decision router |
| `@openagentsinc/ui` | `packages/ui/` | OpenAgents Design System & `@effect/ui` agent components and themes |
| `@openagentsinc/agent` | `packages/agent/` | `@opencode/sdk/effect` embedded coding-agent engine and provider plugins |
| `@openagentsinc/voice` | `packages/voice/` | Real-time cloud voice client, Gemini Live WebSocket protocol, and PCM16/WebAudio engine |
| `@openagentsinc/effect-acp` | `packages/effect-acp/` | Pure Effect v4 Agent Client Protocol (ACP) v1 & v2 SDK (Stdio / HTTP / WebSocket) |
| `@openagentsinc/effect-3d` | `packages/effect-3d/` | Declarative Effect v4 3D engine (WebGPU / Canvas & headless) |

## Quick Start

Prerequisites: **Node `>= 24`** and **`pnpm` `12.14.0`** (for Web, Desktop, and shared packages); **Xcode** on macOS (for iOS); **Android SDK / Gradle** (for Android); and a C/C++ compiler + submodules initialized (for Coax CLI/runtime targets).

### Web & Desktop

```sh
pnpm install

# Self-hosted web app & control plane (http://127.0.0.1:5173):
pnpm dev:web

# OpenAgents Desktop with Vite HMR:
pnpm dev:desktop

# Build and launch packaged OpenAgents Desktop:
apps/desktop/build.sh --open
```

##