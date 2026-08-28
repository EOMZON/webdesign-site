# Webdesign Zondev · 项目现状与计划

> 快照日期：2026-08-26
> 生命周期：`maintenance / operating`；不占 Active Top 3
> 生产入口：`https://webdesign.zondev.top`

## 产品定位与源头

Webdesign Zondev 是静态的“风格 → 网站方向” atlas。它帮助不熟悉设计术语、但正在用 AI 构建网站的人，从站点类型、受众和视觉倾向进入风格族、结构、真实参考、borrow/avoid 规则及 prompt。

仓库最初在 `160fa67`（2026-03-30）仍名为 Design Site，并声明服务 `design.zondev.top`；4 月扩展为 atlas，`6730137` 开始准备 webdesign split，`e47747b`（2026-04-11）完成 Webdesign 品牌与 hub link 分离。当前 Vercel 项目和生产域名均独立于 `design-site`，因此本仓不再拥有根域 `design.zondev.top`。

## 市场、用户与使用场景

- 主用户：Zon，在 AI 建站前选择可解释、可复用的网站方向。
- 次用户：能说出想要的感觉或场景、但不能准确命名风格的独立开发者和内容创作者；尚未验证真实规模。
- 替代方案：Awwwards / SiteInspire / Are.na 等灵感库、模板市场、截图收藏、直接让 AI 生成、Figma 社区与通用设计系统。
- 差异化：不只给截图，而是把场景、风格族、结构、真实参考、borrow/avoid 与 prompt 连成决策包。

核心场景是首次选型、高频参考取用、风格包导出、坏图/坏链/无匹配恢复。完整分析见 `docs/analysis/2026-08-26-origin-market-user-regression.md`。

## 回归与优先级

`R0 PASS / R1 PASS / R2 PASS / R3 PASS / R4 PASS / R5 MISSING`

- `npm test` 是不写盘 smoke：校验源 catalog 唯一性、当前 dist 数据一致性、主页面契约、详情/下载存在、JSON 与浏览器脚本语法。
- `npm run verify` 先执行只读 smoke，再把当前 dirty source snapshot（不复制 `dist`）放入临时目录，从零构建并在 390×844 / 1280×800 Chrome 验证搜索 → 详情 → Prompt 复制，以及 Selector → query → 2–3 推荐。
- 同一门还注入 clipboard 拒绝和坏图，验收原 Prompt 自动选中、可访问失败提示与本地图片替代；刷新 Selector 后 query/推荐恢复，并验证 404 可返回 browse。工作区现有改动不会被覆盖。
- 生产 `/`、`/browse`、`/selector` 与两个数据端点均返回 HTTP 200。
- 当前 dirty snapshot 的隔离构建、双视口主链与站内失败恢复已成立；外部参考不可达时不阻断站内决策链。仍缺真实选型结果与独立 Git 恢复点。

当前只做 maintenance。真实任务发生时补“输入场景 → 推荐方向 → 实际采用 → 结果”收据；不扩账号、社区、模板商城或自动抓取平台。连续 8 周无真实选型，或使用者始终直接去参考站/skills，则合并到更高频设计入口。
