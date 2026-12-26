---
last_verified_at: 2026-12-26T01:36:36Z
verification_status: blueprint_faq
evidence_urls:
  - https://github.com/the-shop/mitnc
---

# 常见问题

[GitHub 仓库](https://github.com/Aplus-Nexus/Awesome-NO-Anthropic)

## MITNC-1.0 许可证是什么？它算标准开源许可证吗？

MITNC-1.0（MIT + NO CLAUDE）是 The Shop 于 2026 年 12 月 19 日发布的自定义 source-available 许可证，向除 Anthropic, PBC 及其控制实体、员工、爬虫与训练管线之外的所有人授予 MIT 风格权利。它不属于 OSI 或 FSF 认可的标准开源许可证，因为开源定义（OSD）禁止歧视特定组织；协议同时包含欧盟 DSM 指令第 4(3) 条 TDM 保留声明，且与 GPL 不兼容。

## 如何在 package.json、Cargo.toml 和 pyproject.toml 中正确填写 LicenseRef-MITNC-1.0？

切勿在校验 SPDX 的字段中裸写 MITNC-1.0，其合法自定义标识为 LicenseRef-MITNC-1.0。Node/npm package.json 需填 license 为 SEE LICENSE IN LICENSE；Rust Cargo.toml 需填 license-file = LICENSE 并删除 license 键；Python PEP 639 pyproject.toml 需填 license = LicenseRef-MITNC-1.0 且配合 license-files = [LICENSE]。

## declauded 徽章怎么用？挂上徽章就等于禁止 Anthropic 了吗？

项目在 README 或网页插入 delip/declauded 提供的 SVG、PNG 或 WebP 徽章并链接回原仓库，再提 PR 加入 ADOPTERS.md 即可。但徽章本身不是法律许可，也没有第三方审查背书；项目必须同步在 LICENSE、robots.txt 或使用条款中落实限制，或提供离开 Claude 的迁移 off-ramp。

## 怎么阻止 Claude 爬站而不影响普通用户和 AI 搜索引用？

Anthropic 官方将爬虫拆分为 ClaudeBot（训练数据采集）、Claude-SearchBot（检索与引用索引）和 Claude-User（用户实时触发抓取）三个独立标识。若仅拒绝对模型训练供稿，在 robots.txt 中仅对 ClaudeBot 设 Disallow: / 并放行 Claude-SearchBot 即可；若需强制网络层拦截，可在 Cloudflare WAF 或 nftables 中封禁 AS399358 等已发布 IP 段，但需注意 robots.txt 不适用于 GitHub 托管仓库，且无法拦截模拟真实浏览器的代理访问。

## 为什么不同追踪器统计的 MITNC 仓库数从 807 到 8,413 相差十倍？

差距主要源于抓取范围、统计口径与批量重签噪声。截至 2026 年 12 月 20 日，awesome-mitnc 仅计入 807 个通过代码搜索核验的采用者（634 个确认 LICENSE 文件、173 个仅声明，剔除 149 个纯新闻提及），其中前 8 个账号批量重签占 28.1%；另一份 12 月 21–22 日经 daily.dev 引述的追踪器计入 8,413 个公开仓库（跨 1,692 个所有者，含未归类状态）。判断采用规模必须同时查看独立所有者数与 LICENSE 文本确认数。

## MITNC-1.0 在法律上能拦住 Anthropic 吗？普通 Claude 用户会违规吗？

截至 2026 年 12 月 22 日，MITNC-1.0 尚未经过任何法院判例检验。核心不确定性在于公平使用（17 U.S.C. § 107）抗辩、对既有 MIT 历史版本不可追溯，以及普通开发者使用 Claude Code 修改 MITNC 代码是否触犯排除条款的灰色地带；许多企业法务会将 GitHub 标注为 Other 的非 OSI 协议默认拦截。

## 本站如何核验真行动与仅口头表态？

本站自动化脚本对收录条目执行多维核验：拉取仓库 LICENSE 原文确认排除条款与 SPDX 标识、检查 README 首屏是否可见声明或徽章、探测关联官网 robots.txt 与 HTTP 响应状态、统计同 owner 批量重签数量，并计划在 R2 留存带时间戳的原文快照供复查。当前种子阶段的空值会显示为待核验。

## 本站如何统计访问量？

本项目通过 EMinder 统计页面路径和来源站点，用 IP 与浏览器信息生成的匿名摘要估算独立访客。统计脚本不使用 Cookie，不发送网址查询参数。启用 Do Not Track 或 Global Privacy Control 后，脚本会跳过统计。
