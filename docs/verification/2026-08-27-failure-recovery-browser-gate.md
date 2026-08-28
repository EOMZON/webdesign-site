# Webdesign 失败恢复浏览器门

日期：2026-08-27

## 结论

`R3 PASS`。当前 dirty source snapshot 可在不复制工作区 `dist` 的临时目录中从零构建，并在 390×844 与 1280×800 Chrome 完成主链和失败恢复。

## 已验收

- 搜索“电蓝学习资源库”唯一命中，进入详情并复制 Prompt；clipboard readback 与原文一致。
- 将 clipboard 改为拒绝后，页面显示 `role=alert` 的手动复制提示，并选中原 Prompt 全文。
- 向页面注入坏图事件后，原图隐藏并出现 `role=status` 的双语本地替代。
- Selector 改选四维后 URL query 同步并生成 2–3 个推荐；刷新后 query 与推荐保持。
- `/404.html` 提供 browse、selector 与 home 恢复入口。
- 外部请求全部阻断时主链仍成立；仅观察到允许范围内的 Google Fonts 请求。

## 命令与结果

```text
npm run verify
webdesign readonly smoke passed: 42 styles, 18 signals, 8 ecosystem entries
Webdesign isolated browser PASS: dirty source rebuild, search/detail, clipboard/image/404 recovery and selector state at 2 viewports

git diff --check
PASS
```

这不是 clean Git HEAD、部署或真实采用结果收据；工作区 `dist` 未被本轮验证改写。
