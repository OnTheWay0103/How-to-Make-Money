# QA 报告 — zedzonewiki（QA-R2-ZEDZONE）

> 审核日期：2026-11-11
> 审核对象：`zedzonewiki/`（8 篇攻略）+ 线上 `https://zedzonewiki.vercel.app`
> 上游：建站协调员交付（自报 8 篇 12,236 词 / seo-check exit 0 / residue exit 0 / ad-slots exit 1）
> 本文所有结论均为独立复核结果，未采信上游自述。

## 最终结论

**FAIL（单点阻断，1 项）**

| # | 阻断项 | 性质 | 退回 |
|---|---|---|---|
| 1 | Adsterra 两个 zone 为空（`global`/`guide` 无广告 ID），`check-ad-slots` 本地与线上均 exit 1 | **配置缺失（人工活）**，非渲染层缺陷 | 主 Agent → 飞书「站点台账(人工)」填三个广告位 → 20:00 `sync-ledger-manual.mjs` 回填后重新 QA |

- 内容、编造、SEO、Residue、线上结构、词数口径 **全部 PASS**。
- 阻断项只此一项，且**不能判定为渲染缺陷**（渲染层代码已验证正确，见 §4）；也**不因它是人工活而整站放行**，故整体判 FAIL 直到 zones 落地。

---

## 逐项检查表

| # | 检查项 | 命令 / 方法 | 结果 | 证据 |
|---|---|---|---|---|
| 1 | Residue 扫描 | `node scripts/check-site-residue.mjs --site zedzonewiki` | ✅ PASS | `✓ zedzonewiki 无模板残留`，exit 0 |
| 1b | 手工扫 app 页面 | `rg` 他站名/模板词 + 读 `app/page.tsx`、`app/faq/page.tsx`、`app/tier-list/page.tsx` | ✅ PASS | 他站游戏名/域名 0 命中；无 `S-PLACEHOLDER`；`PRIORITY_TIERS` 已填 4 层（S/A/B/C）+ Sources |
| 1c | 中文标记泄漏 | `rg '[\p{Han}]'` content/app/components/lib | ✅ PASS（渲染面） | 中文仅出现在代码注释（`ReactMarkdown.tsx`×4、`tier-list/page.tsx` throw 文案、`adsterra-zones.ts`、`seo-config.ts`），**英文页面无中文渲染** |
| 2 | 编造检查（抽样 4/8 = 50%） | 逐条对回 `zedzone-sources.md` + Valve 官方 API / Steam 商店页 | ✅ PASS（1 处元数据笔误，见 §2.4） | 见 §2 |
| 3 | SEO | `node scripts/seo-check.mjs --site zedzonewiki --live` | ✅ PASS | exit 0，`ERROR 0 / WARN 12` |
| 4 | 广告位本地 | `node scripts/check-ad-slots.mjs zedzonewiki` | ❌ FAIL（配置） | exit 1，两个 zone 无广告 ID |
| 4b | 广告位线上 | `node scripts/check-ad-slots.mjs zedzonewiki --live` | ❌ FAIL（配置） | exit 1，同上（静态检查未过时不进入 liveCheck） |
| 4c | 渲染层缺陷检查 | 读 `layout.tsx` / `PageAdBanner.tsx` / `GuideLayout.tsx` + `rg AdsterraSlot` | ✅ PASS | 无页面手写 `AdsterraSlot`；见 §4 |
| 5 | 线上结构 | `dig @1.1.1.1 +short` + `curl --resolve` 逐页 | ✅ PASS | 16 页全 200、每页 H1=1、sitemap 16 条；攻略页容器数受 zones 空影响见 §4 |
| 6 | 页数/词数口径 | 自写脚本去 frontmatter/code/链接后计词 | ✅ PASS | 8 篇全部 ≥1,200，合计 **12,687** 词 |
| — | 矩阵覆盖 | `node scripts/keyword-coverage.mjs --slug zedzone` | ✅ PASS | P0 8/8 = 100%，exit 0 |
| — | 来源核对 | 逐篇统计 frontmatter `tier` | ✅ PASS | 每篇 ≥3 条 Official；见 §7 |
| — | 写作规格 | 逐篇 title/description 长度 | ✅ 按现行口径记 WARN | title 48–58、desc 144–154（均在 40–60 / 140–160） |

---

## 1. Residue 明细

```
$ node scripts/check-site-residue.mjs --site zedzonewiki
✓ zedzonewiki 无模板残留
EXIT=0
```

手工复核（`app/page.tsx`、`app/faq/page.tsx`、`app/tier-list/page.tsx`）：

- 他站游戏名（witchspire / mistfall / aincrad / spiritvale / themound / zomboid / dayz / 7 days to die / state of decay）→ **0 命中**
- 模板占位（TODO / FIXME / Lorem / example.com / PLACEHOLDER / Hugo / `{{<`）→ 仅 `app/page.tsx:12` 一条**代码注释** `TODO(per site): add 4–8 verified Q&As`，下方 FAQ 已填 5 条，无渲染影响
- `app/tier-list/page.tsx` 的 `PRIORITY_TIERS` 已填 S/A/B/C 四层 + 每层 note + Sources 段，**无空占位**（seo-check 也未报 S-PLACEHOLDER）
- JSON-LD / schema 域名检查：`lib/schema.ts` 使用 `SITE_CONFIG.url`，未见他站域名

---

## 2. 编造检查（抽样 4/8，覆盖数字最密的 console-commands 与 release-date）

抽查篇目：

| # | 文件 | 页型 | 抽样理由 |
|---|---|---|---|
| 1 | `content/guides/zed-zone-console-commands.md` | codes | 指令与物品 ID 最密，2023 版数据 |
| 2 | `content/guides/zed-zone-release-date.md` | faq | 数字最密（价格/评测/日期/在线/配置） |
| 3 | `content/guides/zed-zone-weapons.md` | boss-or-mechanic | 含第三方物品 ID + 1.0 重武器 |
| 4 | `content/guides/zed-zone-survival-guide.md` | boss-or-mechanic | 含社区未证实配方与精确机制 |

### 2.1 Steam 官方 API 复核（独立抓取，2026-11-11）

```
$ curl --resolve store.steampowered.com:443:184.28.10.177 \
  "https://store.steampowered.com/api/appdetails?appids=1211600&l=english&cc=us"
HTTP 200, 61,091 bytes

name: ZED ZONE
dev: [ 'Leven Liu' ]    pub: [ 'INDIECN' ]
release: { coming_soon: false, date: 'Nov 5, 2026' }
platforms: {"windows":true,"mac":false,"linux":false}
price: USD 1199 → 719，discount 40%
recommendations: {"total":4109}
genres: Action,Indie,RPG,Simulation
supported_languages: 12
```

Steam 商店页 HTML 复核（`curl --resolve`，HTTP 200，242,515 bytes）：

```
Early Access Release Date: Mar 29, 2023
Release Date: Nov 5, 2026
Offer ends November 19  -40%  $11.99  $7.19
English Reviews: Very Positive (83% of 844)
Recent Reviews: Mostly Positive (79% of 566)
4,109 / 3,371 出现在页面聚合数据
```

Valve 在线人数 API（独立复采）：

```
$ curl --resolve api.steampowered.com:443:23.55.39.239 \
  "https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=1211600"
{"response":{"player_count":7576,"result":1}}
```

> 页面写的是 **6,684 @ 2026-11-11 10:58 UTC**（带时间戳的瞬时值）；复核时为 7,576。两者是不同时刻的瞬时值，**不构成矛盾**，且正文已明确「not a peak / not a daily average」，口径正确。

**核到并一致的字段（release-date 页）**：发售日 Nov 5 2026、EA Mar 29 2023、开发商 Leven Liu、发行商 INDIECN、价格 $11.99→$7.19（40%）、评测 4,109、好评 3,371（82.0%）、Very Positive、近 30 天 566/79%、英文 844/83%、仅 Windows、12 语言、appid 1211600、折扣截至 November 19（未标时区，页面写「不可判定」）。**共 14+ 字段一致**。

### 2.2 Steam 官方公告流复核（ISteamNews 全量 40 条，2026-11-11）

```
news count: 40
"console commands" => true
"up to 8"          => true
"Contaminated Water" => true
"Radiation Cloak"  => true
"White Falcon"     => true
"60mm"             => true
"November 6"       => true
```

- console-commands 页引用的官方原句 `"Confirmed use of trainers, console commands, save-file swapping, account boosting, or doctored screenshots will result in disqualification"` → 在官方公告语料中**命中**。
- 8 人 co-op、脏水/净水、辐射装备、Warden 60mm、White Falcon 外骨骼 → 均**命中官方公告**。

### 2.3 console-commands 专项结论

- `~` 开控制台：正文 `Whether the tilde key still opens the console in 1.0 is **[Unconfirmed]**` ✅
- 物品 ID 表：表头写 `ID (2023)`，表前整段写明 `They are **2023-era IDs, not confirmed for 1.0**. Treat every row as [Unconfirmed] until you test it.` ✅（全覆盖声明；无逐行标签，属可改进点，不阻断）
- 四条指令均注明 `quoted from those tables, not from a current official document` ✅
- 来源分层：N3 官方（仅证明「控制台存在且属作弊」）+ C1/C2 社区（指令/ID），**未把第三方 wiki 当官方来源** ✅
- 中文标记泄漏：无 ✅

### 2.4 发现的问题（非编造，元数据笔误）

- `content/guides/zed-zone-weapons.md:44` 的 source `date` 写作 **`2026-04-09 (published)`**，而同一 source 的 `text` 与 `console-commands.md:34` 均写 **2023-04-09**（`zedzone-sources.md` C2 亦为 April 9, 2023）。→ **年份笔误**，非事实编造，建议建站协调员改为 `2023-04-09 (published); 2026-11-11 (accessed)`。不阻断本轮（不影响正文与检索意图），列入遗留。

### 2.5 其余抽样页

- `release-date`：无自造数值；Steam Deck / 成就 / 主机版 / 历史峰值 / 折扣时区均写 `Unconfirmed` 或「不可判定」，未猜。
- `weapons`：无伤害/后坐力/耐久数值（正文明确「the game does not publish… we do not state any」）；Grindstone=57 标 2023 版 + `[Unconfirmed]`。
- `survival-guide`：烧水配方（campfire + cooking hob + cooking pot）标 `[Unconfirmed]`，并注明社区页 HTTP 403 未能核验；精确消耗率明确不写。
- 全域百分比扫描：仅 `release-date` 出现百分比，全部为官方数字（82.0% / 79.7% / 83% / 40%）。

---

## 3. SEO

```
$ node scripts/seo-check.mjs --site zedzonewiki --live
结果：✅ 通过  ERROR 0 / WARN 12
EXIT=0
```

WARN 分类（均**不阻断**，按 2026-10-29 决定 title/description 长度与 canonical 暂不处理，只记数）：

| 类型 | 数量 | 说明 |
|---|---:|---|
| L-TITLE-LEN | 5 | `/` 13 字符、`/guides` 26、`/faq` 70，另有 2 条 |
| L-CANONICAL | 4 | 静态页缺 rel=canonical（已知缺口） |
| L-DESC-LEN | 2 | `/guides` 139、`/tier-list` 161 |
| S-CANONICAL-STATIC | 1 | `lib/metadata.ts` 只在攻略页生成 canonical |

- ERROR 0 → **无内容层/结构层 ERROR**，无需 `.agent/seo-fix-zedzonewiki.md`（协调员未附，符合要求）。
- 8 篇攻略 frontmatter：title 48–58 字符、description 144–154 字符，均达标；线上每页 H1=1。

---

## 4. 广告位（分开写：配置缺失 vs 渲染缺陷）

### 4.1 结论：配置缺失（人工活），渲染层无缺陷

```
$ node scripts/check-ad-slots.mjs zedzonewiki
❌ zedzonewiki
   zone global/SocialBar 无广告 ID
   zone guide/NativeBanner 无广告 ID
共 1 站，通过 0，失败 1
EXIT=1

$ node scripts/check-ad-slots.mjs zedzonewiki --live
❌ zedzonewiki（同上两条）
EXIT=1
```

原因：`zedzonewiki/lib/adsterra-zones.ts` 两个数组为空（文件头注明 `AUTO-GENERATED by scripts/adsterra-sync.mjs`、`Empty on purpose`）。属**飞书「站点台账(人工)」三个广告位未填**导致，是配置/人工环节，**不是**渲染层缺陷。

> 说明：静态检查未通过时 `check-ad-slots --live` 不会进入 `liveCheck()`，因此该命令的 live 分支本轮实际未执行；线上 HTML 由本报告 §5 独立 `curl` 核对。

### 4.2 渲染层验证（源码 + 线上）

- `app/layout.tsx`：`<PageAdBanner />` 挂 layout 层（`ADSTERRA:PAGE:START/END`），`ADSTERRA_ZONES.global.map(<AdsterraSlot variant="global">)` 全站挂载 ✅
- `components/PageAdBanner.tsx`：渲染 `ADSTERRA_ZONES.guide`，且 `if (pathname?.startsWith('/guides/')) return null` → 攻略页不叠条 ✅
- `components/GuideLayout.tsx`：攻略页内联渲染 `ADSTERRA_ZONES.guide` → 攻略页 ad 来源唯一 ✅
- 手写 `AdsterraSlot` 检查：`app/**` 下**零手写**；仅 `layout.tsx`（合法挂载点）与 `AdsterraSlot/PageAdBanner/GuideLayout` 三个共享组件引用 → **无 FAIL 项** ✅

结论：**一旦 zones 填入，`/guides/<slug>` 将恰好 1 条、非攻略页各 1 条**；当前线上容器数为 0 是空配置的直接结果，不能据此判渲染缺陷。

---

## 5. 线上结构实测

```
$ dig @1.1.1.1 +short zedzonewiki.vercel.app
64.29.17.3
216.198.79.3
```

逐页 `curl --resolve zedzonewiki.vercel.app:443:64.29.17.3`：

| 页面 | HTTP | H1 数 | `id="container-` 数 |
|---|---:|---:|---:|
| `/` | 200 | 1 | 0（zones 空） |
| `/faq` | 200 | 1 | 0（zones 空） |
| `/tier-list` | 200 | 1 | 0（zones 空） |
| `/guides` | 200 | 1 | 0（zones 空） |
| `/about` | 200 | 1 | 0（zones 空） |
| `/contact` | 200 | 1 | 0（zones 空） |
| `/privacy` | 200 | 1 | 0（zones 空） |
| `/terms` | 200 | 1 | 0（zones 空） |
| `/guides/zed-zone-base-building` | 200 | 1 | 0（zones 空） |
| `/guides/zed-zone-beginner-guide` | 200 | 1 | 0（zones 空） |
| `/guides/zed-zone-best-build` | 200 | 1 | 0（zones 空） |
| `/guides/zed-zone-console-commands` | 200 | 1 | 0（zones 空） |
| `/guides/zed-zone-multiplayer` | 200 | 1 | 0（zones 空） |
| `/guides/zed-zone-release-date` | 200 | 1 | 0（zones 空） |
| `/guides/zed-zone-survival-guide` | 200 | 1 | 0（zones 空） |
| `/guides/zed-zone-weapons` | 200 | 1 | 0（zones 空） |

- 全部 16 页 **HTTP 200**、**H1 恰好 1 个** ✅
- `sitemap.xml`：HTTP 200，`<loc>` = **16 条**（8 静态 + 8 攻略）✅
- `/guides` 索引页链接到 **8 篇**攻略，slug 与矩阵一致 ✅
- 攻略页广告容器「恰好 1 个」：当前 0 个，**受 §4 配置缺失阻断，无法在线上验证到 1**，须待 zones 落地后复跑 `check-ad-slots --live`。

---

## 6. 页数 / 词数口径（自数，不采信自报）

计词方法：去 frontmatter、代码块、Markdown 链接语法、表格符号，统计含字母/数字的 token。

| 篇目 | 页型 | 正文词数 | ≥1,200？ |
|---|---|---:|---|
| `zed-zone-beginner-guide` | beginner | 1,741 | ✅ |
| `zed-zone-survival-guide` | boss-or-mechanic | 1,625 | ✅ |
| `zed-zone-base-building` | boss-or-mechanic | 1,553 | ✅ |
| `zed-zone-weapons` | boss-or-mechanic | 1,470 | ✅ |
| `zed-zone-best-build` | tier-list | 1,476 | ✅ |
| `zed-zone-console-commands` | codes | 1,534 | ✅ |
| `zed-zone-multiplayer` | faq | 1,604 | ✅ |
| `zed-zone-release-date` | faq | 1,684 | ✅ |
| **合计** | 5 类页型齐全 | **12,687** | 总词数 ≥8,000 ✅ |

> 上游自报 12,236 词，实测 12,687 词（均达标，差异来自计词口径）。页数 8 在 5–8 区间上限。

---

## 7. 矩阵覆盖与来源核对

```
$ node scripts/keyword-coverage.mjs --slug zedzone
P0: 8 词 / 8 已落地 / 100%（要求 100%）
P1: 1 词 / 0 已落地 / 0%（要求 D+30 ≥70%）
✓ P0 覆盖率 100%
EXIT=0
```

- P0 8/8 = 100% ✅；P1 本轮按计划不建（D+30 内补），不阻断。
- 脚本「矩阵外的页」列出 `zed-zone-best-build` 与 `faq`：前者**确在矩阵**（矩阵第 59 行），属脚本解析误报；`faq` 是站点级页面（`app/faq`），非矩阵攻略页，不属「为完整性建页」，不判 FAIL。

每篇来源层数（frontmatter）：

| 篇目 | Official | Community | Editorial |
|---|---:|---:|---:|
| base-building | 6 | 0 | 1 |
| beginner-guide | 3 | 0 | 1 |
| best-build | 4 | 0 | 1 |
| console-commands | 2 | 2 | 1 |
| multiplayer | 6 | 0 | 1 |
| release-date | 4 | 0 | 1 |
| survival-guide | 5 | 1 | 0 |
| weapons | 3 | 2 | 1 |

→ 每篇 **≥2 独立来源且 ≥1 官方** ✅。

---

## 8. 遗留（不阻断本轮，或待人工/下轮）

1. **广告位配置（阻断项）**：`lib/adsterra-zones.ts` 两个 zone 为空。需在飞书「站点台账(人工)」填 `global` / `guide` / `第三个广告位` 代码 → `sync-ledger-manual.mjs`（每日 20:00）回填部署 → 复跑 `node scripts/check-ad-slots.mjs zedzonewiki --live` 直到 exit 0。
2. **元数据笔误（建议修）**：`zedzonewiki/content/guides/zed-zone-weapons.md:44` 的 source `date` 应为 `2023-04-09 (published)`（现为 2026-04-09）。退回建站协调员，1 行改动。
3. **GSC**：本轮未涉及，按上线流程由主 Agent / 建站脚本处理。
4. **矩阵 P1 页**（vehicles / character-creation / mods / patch-notes）：D+30 前补，本轮不计入。
5. **console-commands 物品 ID 表**：已用「整段 2023 + [Unconfirmed]」覆盖，但无逐行标签；若后续按 1.0 实测更新，建议加 `Verified` 列。

---

## 报告规则核对

- Residue 状态：✅ Clean（含 app 页面手工复核）
- Content Quality Sampling：抽 4/8 = 50%，编造 0，元数据笔误 1（已列文件与行号）
- 每站最终结论：**FAIL**（唯一阻断项 = 广告位配置缺失，人工活，非渲染缺陷，退回主 Agent）
