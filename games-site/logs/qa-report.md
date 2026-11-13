# QA Report — shiftatmidnightwiki (expansion)

**Date:** 2026-11-13
**Scope:** `shiftatmidnightwiki/content/guides/how-long-to-beat-guide.md` (1 new guide, expansion)
**Mode:** quick

## Verdict: PASS

New expansion guide on story length and replay value. No fabrication, no template residue, no broken internal links, no duplicate title/description. SEO (local + live) exits 0 with ERROR 0. Ad-slot coverage passes. Live page returns HTTP 200 and appears in sitemap.

## Per-file results

| File | Body words | Title len | Desc len | H1 | File verdict |
|---|---|---|---|---|---|
| how-long-to-beat-guide.md | 1341 | 57 | 149 | 1 | PASS |

## Fact traceability

Every game-specific claim is graded in the article and traceable to a listed source:

- 13-night story, Endless Mode beta unlock, Q4 2026 roadmap, 15/30 new customers, cloud saves — official Steam announcements (2026-07-21 / 07-23 / 08-20 / 09-01), quoted verbatim in `sources:`.
- ~3.5 hours playtime, "ends at 13 days" complaint — one recent English Steam review, labeled [Community], flagged as a single reviewer benchmark not an average.
- Chapter select, multiple endings routing, "no traditional NG+" — community guides, labeled [Community].
- Ten achievements — consistent with the site's `achievements-guide`.

No invented mechanic, boss, item, or system. The page explicitly warns against unsupported "dozens of hours" and "NG+" claims.

## Residue

- Other-game name residue: none.
- Template-description residue: none.
- Fake studio/publisher residue: none.

## Link integrity

- `related:` 6 guides all exist (after-night-13, endings, achievements, endless-mode, story-walkthrough, beginner).
- Body links (achievements, endings, after-night-13, story-walkthrough) all exist.

## Infrastructure

- `seo-check.mjs --site shiftatmidnightwiki` → exit 0, ERROR 0 (77 WARN, pre-existing/deferred).
- `seo-check.mjs --site shiftatmidnightwiki --live` → exit 0, ERROR 0 (87 WARN, pre-existing/deferred).
- `check-ad-slots.mjs shiftatmidnightwiki` → PASS.
- Live verify: `/guides/how-long-to-beat-guide` HTTP 200, title rendered, present in sitemap (checked via `dig @1.1.1.1` + `curl --resolve`, not bare fetch).

## Ambiguity flagged (not a blocker)

The production alias could not be confirmed by `deploy-wiki-site.sh` ("alias → 未知"). Independently verified: the live host serves the new page with HTTP 200 and the sitemap lists it, so the alias points at this deploy.

## QA Report — 2026-11-13 21:5x（aviassemblywiki 新建站）

### 执行摘要
- 模式: quick
- 范围: 1 站 8 篇 guide（新建站全量首批）
- 结果: ✅ 全部通过（0 阻断 / 2 非阻断警告）

### 发现清单

| # | 严重度 | 站点 | 文件 | 问题类型 | 描述 | 建议操作 |
|---|--------|------|------|---------|------|---------|
| 1 | 🟡 | aviassemblywiki | 4 篇 | 长度 | 正文 1,786 / 1,872 / 1,861 / 1,864 词，超出 lint 建议区间 800–1600 | 不修：战略口径是 ≥1,200 且无上限，本轮首批 8 篇共 14,576 词 |
| 2 | 🟡 | aviassemblywiki | aviassembly-helicopter-vtol.md | 内链 | 站内攻略链接 2 条（建议 ≥3） | 下次扩充时补一条 |

### 虚构检测（本轮重点）

- 提取 8 篇正文中 50 条直接引语，全部能在 `ISteamNews/GetNewsForApp/v2?appid=2660460` 抓取的 20 篇官方公告原文中逐字找到（模糊比对，忽略标点/空白）。未命中项经逐条复查全部为 markdown 表格/省略号造成的提取假阳性。
- 唯一非官方来源（日文 atwiki）的内容都显式标注「日本 wiki 归属」，未当作官方事实。
- 全部 8 篇均写明「商店页 Multiplayer 是用户标签，官方特性列表是单机」，与 FAQ 页一致；无任何 PvP/联机/New Game+/DLC 类虚构。
- 未公布的数值（部件质量/推力、直升机部件名、任务数、地图尺寸）统一写「未公布」，未编造替代数字。

### 模板残留检查

- 其他游戏名：0 命中
- The Mound 模板描述短语：0 命中
- SpiritVale Studio / NACON：0 命中
- AdSense / ca-pub：0 命中

### 一致性检查

价格（¥42.00 / 折后 ¥29.40 至 2026-11-19）、发售时间（2026-11-12 14:00 UTC）、平台（Windows/Steam 单机）、本地化语种在首页、FAQ、beginner-guide、release-faq 四处一致。

### 基建检查

| 站点 | Build | Deploy | Sitemap | GA4 | GSC | 广告位 |
|------|:--:|:--:|:--:|:--:|:--:|:--:|
| aviassemblywiki | ✅ 21 页 | ✅ 200 | ✅ | ✅ 自动建 G-NP8MQR482H | ⏳ 待人工提交 | ⏳ 待人工填飞书两列 |

QA 结果: ✅ PASS (8/8) | 🟡 WARN (2, 非阻断) | 🔴 FAIL (0)

---

## QA Report — 2026-11-14（shiftatmidnightwiki 扩充单篇）

### 执行摘要
- 模式: quick
- 范围: 1 站 1 篇（本轮扩充 `antler-men-forest-folk-guide`）
- 结果: ✅ 全部通过（0 阻断 / 0 警告；1 条 🟢 观察项）

### 发现清单

| # | 严重度 | 站点 | 文件 | 问题类型 | 描述 | 建议操作 |
|---|--------|------|------|---------|------|---------|
| 1 | 🟢 | shiftatmidnightwiki | antler-men-forest-folk-guide.md | 来源强度 | 「doppelganger cult / harmless / 心形 token / 付 token」只有 Deltias 一条社区来源；正文已逐处标为 Unconfirmed，未写成既定事实 | 不修；后续若出现第二个独立来源再复核，可去掉 Unconfirmed 标记 |

未发现 🔴 阻断或 🟡 警告。

### 虚构检测（本轮重点）

- 逐项核对正文名词与来源：Bun Muen（开发商）、Kwalee（发行商）、2026-07-22（发售日）、3 人 co-op、doppelganger 伪装顾客、「execute on site」、漏放者当晚返回为怪物、森林为真实地点、Rakes 从森林出现、Night 10 森林 bucket→液体→grave→回店处理 entity、token 为真实货币——均可在 O1/O2/C1/C3/C4/C5 中找到对应原文或转述。
- 单一来源细节（cult / harmless / 心形 token / 付 token 机制）在正文与 frontmatter sources 中均标为 Unconfirmed；未虚构官方未公布的实体名、数值、日期或引文。
- 明确未把「Forest Folk」写成官方名称：正文写明商店页与 36 条公告均未提及该词。
- 核实后主动删除了初稿中「token 奖励最多 $10 / 额外 token」这一 tposegaming 未明确支持的表述，改为「赌博转盘每次 5 枚、奖励含帽子、重复帽子返还 5 枚」。
- 未引用任何 Reddit 帖（本轮 Reddit 不可达，已在 sources 记录）。

### 模板残留检查

- `check-site-residue.mjs shiftatmidnightwiki` → exit 0，无模板残留。
- deploy 步骤 0b 输出「✓ shiftatmidnightwiki 无模板残留」。
- 其他游戏名 / The Mound 模板短语 / SpiritVale Studio / NACON / AdSense ca-pub：0 命中（由上述脚本覆盖）。

### 一致性检查

- 「antler men / Forest Folk / horned people / deer people」在正文中作为同义玩家称呼并已说明非官方名称，表述一致。
- 与 `enemy-bestiary` 不冲突：该页未列 Forest Folk，正文也未声称其为已收录怪物。
- token 表述与来源对齐（赌博转盘 5 枚/次、帽子、重复帽子返还），未与其它页产生数值冲突（站内暂无其它页写 token 经济）。
- 内链 4 条均指向存在的 slug：doppelganger-guide / night-10-bucket-stuck-guide / story-walkthrough / money-guide。

### 基建检查

| 站点 | Build | Deploy | Sitemap | SEO(live) | 广告位(live) | 残留 | Dashboard | GA4 | GSC |
|------|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| shiftatmidnightwiki | ✅ | ✅ 200 | ✅ 含新 URL | ✅ exit 0（ERROR 0 / WARN 87） | ✅ exit 0 | ✅ exit 0 | ✅ 已注册 | 既有配置（本轮未动） | 既有配置（本轮未动） |

- `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → exit 0，ERROR 0。WARN 87 全部为既有页面/静态页的 title·description 长度、字数、canonical 已知缺口（2026-10-29 决定暂不处理），新页未新增 ERROR。
- 线上新页核验：HTTP 200，`<h1>` 唯一且与 title 一致，description 151 字符，canonical 指向自身，已进入 `/sitemap.xml`。

QA 结果: ✅ PASS (1/1) | 🟡 WARN (0) | 🔴 FAIL (0)
