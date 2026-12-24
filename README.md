# Awesome-NO-Anthropic

一个以证据为先的索引，记录开源社区围绕 Anthropic 的许可变更、徽章、网络规则、迁移资料、公开声明和取证记录。每条记录都附有来源、核验状态和核验日期，方便回到原文复查。

[打开站点](https://aplus-nexus.github.io/Awesome-NO-Anthropic/) · [在 GitHub 浏览全部条目](public/index.md) · [常见问题](public/faq.md) · [原始数据](data/projects.json)

## 按层浏览

| 分层 | 收录内容 |
| --- | --- |
| [License · 许可](public/layers/license.md) | 许可证原文、采用记录、追踪目录和待核验的许可线索 |
| [Badge · 徽章](public/layers/badge.md) | Declauded 徽章、采用者目录和 README 中可见的声明 |
| [Network · 网络](public/layers/network.md) | robots.txt、爬虫规则、IP 与 ASN 配置 |
| [Off-ramp · 迁移](public/layers/off-ramp.md) | 多模型工作流、迁移指南和相关工具 |
| [Statements · 声明](public/layers/statements.md) | 公开声明、官方监督材料和事件档案 |
| [Forensic · 取证与消歧](public/layers/forensic.md) | 只读取证和容易混淆的同名或中立项目 |

## 统计口径

首批种子数据共 **25 条**。分层由 `action_type` 决定，条目角色由 `role` 决定。

| 角色 | 首批条目 | 计数规则 |
| --- | ---: | --- |
| `core_action` | **10** | 计入总行动数 |
| `migration_reference` | 4 | 单列统计，不计入总行动数 |
| `statement_evidence` | 8 | 单列统计，不计入总行动数 |
| `disambiguation` | 3 | 保留记录供消歧，永不计入任何行动数 |

一条记录可出现在多个分层。计算总行动数时，同一条 `core_action` 记录只计一次。批量重签的 owner 数仍待核验。

## 如何读核验标签

- **VERIFIED: LICENSE** 表示种子资料引用了已确认的 LICENSE 证据。打开条目可查看对应来源与判断范围。
- **UNVERIFIED: README ONLY** 表示证据来自 README 或项目描述中的声明，许可原文仍待核验。
- **DISAMBIGUATION — NOT AN ACTION** 标记容易被误收为行动的项目。消歧记录可在取证层查看。
- **待核验** 表示当前证据不足。来源可用性、README 可见性和批量重签数据都可能独立待核验。

提交更正或新增条目时，附上可复查的原始链接，优先使用固定提交下的 LICENSE、README 或规则文件，并注明查阅日期。可在 [Issues](https://github.com/Aplus-Nexus/Awesome-NO-Anthropic/issues) 提交线索，或直接向 [条目数据](data/projects.json) 提交 PR。

## 本地运行

需要 Node.js 22 或更高版本。

```sh
git clone https://github.com/Aplus-Nexus/Awesome-NO-Anthropic.git
cd Awesome-NO-Anthropic
npm ci
npm run dev
```

`npm run stats` 校验数据并输出分层统计。`npm run build` 生成 Astro 静态站、Markdown 镜像、站点地图和爬虫说明，输出到 `dist/`。

## 发布

主分支通过 GitHub Actions 发布到 GitHub Pages。Cloudflare 部署保留为手动工作流。GitHub Pages 项目站点的 robots.txt 位于项目子路径，爬虫策略以托管域名根目录的 robots.txt 为准。
