# Design Zondev

## 项目真相

- 产品 ID：`design-site`
- 源码：`EOMZON/webdesign-site` 的 `codex/poker-style-template` 分支
- 生产：<https://design.zondev.top>，Vercel project `design-site`
- 生命周期：`maintenance / operating`
- 优先级：maintenance；作为设计生态入口维护，不进入 Active Top 3

## 最初源头

项目在 2026-03-30 从一份外部设计风格 atlas 基线开始：把历史流派、当代网页家族、结构模式、真实页面参考和适用场景放到同一套可浏览材料中。4 月 3 日起核心任务收敛为“先选网站类型，再拿走页面感觉、结构、参考和 Prompt”，面向用 AI 建站但不熟悉设计术语的人。

本产品与相邻项目边界明确：

- `design-site` 是 `design.zondev.top` 的看图选型入口与轻量 selector。
- `webdesign-site` 是 `webdesign.zondev.top` 的深度 style-to-site atlas。
- `styles` 是可被 agent/代码工作流消费的公共 skill 分发层。
- `design-hub` 是暂停的历史索引候选，不拥有当前生产域名。

## 核心场景

1. 不知道网站该长什么样时，用三问 selector 缩小到 2–3 个方向。
2. 从 Browse 按视觉方向和用途比较 36 种网页风格。
3. 进入详情查看真实参考、borrow/avoid、结构与可交给 AI 的 Prompt。
4. 需要追溯设计来源时浏览 17 种历史流派与时间线。

## 回归门槛

- R0：在干净副本中从 source 重新生成 `dist`，不能只验证已提交产物。
- R1：首页图片、Browse、Selector、About 与 movement 时间线可访问。
- R2：三问 selector 改变 query 与推荐结果，推荐能进入风格详情。
- R3：风格详情的参考、结构、borrow/avoid 与 Prompt 内容完整。
- R4：Feishu intake 提取失败时保留上次可用数据，不破坏生产构建。
- R5：至少记录 10 次真实“选择 → 用于建站 → 结果采纳/排除”收据。

详细审计见 `docs/analysis/2026-08-26-origin-market-user-regression.md`。
