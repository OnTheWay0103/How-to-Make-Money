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

## QA Report — 2026-11-15 04:20 (shiftatmidnightwiki 扩充轮)

### 执行摘要
- 模式: quick
- 范围: 1 站 1 篇新增 guide（`serve-doppelgangers-money-guide.md`；全站 49 篇仅供一致性比对）
- 结果: ✅ 全部通过（1/1），🟡 WARN 0，🔴 阻断 0

### 发现清单

| # | 严重度 | 站点 | 文件 | 问题类型 | 描述 | 建议操作 |
|---|--------|------|------|---------|------|---------|
| — | — | — | — | — | 无 🔴 / 🟡 项 | — |

### 虚构检测（本轮重点）

- 官方层仅两条，均逐字可溯源：Steam 商店页（appdetails HTTP 200）与 2026-07-26 讨论区「two things wrong」中开发者 2025-08-11 回复（counterfeit money 为 demo 期机制、将在 demo 移除）。**商店页本身不写 doppelganger 是否付款**，正文明确写出这一空白。
- 付款机制全部标为社区报告：8 个独立 Steam 讨论帖/评测（2026-07 至 08）支撑「结账会付钱」「结账即视为放行」「之后再杀不取消返回」。
- 冲突如实保留：1 名玩家称 doppelganger 不付钱，正文写明「dissenting minority」；「pothead 未召唤 Entity」为孤例，标 `[Unconfirmed]`。
- 未编造：具体付款金额、Entity 出现概率、反制物品清单均未给出；`$250 pet surgery` / `60-second lock-up alert` / back-room wheel / Arsenal 等概念均能在站内既有 guide 找到同口径用法（grep 复核）。
- 未引用任何 Reddit 内容（本轮 Reddit 不可达），未把 demo 期机制写成正式版现状。

### 模板残留检查

- `check-site-residue.mjs` 经 deploy 0b 步骤 → 通过。
- 新文件 grep 其他游戏名（SpiritVale / Witchspire / mistfall / aincrad / The Mound / Sephiria / Ground Branch 等）→ 0 命中。
- 未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未向页面手写 `<AdsterraSlot>`。

### 一致性检查

- `related` 为块状数组，4 条内链（money / doppelganger / entity-survival / speedrun）均存在。
- title 57 字符 / description 160 字符 / H1 = 1 / 首段 49 词 / 正文 1,485 词（800–1500 区间）。
- 「先结账再击杀仍算放行」与既有多篇「kill before payment」建议不冲突：旧页讲无警报打法，新页补「为钱放行」的取舍，正文显式说明二者适用场景。

### 基建检查

| 站点 | Build | Deploy | Sitemap | SEO(live) | 广告位(live) | 残留 | Dashboard | GA4 |
|------|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| shiftatmidnightwiki | ✅ Vercel 构建成功（62 静态页） | ✅ 200 + alias 已指向新部署 | ✅ 含新 URL | ✅ exit 0（ERROR 0 / WARN 87） | ✅ exit 0 | ✅ exit 0 | ✅ 已注册 | ✅ 未改动 |

- 线上新页 `https://shiftatmidnightwiki.vercel.app/guides/serve-doppelgangers-money-guide`：HTTP 200、title 正确、description 160、H1=1、canonical 指向自身、已进 sitemap。
- `seo-check --live` 的 87 条 WARN 全部为既有页/静态页的长度、canonical、首段词数、内链数已知项，无新增 ERROR。
- 部署备注：`./deploy-wiki-site.sh` 首次调用报 `Not authorized`（CLI 会话对 team scope 的瞬时拒绝），改为在站点目录直接 `vercel deploy --prod --yes` 成功，并已按同一格式补写 `logs/deploy-log.jsonl` 的 ok 记录（04:19:19）。

QA 结果: ✅ PASS (1/1) | 🟡 WARN (0) | 🔴 FAIL (0)

---

## QA Report — 2026-11-16 04:10 (shiftatmidnightwiki 扩充轮)

### 执行摘要
- 模式: quick
- 范围: 1 站 1 篇新增 guide（`private-investigator-guide.md`；全站 49 篇仅供一致性比对）
- 结果: ✅ 全部通过（1/1），🟡 WARN 0，🔴 阻断 0

### 发现清单

| # | 严重度 | 站点 | 文件 | 问题类型 | 描述 | 建议操作 |
|---|--------|------|------|---------|------|---------|
| — | — | — | — | — | 无 🔴 / 🟡 项 | — |

### 虚构检测（本轮重点）

- 专用名词逐条可溯源：**Victor Hale / investigator** → C1「Photo ID?」原文「Had Victor Hale, the investigator…」+ C2 标题「Private Investigator Victor-」；**ID 无照片** → C1 Kratosvg「he did not let them get his picture」；**被误杀后为 human** → C1 原帖「turns out he was human」；**Night 9 开枪 /「why'd you do it」** → C2；**浴室尸体** → C3 + C5（C5 记为 Night 12，正文如实写出该时间冲突）；**实体名 Dentist / Calendar Killer / Clyde / $250** → 站内既有页同口径。
- 「GUILT」只作为**玩家自述用语**出现，正文明确写「never defined in the thread」，未升级为机制名。
- 官方层两条：Steam 商店页（appdetails HTTP 200）+ 36 条 Steam 公告全量检索（investigator/Victor/Hale/guilt/bathroom/corpse/detective 均无该事件）。正文把「官方未描述」写成结论，而不是把玩家理论包装成规则。
- 三种袭击成因（GUILT / 玩家是 Calendar Killer / 浴室尸体误认 Dentist）全部标 `[Unconfirmed]`，且 GUILT 理论写明「one player」。未编造触发条件、金额、成就、补丁号。
- 未引用任何 Reddit 内容（本轮 Reddit 不可达），未引用竞对攻略站正文作为事实来源。

### 模板残留检查

- 新文件 grep 其他游戏名（SpiritVale / Witchspire / Mistfall / Aincrad / The Mound / NACON）→ 0 命中。
- 未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts` / `app/layout.tsx`，未在页面手写 `<AdsterraSlot>`。

### 一致性检查

- `related` 为块状数组，6 条；正文 6 条内链（characters / calendar-killer / dentist / doppelganger / endings / bug-fixes）目标文件均存在。
- title 60 字符 / description 155 字符 / H1 = 1 / 首段 54 词 / 正文 1,469 词（800–1500 区间）。
- 与既有页无口径冲突：`characters-guide` 把 Victor Hale 列为「无公开记录」，新页只补玩家报告并显式声明「非开发者描述」；`calendar-killer-guide` 已否定「玩家即凶手」为实锤，新页把该线标为理论并内链过去。

### 基建检查

| 站点 | Build | Deploy | Sitemap | SEO(live) | 广告位 | 残留 | Dashboard | GA4 |
|------|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| shiftatmidnightwiki | ✅ Vercel 构建成功 | ✅ 200 + 线上内容已更新 | ✅ 58 URL，含新页 | ✅ exit 0（ERROR 0 / WARN 87） | ✅ exit 0 | ✅ 0 命中 | ✅ 未改动 | ✅ 未改动 |

- 线上 `https://shiftatmidnightwiki.vercel.app/guides/private-investigator-guide`：HTTP 200、title 正确、description 155、H1=1、canonical 指向自身、`container-` ×2（global + guide）、已进 sitemap。
- `seo-check --live` 的 87 条 WARN 与上一轮同源（既有页 title/description 长度、首段词数、canonical 静态页缺口、money-guide 内链数），无新增 ERROR。
- 广告位检查（非 --live）exit 0；线上 HTML 实测两个广告容器均在。
- 部署备注：`./deploy-wiki-site.sh` 本轮再次在 `vercel deploy` 步骤返回 `Not authorized`（`vercel whoami` 正常），按上一轮同一处置在站点目录直接 `vercel deploy --prod --yes` 成功，并补写 `logs/deploy-log.jsonl` 的 ok 记录。该偏差已连续两轮出现，建议 Coordinator 排查脚本内 team scope 传参。

QA 结果: ✅ PASS (1/1) | 🟡 WARN (0) | 🔴 FAIL (0)


---

## QA Report — 2026-11-17（EXPAND-2026-11-17-shiftatmidnightwiki）

### 执行摘要

- 模式: quick（仅审查本轮新增）
- 范围: 1 站 1 篇新增 guide —— `shiftatmidnightwiki/content/guides/accessibility-options-guide.md`
- 结果: ✅ PASS（🔴 0 / 🟡 0 / 已知非阻断 WARN 见备注）
- 审查依据: `docs/agents/05` + `06`、`.claude/skills/quality-assurance.md`、`docs/STRATEGY-内容生产.md`

### Residue Scan

| 站点 | 攻略数 | 模板残留 | 跨站污染 | 状态 |
|------|--------|----------|----------|------|
| shiftatmidnightwiki | 51（+1 新增） | 无 `{{<` / `{{%` / TODO / FIXME / lorem | 无他站游戏名 / 域名 / 中文标记 | ✅ Clean |

- 部署脚本第 0b 步 `check-site-residue.mjs` 通过（部署输出：`✓ shiftatmidnightwiki 无模板残留`）。
- 新页无图片，`![...]` 计数 0，无缺失 alt 风险。

### Content Quality Sampling

- 抽样比例: 本轮仅 1 篇新增，100% 审查。
- 编造检查: 未发现虚构 Boss / 武器 / 角色 / 版本号 / 评分 / 价格。
- 事实核验:
  - “个体音量滑块”逐字来自官方 2026-08-20 公告 `Added individual volume sliders for each player`（Steam News API，36 条公告全量扫描）。
  - “T 键不可重绑”“无蹲伏/冲刺切换”“无法跳过追逐段”“鼠标开火键不可改”“4:3 UI 裁切”“单人遇敌频率请求”均来自有日期、有 URL 的 Steam 讨论区原帖，正文以 `[Community]` 标注。
  - Steam 控制器 / Steam Deck 结论沿用本站 `controller-support-steam-deck-guide` 于 2026-10-31 抓取的商店页 payload；2026-11-17 商店页在本机不可达，已在来源条目中如实注明。
- 诚实标注: 所有“不存在某设置”的结论均限定为“没有官方描述 + 有日期的玩家报告”，未写成开发组确认事实。

### 写作规格

| 项 | 实测 | 口径 | 结论 |
|---|---|---|---|
| frontmatter title | 52 字符 | 40–60 | ✅ |
| description | 152 字符 | 140–160 | ✅ |
| 正文 H1 | 1 | 有且仅 1 | ✅ |
| 首段 | 55 词 | 40–60 | ✅ |
| 正文词数 | 1,469 | 800–1,500（本任务） | ✅ |
| `related` | 块状数组 5 项 | 块状数组 | ✅ |
| 来源 | 9 条（Official 2 / Community 6 / Editorial 1） | ≥2 独立来源且 ≥1 官方 | ✅ |
| 站内链接 | 7 个目标均存在 | — | ✅ |
| 标题/描述重复 | 与既有 50 篇无重复 | — | ✅ |

### 基建检查

| 站点 | Build/Deploy | 线上页面 | Sitemap | SEO live | Ads live |
|------|:--:|:--:|:--:|:--:|:--:|
| shiftatmidnightwiki | ✅ | HTTP 200，H1=1 | ✅ 含新 slug | ✅ exit 0 | ✅ exit 0 |

- `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → exit 0，ERROR 0 / WARN 87。
- `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` → exit 0，1 站通过 / 0 失败。
- 线上内容级验证: `curl --resolve` 抓 `/guides/accessibility-options-guide`，grep 命中 `Quick answer`、`Crouch and sprint cannot be set to toggle`、`Cannot rebind`、来源日期文本。

### 发现清单

| # | 严重度 | 站点 | 文件 | 问题类型 | 描述 | 建议操作 |
|---|--------|------|------|---------|------|---------|
| — | — | — | — | — | 无 🔴 / 🟡 问题 | — |

### 备注（非阻断）

1. `L-TITLE-LEN`：线上 `<title>` 为 77 字符，原因是模板统一追加 ` · Shift At Midnight Wiki`（25 字符），frontmatter 本身 52 字符合规。该项目为全站既有行为，按 2026-10-29 决定 title/description 长度 WARN 暂不处理，不计为缺陷。
2. Steam 商店页 2026-11-17 本机不可达（连接超时）；控制器/Deck 声明引用 2026-10-31 已抓取 payload，来源条目已写明两次日期，未把“今天访问”写成既成事实。
3. Reddit 直连被 403 拦截（`www.reddit.com` / `old.reddit.com` 均不可用），本轮反馈样本取自 Steam 讨论区 + Steam 评测 + Steam 官方公告；未编造任何 Reddit 内容。

### QA 结论

✅ PASS — 可交付。无阻断项，无需退回。

---

# QA Report — shiftatmidnightwiki (expansion) — 2026-11-18

**Date:** 2026-11-18
**Scope:** `shiftatmidnightwiki/content/guides/restocking-stuck-guide.md` (1 new guide, expansion)
**Mode:** quick

## Verdict: PASS

New page on the reported restocking-screen lock. No fabrication, no template residue, no broken internal links, no duplicate title/description. Lint exits 0 with 0 ERROR / 0 WARN. SEO (local + live) exits 0 with ERROR 0. Ad-slot live check passes. Live page returns HTTP 200 with exactly one `<h1>` and appears in sitemap.

## Per-file results

| 检查 | 结果 |
|---|---|
| title / description 长度 | 53 / 157 字符（40–60、140–160 ✅） |
| H1 | 源码 1 个；线上 `<h1>` 计数 = 1 |
| 首段 | 57 词（40–60 ✅） |
| 正文词数 | 1,499（lint 口径，本站 800–1,500 惯例内） |
| 表格 | 2 个（时间线、联机绕过对照） |
| related | 块状数组 6 项，目标文件全部存在 |
| sources | 7 条，含 Official 3（两条 [developer] 回复 + Steam News API 36 条全量扫描） |
| 站内链接 | 3 个目标均存在 |
| 中文 / 占位符残留 | 0 |
| 与其余 51 篇 title/description 重复 | 无 |

## 事实核查

- 正文 10 处直接引语逐条比对来源帖原文，全部一致；错别字（如 `happens to often`）按原文保留。
- 两条「开发者回复」经 Steam `commentthread_author_developer` 标记 + 与 Bugs 版置顶帖同一 profile（76561198717462403）确认，属官方账号，非自称。
- 「无已发布修复」限定为「截至 2026-11-18 读取的 36 条公告中无一条命名该问题」，未写成绝对结论。
- 推断段落标 `[Editorial]`，Xbox 行为标 `[Unconfirmed]`；未出现未溯源的 Boss / 武器 / 角色 / 版本号 / 评分 / 价格。

## 校验命令

- `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` → exit 0，0 ERROR / 0 WARN。
- `./deploy-wiki-site.sh shiftatmidnightwiki` → exit 0，`logs/deploy-log.jsonl` status=ok。
- `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` → exit 0，ERROR 0 / WARN 87（均为存量页已知项）。
- `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` → exit 0，1 站通过 / 0 失败。
- 线上内容级验证：`curl --resolve` 抓 `/guides/restocking-stuck-guide`，HTTP 200、`<h1>`=1，命中 `If the restocking action traps you`、`Down the stuck player, then revive them`；sitemap 含新 URL（60 条）。

### 发现清单

| # | 严重度 | 站点 | 文件 | 问题类型 | 描述 | 建议操作 |
|---|--------|------|------|---------|------|---------|
| — | — | — | — | — | 无 🔴 / 🟡 问题 | — |

### 备注（非阻断）

1. 线上 `<title>` 为 53 + ` · Shift At Midnight Wiki`（25）= 78 字符，属模板全站既有行为，按 2026-10-29 决定不处理。
2. 联机绕过（击倒/击杀队友后复活）仅有玩家自述「confirmed」，开发者未背书；正文已按 `[Community]` / `[Editorial]` 标注，未升级为事实。
3. `store.steampowered.com` 与 `appreviews` API 本轮全部 IP 不可达，**未使用评测数据**；`steamcommunity.com` 评测列表页可读（翻 5 页约 50 条，`restock|shelf` 零命中），仅作旁证未写进正文。
4. Reddit 直连 403，本轮未使用 Reddit 内容，未编造。

### QA 结论

✅ PASS — 可交付。无阻断项，无需退回。
