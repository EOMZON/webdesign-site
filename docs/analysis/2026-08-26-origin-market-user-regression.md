# Webdesign Zondev：源头、市场、用户与功能回归审计

日期：2026-08-26

## 1. 源头与边界

首个可见基线 `160fa67`（2026-03-30）将仓库称为 Design Site，面向 `design.zondev.top` 聚合真实网站参考。随后项目增加历史风格、结构 pattern、场景 selector、双语 atlas 和可导出的 design skills。`6730137`（2026-04-11）明确准备 webdesign split，`e47747b` 将品牌与链接统一为 Webdesign。

当前边界证据：

- Git remote 为 `EOMZON/webdesign-site`。
- 本仓 Vercel project id 为 `prj_aUmx85KId0xvePdq10IzCk1Mx5H9`。
- README、canonical 与生产入口指向 `webdesign.zondev.top`。
- Project Hub 监控中的 `design.zondev.top` 指向另一个 `design-site` Vercel project。

裁决：本仓是早期 Design Site 的分拆继承者之一，但当前只拥有 Webdesign 专业入口，不能据历史名称认领根域。

## 2. 市场与替代分析

| 替代方式 | 优势 | Webdesign Zondev 的成立条件 |
|---|---|---|
| Awwwards / SiteInspire / Are.na | 参考量大、持续更新 | 需要场景解释、结构选择和可执行 prompt |
| 模板市场 / Figma Community | 可直接复制 | 需要先确定方向且避免模板同质化 |
| 截图收藏 / Pinterest | 采集成本低 | 需要来源、分类、borrow/avoid 与复访路径 |
| 直接让 AI 生成 | 最快得到页面 | 需要更稳定的方向约束和可审计参考 |
| 设计系统 / UI kits | 组件完备 | 仍未决定品牌、内容与结构语言 |
| design-skills | 离执行更近 | 用户尚不知道该调用哪个风格 skill |

项目不应追求最大图库。差异化假设是“决策包”能比随机灵感浏览更快收敛方向，并减少 AI 反复重做。

## 3. 用户与核心场景

主用户是 Zon：准备构建或改版网站，但需要在动手前把视觉和结构方向说清。次用户是假设中的非设计背景 AI builder，尚无访谈与复访证据。

1. 首次选型：按站点类型、受众和视觉偏好取得 2–3 个候选方向。
2. 高频取用：浏览风格详情，查看真实参考、适用/避免、结构与 prompt。
3. 交付取用：下载风格 Markdown 或跳转 design-skills，把方向交给 agent / 开发流程。
4. 恢复：筛选无结果、截图失效、外链失效或 selector 无合适推荐时返回浏览索引并保留选择上下文。

## 4. R0–R5

| 阶段 | 状态 | 权威证据与缺口 |
|---|---|---|
| R0 可发现 | PASS | Git 历史、remote、Vercel binding 与生产域名可定位 |
| R1 可构建 | PASS | 当前 dirty source snapshot 在不复制 `dist` 的临时目录中从零生成 42-style 产物，并通过只读 source/dist 合同；原工作区零覆盖 |
| R2 核心路径 | PASS | 390×844 / 1280×800 Chrome 搜索“电蓝学习资源库”唯一命中 → 详情 → Prompt clipboard readback；Selector 改选四维后 query 同步并返回 2–3 推荐 |
| R3 异常恢复 | PASS | 全部外部请求被阻断时站内主链成立；注入 clipboard 拒绝后原 Prompt 被选中并提示手动复制，注入坏图后出现可访问替代，Selector 刷新保持 query 与推荐，404 提供 browse/selector/home 恢复路径。外部参考坏链不拥有目标站修复权，但不阻断站内决策链 |
| R4 生产 | PASS | 2026-08-26 五个生产入口均 HTTP 200；当前根域归属已与本仓分离 |
| R5 结果 | MISSING | 无真实采用率、重做次数下降、回访或设计交付结果 |

当前只读 smoke 证明源 catalog、dirty dist 与页面契约一致；新增隔离门进一步证明“当前 dirty source snapshot 不依赖现有 dist 即可重建并走通用户链”。它不是 clean Git HEAD 收据，也不等于 checkpoint、部署或用户结果。

## 5. 优先级

- P0（完成）：保持当前用户改动隔离；生命周期、市场/用户/场景、只读合同与隔离 source build 已成立。
- P1：当前 atlas 改动形成独立恢复点；站内坏资源、clipboard denial、404 与 selector 状态恢复已完成。固定映射保证每组合法选择均有 2–3 个推荐，因此不虚构“无匹配”分支。
- P2：至少 5 次真实选型记录输入、候选、采用方向、返工次数与结果。
- P3：账号、社区、商城、自动爬虫；当前不做。

继续运营门槛：5 次任务中至少 3 次采用 atlas 方向，且相对无约束 AI 生成减少一次以上大方向返工；否则把数据和 skills 保留，展示入口并入更高频设计表面。
