# Design Zondev · Prompt 复制拒绝恢复

日期：2026-08-27

## 风险

Design 的落地交接依赖把详情页 Prompt 带入 AI 建站工作流。浏览器拒绝 clipboard 时，旧实现静默失败，用户无法判断是否复制成功。

## 最小恢复

- 保留原 Prompt DOM 为唯一内容 owner，不创建第二份副本。
- clipboard 成功时继续显示“已复制 / Copied”。
- clipboard 拒绝时用 Range 自动选中原 Prompt 全文。
- 紧邻按钮显示 `role=alert`：复制失败，已选中 Prompt，请按 ⌘C / Ctrl+C 手动复制。
- 下一次成功复制会清除旧失败提示。

## 浏览器证据

390×844 与 1280×800 均完成三问改选、query 同步、2–3 个推荐、进入详情与 Prompt clipboard readback。随后注入 clipboard denial：

- 可见 alert 出现；
- `window.getSelection().toString()` 与原 Prompt 逐字一致；
- 页面无 JS error、无横向溢出；外部请求仍只限声明的 Google Fonts。

`npm run verify` 同时通过 36 styles / 58 pages 的 project truth、站内链接/资产/隐私门和 R5 schema。

## 边界

本轮没有调用飞书、修改 intake、部署或写真实选型收据。R3 为 PASS；R4 外部 intake/部署与 R5 采用/返工结果继续独立保留。
