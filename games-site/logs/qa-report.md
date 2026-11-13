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

---

## QA Report — 2026-11-14（deeprockgalacticroguecorewiki 新建站）

### 执行摘要
- 模式: quick
- 范围: 1 站（8 篇 guides + `/tier-list` + `/faq` + 首页 FAQ）
- 结果: ✅ 全部通过（0 阻断 / 0 警告；3 条 🟢 观察项）

### 发现清单

| # | 严重度 | 站点 | 文件/页面 | 问题类型 | 描述 | 建议操作 |
|---|--------|------|-----------|---------|------|---------|
| 1 | 🟢 | deeprockgalacticroguecorewiki | tier-list + 3 篇职业 build | 排名口径 | 职业排名（S Falconer/Retcon、A Guardian/Spotter、B Slicer）是社区榜单加编辑判断，来源互相冲突（Destructoid 把 Guardian/Slicer 放 S，TheGamer 排名不同）；页面已标 community-reported / patch-dependent | 不修；下个补丁或新榜单出现时复核 |
| 2 | 🟢 | deeprockgalacticroguecorewiki | gatekeeper-boss-guide.md | 来源强度 | 三个 Gatekeeper 血量 15,000/12,000/11,000 只有单一社区来源，正文与 frontmatter sources 均未写成事实 | 不修；等第二个独立来源 |
| 3 | 🟢 | deeprockgalacticroguecorewiki | sources.md / 多篇 | 来源可达性 | Steam 商店与 API、Mobalytics 全文、Wikipedia 等在本机网络不可达；sources.md 标 partial，正文只使用搜索摘要能支持的内容 | 不修；保持 partial 记录 |

未发现 🔴 阻断或 🟡 警告。

### 虚构检测（本轮重点）

- 官方事实可溯源：1–4 player co-op roguelite、EA 2026-05-20、任务 45–50 分钟、Phase Suit / Active Ability / Reclaimer weapon、Expenite → Processor Drone、RV-09 Ramrod 永久解锁、5 个 Reclaimer、standalone not DLC —— 均对应官方站/FAQ（O1/O2）。
- Update 03（2026-11-04）内容（Balgorath、Ventura、Neurotixn、Elemental Upgrades、Reroll terminal、Flux Quartz）来自社区 wiki（C4），正文明确标为 community wiki。
- 具体数值（Slice 560 伤害 / 3 米玻璃 / 20 秒 CD、Shield Belt 15 秒、eye 约 3 倍伤害、Expenite 120→230、每多一名玩家敌人血量约 +50%、五档稀有度）全部标 community-reported / community testing，未写成官方。
- 刻意不写：三个 Gatekeeper 血量、Ascension 具体成本、Flux Quartz 掉率、武器精确 DPS 表 —— 单一来源或官方未公布。
- 价格：只在 FAQ 写 KitGuru 报道的 £24.99，并注明地区价不同、以商店页为准；未编造 USD 价。
- 未出现占位符/模板文案：`grep -rniE "lorem|placeholder|TODO|example.com"` 在 `app/ components/ content/ lib/` 0 命中（首页 FAQ 的模板 TODO 注释已删除）。
- 未引用 Reddit；所有 sources 条目带 URL 与 2026-11-14 抓取日期。

### 模板残留检查

- `check-site-residue.mjs --site deeprockgalacticroguecorewiki` → exit 0。
- deploy 步骤 0b 输出「✓ deeprockgalacticroguecorewiki 无模板残留」。
- AdSense `ca-pub`：0 命中；GA4 为脚本新建 `G-GXH2B3J0RP`，非从在运营站复制。

### 一致性检查

- 发售日 2026-05-20、EA 状态、1–4 人、5 职业、任务 45–50 分钟在首页 / FAQ / beginner / co-op 四处一致。
- 职业名 Guardian / Falconer / Slicer / Spotter / Retcon 全站一致；tier-list 排名与三篇 build 的表述一致（S Falconer/Retcon、A Guardian/Spotter、B Slicer）。
- 价格只在 FAQ 出现一次完整口径；beginner-guide 明确写「本网络取不到商店页，故不引价」。
- 内链：8 篇内所有 `/guides/<slug>` 均指向存在的 slug，0 死链；tier-list 与 faq 的站内链接可解析。
- 每篇 title 41–51、description 151–159、H1=1、首段 57–59 词、正文 1,201–1,434 词（站内统计口径）。

### 基建检查

| 站点 | Build | Deploy | Sitemap | SEO(live) | 广告位(live) | 残留 | Dashboard | GA4 | GSC |
|------|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| deeprockgalacticroguecorewiki | ✅ 8 篇 | ✅ 200 | ✅ 16 URL | ✅ exit 0（ERROR 0 / WARN 10） | ⏳ exit 1（两 zone 无 ID，新站待人工填台账） | ✅ exit 0 | ✅ 已注册 | ✅ 自动建 G-GXH2B3J0RP | ⏳ 文件已部署，待人工提交 |

- `seo-check --live` 的 10 条 WARN 均为模板既有口径：静态页 title 长度（布局追加后缀）、静态页 canonical 缺失（2026-10-29 决定暂不处理）、首页 description 178 字符（来自 SITE_CONFIG，未手改）。
- 线上核验（curl --resolve；alias 已用新首段文本确认指向本次部署）：`/`、`/guides/beginner-guide`、`/guides/falconer-build-guide`、`/guides/weapons-guide`、`/guides/gatekeeper-boss-guide`、`/faq`、`/tier-list` 全部 200 且 H1=1；`/sitemap.xml` 200，含 16 条 URL（8 静态 + 8 攻略）。
- 广告位：`check-ad-slots.mjs --site deeprockgalacticroguecorewiki --live` exit 1，输出 `zone global/SocialBar 无广告 ID` / `zone guide/NativeBanner 无广告 ID`；新站未填飞书人工表，属预期，未修改 `lib/adsterra-zones.ts`。

QA 结果: ✅ PASS (8/8) | 🟡 WARN (0) | 🔴 FAIL (0)
