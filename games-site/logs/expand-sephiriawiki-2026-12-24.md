# 扩充记录 — sephiriawiki（2026-12-24）

> 任务编号：EXPAND-2026-12-24-sephiriawiki
> 站点：`sephiriawiki`（Sephiria，PV30=1004，加码）
> 结果：built（新增 1 页 `mac-controller-not-working-guide`）— 12-24 04:00 轮产出，21:00 轮补部署 + 补记录

## 页面

- `sephiriawiki/content/guides/mac-controller-not-working-guide.md`
- title: "Sephiria Mac Controller Fix — Xbox Pad Not Working on macOS"
- description: "Sephiria on macOS ignores your controller: the stick moves, buttons do nothing. Why, the official Steam Input and Game Controllers steps, and the patch history."
- 原创 SVG：`sephiriawiki/public/images/mac-controller-not-working-guide-flow.svg`
- related：controller-casting-keybind-fix-guide / controls-settings-guide / crash-launch-black-screen-fix-guide / save-file-guide / mods-workshop-guide / faq-content（块状数组）
- sources：6 Official + 6 Community/Editorial（Steam 1.1.0 Beta Update 2026-10-29 等官方公告 + 社区帖）

## 验证（21:00 轮主 Agent 补跑）

- check-site-residue exit 0；seo-check 本地 exit 0；seo-check --live exit 0（ERROR 0 / WARN 107）；check-ad-slots exit 0
- 部署：`env NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh sephiriawiki` → 部署完成，`deploy-log.jsonl` 2026-12-24T22:40:28+0800 ok
- 线上验证：/guides/mac-controller-not-working-guide → 200，H1=1；sitemap 含该页；3 个 related 页回链

## 备注

- 04:00 轮产出后未部署（线上 404），本轮补部署；04:00 轮未留下 expand 记录，本文件为补写。
- QA quick：`logs/qa-expand-sephiriawiki-2026-12-24.md`（PASS）。
