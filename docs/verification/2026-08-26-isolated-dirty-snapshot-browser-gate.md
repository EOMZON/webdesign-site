# Webdesign Dirty Snapshot 隔离构建与浏览器门

> 本地验证，2026-08-26（Asia/Shanghai）；原工作区 `dist`、source、截图和临时素材没有被覆盖。

## 为什么必须隔离

当前仓库同时存在用户未提交的 catalog、生成器、截图与 `dist` 改动。直接 build 会先清理并重建 `dist`，因此无法在未获授权时安全执行。验证门复制当前 source snapshot 到系统临时目录，明确排除 `.git`、`dist`、`_tmp` 和 `.DS_Store`，再从零构建。

## 自动证据

- 临时副本 `node scripts/build-site.mjs` 成功。
- 临时产物与复制后的 source 通过 42 styles / 18 signals / 8 ecosystem entries 只读合同。
- Chrome headless：390×844、1280×800。
- Browse 搜索“电蓝学习资源库”只命中 1 个当前新增风格，进入详情并完成 Prompt clipboard readback。
- Selector 选择工具产品、普通用户、强烈有力、个性独特，URL query 同步，推荐保持 2–3 项。
- 外部请求全部阻断，系统字体下降级仍无 page error、无 document 横向溢出。

## 反方边界

该门证明当前 dirty source snapshot 可重建且核心交互成立；它不证明 clean Git HEAD 等价，不创建 recovery checkpoint，不部署，也不证明选型被真实项目采用。clipboard denial、坏图/坏链、404 和真实 R5 结果继续保留。

## 复现

```bash
npm run verify
```
