# Awesome-NO-Anthropic

**我们反对 Anthropic 对公众和内部研究团队采用两套研究标准。** 这个仓库记录开发者如何拒绝将作品授权给 Anthropic、限制 Claude 训练爬虫，以及把工作流迁出 Claude Code。

[浏览全部条目](https://aplus-nexus.github.io/Awesome-NO-Anthropic/) · [提交案例或更正](https://github.com/Aplus-Nexus/Awesome-NO-Anthropic/issues/new) · [查看原始数据](data/projects.json)

## 为什么反对

Anthropic 在 [2026 年 12 月 18 日的公告](https://www.anthropic.com/news/expanding-safeguards-ai-research)中表示，将从下一款 Opus 开始拦截使用该模型开展的大语言模型预训练研究。公司还表示，已放缓公开模型在大语言模型研发方面的能力提升。其内部研究模型不受这两项限制。

Anthropic 给出的理由是降低 AI 研发加速带来的风险。我们关心的是，公开分享代码、数据和评测的研究者能否享有同等的研究机会。我们支持作者自行决定谁可以使用自己的作品，也希望使用 Claude 的团队能随时换工具。

## 可以做什么

| 目标 | 从这里开始 |
| --- | --- |
| [限制作品授权](public/layers/license.md) | 查看 [MITNC-1.0 第 2 条](https://github.com/the-shop/mitnc/blob/8dea197056e82416279401cd7223d6ff8ad0f198/versions/MITNC-1.0/LICENSE)。这一历史版本明确列出了 Anthropic 及相关方。 |
| [限制训练爬虫](public/layers/network.md) | 按 [Anthropic 的爬虫说明](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)区分训练、搜索和用户触发的访问，在自己管理的网站上分别设置规则。 |
| [公开表明立场](public/layers/badge.md) | 查看 [Declauded 采用者清单](https://github.com/delip/declauded/blob/184bbfe90693b0725a58181abe561eae32d91b44/ADOPTERS.md)，把徽章链接到项目的实际许可、爬虫规则或迁移说明。 |
| [迁出 Claude Code](public/layers/off-ramp.md) | 参考 [Claude Code 到 GitHub Copilot 的迁移对照](https://gist.github.com/ChrisRomp/925c11123fec9de987a179a825ae1c53)，逐项核对项目指令、工具和工作流。 |

[公开声明与事件](public/layers/statements.md)和[同名项目辨析](public/layers/forensic.md)单独列出。收录迁移工具或背景材料并不代表其作者支持抵制。徽章只表明立场，具体限制请核对对应版本的原文。

## 只拒绝训练爬虫

如果你管理网站根目录，可以把以下两行合并到该域名的 `/robots.txt`。按 [Anthropic 的说明](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)，这条规则只针对 `ClaudeBot`，搜索爬虫 `Claude-SearchBot` 和用户触发的 `Claude-User` 可以分别设置。

```txt
User-agent: ClaudeBot
Disallow: /
```

`/` 覆盖整个域名。个人主页和项目共用 GitHub Pages 域名时，只想限制一个项目就把路径改为该项目的子目录，例如 `Disallow: /Awesome-NO-Anthropic/`。

## 如何贡献

在 [Issues](https://github.com/Aplus-Nexus/Awesome-NO-Anthropic/issues) 留下项目名称、具体做法、原始链接和查阅日期，或直接修改 [data/projects.json](data/projects.json) 提交 PR。优先提供固定到具体提交的文件链接。只有 README 声明时，请注明尚未核实许可原文。

<details>
<summary>统计口径和本地运行</summary>

同一项目可以出现在多个分类中。总行动数按 `core_action` 条目去重。迁移参考、声明和消歧条目单列。核验状态与是否计入行动分别记录。

使用 Node.js 22.23.4 或兼容的更新版本。

```sh
git clone https://github.com/Aplus-Nexus/Awesome-NO-Anthropic.git
cd Awesome-NO-Anthropic
npm ci
npm run stats
npm run check
npm run build
npm run dev
```

主分支通过 GitHub Actions 发布到 GitHub Pages。构建会生成静态页面、Markdown 镜像和站点地图。项目子目录里的 `robots.txt` 仅作参考，托管域名的抓取策略由站点根目录控制。

</details>
