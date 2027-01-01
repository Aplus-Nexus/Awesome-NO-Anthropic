# OpenAgents

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)

OpenAgents builds **Psionic Code** — a vertically co-designed, 100% open-source coding agent, multi-surface app suite, ML runtime, and contributor economy that developers can own, inspect, self-host, and extend across **Terminal, Pure-GPU Desktop (macOS & Linux), Web, and Mobile (iOS & Android)**.

[**Master Plan**](docs/master-plan/README.md) · [openagents.com](https://openagents.com/) · [Coalesce](https://coalesce.openagents.com/) · [iOS TestFlight](https://testflight.apple.com/join/dvQdns5B) · [Coax](https://github.com/OpenAgentsInc/coax) · [Psionic](https://github.com/OpenAgentsInc/psionic) · [Books](docs/books/README.md) · [Contributing](CONTRIBUTING.md)

---

## Our Tech Stack (In Plain English)

OpenAgents is built on a vertically integrated, 100% open-source stack designed to eliminate React/Electron bloat, forked native UIs, Python ML runtimes, and third-party SaaS lock-in:

| Layer | Technology | What It Is (Plain English) |
| --- | --- | --- |
| **Systems & GPU Language** | [**Coax**](https://github.com/OpenAgentsInc/coax) (`vendor/coax`) | Our compiled systems & GPU language with built-in compile-time proofs (`#test`, `#forall`) and `#authority` mutation testing (used for money, safety, admission, and layout math). Compiles one source file to **C11, WebAssembly, Apple Metal, NVIDIA CUDA, WebGPU (`WGSL`), and Vulkan (`SPIR-V`)**. |
| **ML Runtime & Models** | [**Psionic**](https://github.com/OpenAgentsInc/psionic) (`vendor/psionic`) | Our pure-Coax machine-learning inference & training engine (zero Python/PyTorch shipping runtime) running natively on **Apple Silicon Metal 4, NVIDIA Hopper/Blackwell CUDA (`NVFP4`/`MXFP8`), Cloud TPU PJRT, and CPU**. Powers our local model fleet: **`Zealot`** (`~2 ms` System-One decision encoders), **`Dragoon`** (`300M` fast mechanical specialists), **`Tassadar`** (exact execution VM + neural compiler), and **`PQ4A`** (local 35B MoE coding model). |
| **TypeScript & UI Core** | **Effect `4.2.0`** + **`@openagentsinc/ui`** | Structured concurrency, typed errors, explicit `Context.Service` + `Layer` dependency injection, and React-free HTML/DOM rendering (`effect/ui/html`) with self-hosted `Psionic Sans` & `Psionic Mono` variable fonts. |
| **Boutique Server Core** | **`@openagentsinc/server-core`** (`packages/server-core/`) | Lean Effect `4.2.0` backend core (sole runtime dependency: `effect`). Provides typed `Db` (`node:sqlite` + PostgreSQL 17 wire client), forward-only SQL migrations, `Storage`, 34-field PII-scrubbed `Telemetry`, RBAC `Policy`, `Schedule`, realtime `LiveQuery`/WebSocket helpers, and HTTP/SSR routing on 100% Vercel Fluid Compute. |
| **App & GPU Framework** | [**Coalesce**](docs/mobile/coalesce-spec.md) (`@openagentsinc/coalesce`) | **Our cross-platform GPU UI, native-app & ML framework composed atop `@openagentsinc/server-core`.** Adds **3-tier GPU rendering** (WebGPU, Metal/Vulkan underlays, and `120 Hz` Pure-GPU desktop), a **dual-plane native bridge** (typed RPC + zero-copy `psionic://shm/` binary memory), **`#authority` Coax C11 kernels & shaders**, and **3-tier `PsionicService` ML** (`LocalOnDevice` → `PairedHost` → `OpenAgentsCloud`). |
| **Sandbox & Exact Execution** | [**Fenix × Tassadar**](docs/psionic/2026-12-26-fenix-wanix-tassadar-execution-env-spec.md) (`FTE-v1.1`) | **Fenix** packs an entire repo into a `~6 MiB` copy-on-write capability sandbox (`OARP1` + `<1 ms` forkable `cowfs`), and **Tassadar** mounts an exact C11/Wasm VM (`/dev/tassadar`) so coding agents compute math, binary offsets, and diffs deterministically instead of guessing in prose. |
| **Product, Agent & Payments** | **Psionic Code** + **`Zeratul`** + **Breez Spark L2** | Our flagship coding-agent suite (`apps/psionic-*`, `apps/web`) powered by **Psionic Agent `Zeratul`** (local System One + hybrid `Neon`/`Carbon` escalation via `openagents.com/api/v1`), backed by **PostgreSQL 17** (`khala-sync-pg`) + **Cloud Run**, **Stripe USD credits** for buyers, and self-custodial zero-fee **Bitcoin L2 (Breez Spark `0.32.0`)** + **Nostr** for contributor payouts. |

---

## The OpenAgents Master Plan

Start with [**`docs/master-plan/`**](docs/master-plan/README.md) for the complete architecture, verified benchmarks, and active execution roadmap uniting all four pillars:

1. [**Intelligence & `Zeratul`**](docs/master-plan/01-intelligence-and-zeratul.md) — **Psionic Agent `Zeratul`** (`/agent zeratul`): breaks append-only KV-cache bloat with manually crafted `1K–4K` micro-contexts, millisecond on-device **System One** encoders (**`Zealot-96M`/`350M`** + orthogonal `ZCT1` cartridges + `Zealot-PRM`), exact in-weights/C11 execution (**`Fenix × Tassadar`** `FTE-v1.1` `/dev/tassadar` + `<1 ms` `cowfs`), fast **`Dragoon-300M`** specialists (`DFlash2`, `Compact`, `Apply`, `Think`, `Repair`, `Eval`, `UI-Jarvis`), local **`PQ4A`**, and proactive hybrid System Two escalation (`Neon`/`Carbon` via `https://openagents.com/api/v1`).
2. [**100% Coalesce 4-Surface Continuum**](docs/master-plan/02-surfaces-and-coalesce.md) — One open-source stack (`Effect 4.2.0` + `@openagentsinc/ui` + `#authority` Coax C11 + multi-target shaders) across **OpenTUI CLI**, **Pure-GPU Zero-WebKit Desktop**, **React-free Web**, and **Dual-Plane Mobile** (`psionic://shm/`, `120 Hz` on-device voice), with `< 50 ms` zero-flash returning launch and `bypassPermissions` default everywhere.
3. [**USD → Bitcoin Contributor Flywheel**](docs/master-plan/03-economy-and-bitcoin-flywheel.md) — Strict two-ledger currency boundary: mainstream **USD subscriptions & PAYG credits** (`$0 / $20 / $100 / $200`, zero per-seat tax) for buyers, funding an automated **`25%` gross-margin `L0` treasury**, open **`70/20/10` plugin royalties**, and **5 live Bitcoin Earn lanes** settled via zero-fee **Breez Spark `0.32.0` L2** and audited publicly on `openagents.com/explorer`.
4. [**Boutique Effect + Coalesce Stack Sovereignty