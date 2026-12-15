# QA Report — EXPAND-2026-12-15-godzillameleewiki (quick)

- 日期：2026-12-15
- 模式：quick（仅审本轮新增）
- 范围：1 站 1 篇新增 guide — `godzillameleewiki/content/guides/lock-on-targeting-guide.md`
- 结果：✅ PASS（ERROR 0 / 阻断 0）

### Residue Scan

| 站点 | 攻略数 | 模板残留 | 状态 |
|------|--------|----------|------|
| godzillameleewiki | 10（新增 1） | 无 | ✅ Clean |

- `node scripts/check-site-residue.mjs godzillameleewiki` → exit 0，无模板残留。
- 新页无 Hugo shortcodes、无他站游戏名/域名、无中文标记泄漏（`grep` 中文字符 0 命中）。

### Content Quality Sampling

| 站点 | 新增数 | 编造情况 | 备注 |
|------|--------|----------|------|
| godzillameleewiki | 1 | 未发现虚构 | 具名实体与引文均回溯到已抓取来源 |

逐项核对：

- **来源实体**：Matias / Quibz / strwbz / a slow hippie / CoolyCooly / Sanguine Skull 均为 Steam 讨论区页面实际作者；Anguirus 转身动画、12 kaiju、Pipeworks/Atari、平台、$29.99 等与 PlayStation Blog 及 Atari 新闻稿一致。
- **可验证引文**：Steam 讨论帖 5 篇 + 社区 Wiki 控制页 + Wikizilla 2002 原版说明，均于 2026-12-15 实际抓取核对（curl 落地 HTML 解析）。
- **不确定项标注**：左扳机开关锁定（[Unconfirmed]）、约 9 秒拾取物时限（[Community]）等未确认机制均显式标注，未写成确定事实。
- **来源冲突处理**：玩家称左扳机可关闭 lock-on，预发布社区 Wiki 把 L2/LT 映射为 crouch/run — 页面同时呈现两者并标 [Unconfirmed]，建议读者在游戏内控制设置验证，未单方面采信。
- **原版/重制版边界**：2002 原版自动面向最近对手、C 摇杆手动瞄准等明确写为原版基线，重制版是否完全沿用标为未官方确认。

### 一致性 / 内链 / 规格

| 检查项 | 结果 |
|--------|------|
| title 长度 | 53 字符（要求 40–60）✅ |
| description 长度 | 155 字符（要求 140–160）✅ |
| H1 数量 | 线上渲染 1 个 `<h1>`（模板由 title 渲染；正文无 `#` 标题）✅ |
| 首段词数 | 60 词（要求 40–60）✅ |
| 正文字数 | 1,315 词（`awk` 去 frontmatter；要求 800–1,500）✅ |
| 非文字元素 | ≥5 行数据表：7 行数据（9 行 markdown 表格）✅ |
| related | 块状数组：controls-guide / combat-mechanics-guide / beginner-guide / stages-guide / faq-content，5 个 slug 文件均存在 ✅ |
| 站内链接 | 5 个目标 slug 均存在（beginner / combat-mechanics / controls / faq-content / stages）✅ |
| 来源数 | frontmatter 10 条 = Official 2 + Community 7 + Editorial 1（≥2 独立来源且 ≥1 官方）✅ |
| 诚实标注 | `[Unconfirmed]` ×2、`[Community]` ×1，另表格状态列标注；英文标记 ✅ |
| 与既有页一致性 | 控制动词、能量共享、Anguirus 特性与 controls-guide / combat-mechanics-guide 口径一致；无重复整页意图（现有 9 篇无任何 lock-on/targeting/camera 小节）✅ |
| 残留 / 广告 | check-site-residue exit 0；check-ad-slots exit 0（render + live）✅ |

### 基建 / 命令结果

| 项 | 命令 | 结果 |
|----|------|------|
| 可扩校验 | `node scripts/expansion-targets.mjs --verify godzillameleewiki` | ✅ exit 0（PV30=1098 状态=加码） |
| seo-check 本地 | `node scripts/seo-check.mjs --site godzillameleewiki` | ✅ exit 0，ERROR 0 / WARN 1（存量 S-CANONICAL-STATIC） |
| 广告位 render | `node scripts/check-ad-slots.mjs godzillameleewiki` | ✅ exit 0 |
| 部署 | `env NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" ./deploy-wiki-site.sh godzillameleewiki` | ✅ 新部署 `https://godzillameleewiki-rb8pe4l27-zhaoq0103s-projects.vercel.app`；HTTP 200；dashboard 已注册 |
| seo-check 线上 | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` | ✅ exit 0，ERROR 0 / WARN 9（均为存量长度/canonical WARN） |
| 广告位线上 | `node scripts/check-ad-slots.mjs godzillameleewiki --live` | ✅ exit 0，通过 1/1 |
| 线上新页 | `curl --resolve godzillameleewiki.vercel.app:443:64.29.17.195 https://godzillameleewiki.vercel.app/guides/lock-on-targeting-guide` | ✅ HTTP 200；`<title>` 正确；H1 1；内容命中 106 |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，18 条 URL，含 `lock-on-targeting-guide` |

### 备注（非阻断）

- `deploy-wiki-site.sh` 第 0 步 lint 对 `lock-on-targeting-guide.md` 与存量 `sightings-guide.md` 报 `[h1] 正文没有 markdown H1` 的 WARN — 属预期：本站模板由 title 渲染 H1，任务规范要求正文不写 `#`，不影响线上（线上 H1 = 1）。
- 脚本 `vercel inspect` 3 次取不到 alias 显示「未知」；已用生产域内容级验证（新页 200 + 标题/正文命中 + sitemap 含新 slug）确认 alias 已指向本次部署。
- WebSearch 命中两篇评测（PlayDome 匈牙利文 / Xboxygen 法文）也提到 lock-on 问题，但直接抓取超时 / 403，未用作 frontmatter 来源，仅在扩充记录备注中说明上下文。
- 未做 git commit / push（由主 Agent 统一提交）。
