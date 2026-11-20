## QA Report — 2026-11-21 04:xx CST

### 执行摘要
- 模式: quick
- 范围: 1 站 1 篇新增 guide（shiftatmidnightwiki / emotion-scanner-missing-guide）
- 结果: ✅ 全部通过（0 阻断 / 0 警告）

### 变更
- 新增: `shiftatmidnightwiki/content/guides/emotion-scanner-missing-guide.md`（1,600 词 lint 口径，10 条来源：Official 5 / Community 4 / Editorial 1）
- 交接记录: `.agent/expand-shiftatmidnightwiki-2026-11-21.md`

### 内容审核
| 项 | 结果 |
|---|---|
| 虚构检测 | ✅ 通过。核心名词（Emotoscope / emotion scanner tablet / 开发者账号 hermionekw）均可在站内既有页或 Steam 帖复核；无 PvP/DLC/New Game+ 类编造 |
| 预部署修正 | ✅ 建站稿曾写「2025 restock crate 穿过 checkout scanner」一条无来源断言，主 Agent 核对 bug-fixes 页无此记录后**已删除**再发布 |
| 模板残留 | ✅ 无其他游戏名残留（deploy 步骤 0b + 手工 grep 双重确认） |
| AI 套话/占位 | ✅ 无 |
| 诚实标注 | ✅ [Official]/[Community]/[Editorial] 三级标注；「官方名是否为 Emotoscope」「首次使用卡死是否属同一 bug」「是否有修复」均明确标未确认 |
| 内部一致性 | ✅ 与 doppelganger-guide（Emotoscope 小节）、bug-fixes（ID 扫描仪 Night 12）区分清楚，不冲突 |

### 基建检查
| 站点 | Build | Deploy | Sitemap | GA4 | GSC | SEO | AdSlots |
|------|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| shiftatmidnightwiki | ✅ exit 0 | ✅ 线上新页 200 | ✅ 含新 slug（64 URL） | ✅ G-M8577QD2NQ | ✅ google12f8715471cef7b7.html | ✅ ERROR 0 / WARN 87 | ✅ 通过 |

### 说明
- `seo-check --live` 报 ERROR 0 / WARN 87；WARN 为站内既有页的 title/description 长度、少词、静态页 canonical 缺口，按 2026-10-29 决定暂不处理。
- 首次 `vercel deploy` 因本机 DNS 把 `api.vercel.com` 解析到死 IP（76.76.21.21）而 `fetch failed`；用进程内 `dns.lookup` 覆写（`NODE_OPTIONS=--require`）指向可用 IP 后，CLI 刷新会话并部署成功。详情见本轮摘要「待人工/基础设施」。
- 无 🔴 阻断项，可提交。
