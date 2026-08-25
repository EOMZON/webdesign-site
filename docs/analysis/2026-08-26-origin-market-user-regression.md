# Design Zondev：源头、市场、用户与功能回归

日期：2026-08-26

## 1. 源头与身份恢复

Git 历史从 `160fa67`（2026-03-30）的 Design Atlas v0.5 开始，随后加入双语 atlas、视觉地图、结构 pattern、scenario-first selector，并在 2026-04-03 收敛为 site-first 入口。当前生产 `design.zondev.top` 的 HTML 与 `codex/poker-style-template` worktree 的 `dist/index.html` SHA-256 完全一致；Vercel project ID `prj_z3KlyhOeJkzpHwT6TlrwB459tjfF` 也由该 worktree 的 `.vercel/project.json` 证明。

源仓后来在 main 分支演化为 `webdesign.zondev.top`，导致一个仓库承载两个独立生产产品：Design Site 保留在历史产品分支，Webdesign Site 在 main。此前 Project Hub 只登记了 `design-hub` 与 `webdesign-site`，monitor 因近似别名在两者之间歧义；正确做法是给 `design-site` 建立独立项目身份，而不是选一个相邻项目。

## 2. 市场与替代方案

| 替代方案 | 用户得到什么 | Design Zondev 的成立条件 |
| --- | --- | --- |
| Pinterest / Are.na / 截图文件夹 | 大量视觉灵感 | 必须把“好看”推进到适用场景与可执行方向 |
| Awwwards / SiteInspire | 高质量网站案例 | 必须降低设计术语门槛并给出结构/Prompt，而非只陈列 |
| Mobbin / 页面图库 | 按页面模式查参考 | 必须服务网站整体风格选择，而非重做产品 UI 数据库 |
| AI 建站模板市场 | 可直接套用 | Design 只输出方向和约束，不扩成模板交易平台 |
| 直接问通用 AI | 快速生成建议 | 需要用真实参考、borrow/avoid 和稳定 taxonomy 提高可解释性 |
| Webdesign Zondev / styles | 更深 atlas / 可执行 skill | Design 负责入口，深内容和 agent 分发继续交给相邻产品 |

市场结论：它是 CreationOS 的设计决策基础设施，不是面向大众增长的独立 SaaS。价值来自减少选错风格、反复改稿与空泛 Prompt 的时间成本。若不能在真实建站任务中提高一次选中率或减少返工，就不应继续扩 atlas 数量。

## 3. 目标用户

### 主要用户

正在用 AI 做网站、知道业务目标但说不清视觉方向的 Zon 或相似个人 builder。触发时刻是开始 landing page、作品集、内容站或工具站之前；现有习惯通常是看截图、说“高级/极简/杂志感”，失败代价是生成方向漂移和多轮返工。

### 次要用户

需要把模糊审美要求翻译成可执行 brief 的产品、设计或前端协作者。

### 非目标用户

- 需要完整品牌策略、用户研究或专业视觉设计交付的团队。
- 寻求拖拽式建站、组件代码市场或托管服务的人。
- 只想浏览设计史、不需要做网站决策的研究者。

## 4. 核心场景与结果

1. 快速选型：回答网站类型、受众与页面感觉，得到 2–3 个候选。
2. 对比排除：在 Browse 看真实截图与适用场景，明确为什么选/不选。
3. 落地交接：从详情拿走结构、borrow/avoid 与 Prompt，进入前端实现。
4. 来源追溯：从 movement 时间线理解视觉语言来自哪里，避免只复制表面。

成功结果不是“浏览了多少风格”，而是一个真实页面采用了某个方向，并能记录初选、最终选择、返工次数和结果链接。

## 5. 2026-08-26 回归

| 阶段 | 状态 | 证据 / 结论 |
| --- | --- | --- |
| R0 构建 | PASS | 当前 source 与用户修改的 Feishu intake 在隔离副本中可重新生成静态站。 |
| R1 导航 | PASS | 生产首页、`/browse`、`/selector`、`/about`、`/movements` 与代表详情均为 200。 |
| R2 选型 | PASS | 真实浏览器从首页进入 selector，默认三问写入 query，生成 3 个推荐并链接到详情。 |
| R3 内容 | PARTIAL | 首页显示 17 movements / 36 styles，详情内容存在；尚缺 catalog 全量结构与链接 smoke。 |
| R4 Intake | PARTIAL | build 前有 Feishu intake 提取脚本和旧数据回退，但本轮未调用外部 Feishu。 |
| R5 结果 | MISSING | 未找到真实选型被建站采纳、排除理由、返工减少或完成时间记录。 |

生产无阻塞控制台错误。本轮保留用户已修改的 `data/feishu-design-intake.json`，只新增项目真相和验证材料。

## 6. 生命周期与优先级

裁决为 `maintenance / operating`。生产有效且在设计生态中有入口职责，但内容扩张不应高于 Active Top 3。后续优先顺序：

1. P2：补 catalog 全量链接/图片/Prompt smoke，并把 monitor 显式映射到 `design-site`。
2. P2：记录 10 次真实选型收据，验证是否减少返工。
3. P3：决定历史产品分支是否继续独立维护，或以保留域名的方式收敛到 Webdesign。
4. Stop：不扩模板市场、建站编辑器、账号或社区。
