# Design Selector Browser Gate

> 本地证据，2026-08-26（Asia/Shanghai）；未执行部署，也未调用飞书。

## 要证明的用户链

用户在三问选型器中改变网站类型、受众和视觉感觉后，URL 必须同步真实选择，结果必须收敛为 2–3 个候选；候选必须能进入完整风格详情，并把同一份 Prompt 复制出去。

## 自动证据

- Chrome headless：390×844、1280×800。
- 选择：工具产品、普通用户、强烈有力、个性独特。
- query 包含 `siteType=tool` 与 `tone=bold`。
- 推荐数量保持 2–3，首项链接进入真实 `/browse/*` 详情。
- 详情包含 Looks Like、Not For 与超过 100 字的 Prompt；clipboard readback 与 DOM Prompt 一致。
- 两个视口均无 page error、无 document 横向溢出。
- 唯一外部运行请求为 `fonts.googleapis.com` / `fonts.gstatic.com`；其他第三方依赖会阻断门禁。

## 反方边界

本门不证明推荐提高了真实建站一次选中率，不证明生产已包含当前 source，也不证明 clipboard 被拒绝时用户能恢复。真实采纳与返工仍由 R5 收据证明；复制失败提示和外部字体不可达降级继续保留为 R3 缺口。

## 复现

```bash
npm run verify
```
