# QA Report — 2026-12-14 — stagetourwiki（新建，BUILD-STAGETOUR-2026-12-14）

> 模式：**quick**（仅本轮新建 8 篇 + 模板路由页 `/faq` `/tier-list` + 基建）。工作目录 `games-site/`。只报告，未改站点代码/内容，未 commit。

## 0. stagetourwiki — STAGE TOUR（appid 4452700，RedOctane Games，2026-12-14 上线）

**结论：有条件 PASS（0 🔴 阻断 / 8 🟡 警告 / 2 🟢 建议；警告均不阻断上线）**

- **虚构检测（8/8 篇逐篇核对官方源 O1–O9）**：✅ 未发现 🔴 明确虚构。游戏特有名词/数字均可落到 `keyword-results/stagetour-sources.md` 的官方条：Steam API 价格 $39.99 / ¥170 与 `recommendations 2,097`、官网 14 项硬件/套装价格（$129.99/$199.99/$299.99/$349.99/$109.99/$199.99/$19.99/$59.99/$29.99/$24.99/$69.99 等）、四平台 + Windows/Linux 无 macOS、PC 最低/推荐配置、八种语言、Legacy 兼容列表（PC 长名单 / PS5 / Xbox Series X|S / Switch 2 各短名单）、Drums 4 pad+kick、Pro Drums 3 cymbals、Expert+ 双踩、Roadie MIDI Adapter、Drum Tap Mode（5 键）、50+ bandmates 与官方点名 10 位（Rex Vandal 等，拼写逐一吻合）、7 个 venue 及城市、180+ Gibson/Epiphone/Kramer 琴与漆色示例、95 首及各年代数量 3/6/10/11/14/51、官方三套 Tour builds 及每张 pedal 数值、Judgements 评级阈值与命中窗、Tour 15 首 = 5 stages × 3 gigs / Stage Boss / Final Boss、Karaoke 至多 4 人且不判音准、Quickplay 1–4 人本地/在线 + crossplay、Launch Update 已知问题清单。未发现"单机声称联机"类反向虚构、未编造 DLC/季票/Boss 名。
- **口径冲突如实标注**：发售日 **官方 FAQ 2026-12-10** 与 **Steam API 2026-12-09** 并列写在 release-date-platforms 页首页首段 + 专节、`/faq` Q1、首页 FAQ；`lib/schema.ts` `datePublished: 2026-12-10` 取 FAQ 主口径（未把冲突掩盖）。解锁时刻仅引 QR 12am ET Dec 10，其余标 `[Unconfirmed]`。Metallica 在 PDF 曲目抽取中未检出 → 明确标 `[Unconfirmed]`、未编造其曲名；2020s 仅列抽取到的曲目不补全；区域价、Steam Deck、Demo、Steam Workshop、角色创建器、Switch 2 鼓硬件/joy-con 方案、Switch 2 vs PS5 性能、零售补货日均标 `[Unconfirmed]`。
- **诚实标注**：`[Unconfirmed]` 全英文（8 篇 0 个中文字符，无中文标记/机翻混用）；`[Official]` / `[Community]` 分层使用，社区源（stagetour.wiki 2026-08-27 快照、Steam 评测/讨论）均标 Community 且注明过时/玩家报告；Bandmates 未编个人传记与解锁条件；Drums/Controllers 社区报告与 O5 官方已知问题分开陈述。

### 虚构检测抽样表（Content Quality Sampling）

| # | 文件 | 抽查对象（游戏特有名词/数字） | 对照源 | 结果 |
|---|---|---|---|---|
| 1 | release-date-platforms.md | Dec 10 vs Steam 9 Dec、四平台、Win/Linux 无 macOS、8 语言、PC 配置、Switch 2 drums after launch、Launch Update 问题 | O1、O2、O3、O5、O6、O7 | ✅ 一致，冲突披露 |
| 2 | price-bundles-editions.md | $39.99 / ¥170、14 项官网价、QR 为预购下载码非兑换码、12am ET、Purple Dot、Jan 28–Feb 11（年份标未写）、US 五零售、AUD $63 标社区 | O1、O2、O6、O8、B2 | ✅ 一致，无编造码 |
| 3 | controllers-compatibility.md | Kramer 特性（hall-effect/硅胶品丝/dongle 藏颈）、全平台 legacy 名单与 `*`/`**`、跨平台互用、其他节奏游戏兼容、移除自定义键位 | O2、O3、O4、O5、B1/B2/B3 | ✅ 一致（🟡 4 见下） |
| 4 | drums-guide.md | 4 pad+kick、Pro Drums 3 cymbals、Expert+ 双踩、Flam 1/64、MIDI/Roadie、5 键 Drum Tap、Drum Tuning Suite、No Kick、0.75x–1.25x、Tour 不支持 Drums/Vocals、Switch 2 无 legacy 鼓 | O2、O3、O4、O5、O7、B2/B3 | ✅ 一致（🟡 3 见下） |
| 5 | beginner-guide.md | Calibration 示例谱面、No Fail、10 连击 +1 至 4x、Octane 100 / 25 / 50 开 Stage Power、Judgements 评级表与命中窗、Tour 15 首/5×3/Stage Boss、Signature Effect/Stars/Crowd Goals、Tutorials basic/advanced/pro | O2、O3、O5 | ✅ 一致 |
| 6 | multiplayer-crossplay.md | Quickplay/Karaoke 1–4 本地或在线、Tour 单人、跨平台 yes、离线可玩、账号在 Settings 建、PvP 分类存在但无 ranked 细节、Practice 多人未确认 | O1、O2、O3、O5 | ✅ 一致（Practice 表格行略超前，见 🟡） |
| 7 | setlist-songs.md | 95 首、年代 3/6/10/11/14/51、Reveal #17 77/95、#10 51、#9 48、#7 25、2027 DLC、Backstage Hub 点歌、1990s/2010s 完整 14 首、Metallica Unconfirmed | O2、O3、O7、O9、O1、B1 | ✅ 一致，未补造 2000s/2020s 缺项 |
| 8 | bandmates-characters.md | 50+、10 位点名角色、3 种解锁路径、alternate styles、180+ 琴、14 个漆色示例、7 venue+城市、无自由创建器、无角色属性加成、无 GH 联动 | O1、O3、B1 | ✅ 一致，未编传记 |

### 一致性核对

| 项 | 各页 / 首页 / FAQ / tier-list / schema 表现 | 结果 |
|---|---|---|
| 发售日 | 全部主口径 Dec 10；Steam API 9 Dec 冲突在 release 页 + `/faq` Q1 + 首页 FAQ 披露；schema 12-10 | ✅ |
| 价格 / 套装 | $39.99、$129.99 / $199.99 / $299.99 / $349.99、$109.99、$199.99、From $19.99、$59.99、$29.99、$24.99、$69.99 全站一致 | ✅ |
| 平台 / OS | PC（Steam、Epic；Win+Linux，无 macOS）、PS5、Xbox Series X\|S、Switch 2；ESRB / PEGI·USK·ACB 一致 | ✅ |
| 模式 / 人数 | Quickplay 1–4 本地/在线、Karaoke 1–4、Tour 单人 15 首（5×3，Stage Boss/Final Boss）、Judgements 见 Quickplay、Practice；Tour 首发无 Drums/Vocals | ✅ |
| 歌单 | 95 首，1970s 3 / 1980s 6 / 1990s 10 / 2000s 11 / 2010s 14 / 2020s 51，2027 DLC 一致 | ✅ |
| Bandmates | 50+、官方点名 10 位、3 解锁路径、180+ 琴一致 | ✅ |
| 开发/发行 | RedOctane Games 全站一致（footer/about/terms/schema/正文） | ✅ |
| 邮箱 / 信任页 | zhaoq8278@gmail.com（footer/contact/privacy 三处一致）；privacy/terms/about/contact 线上 200；Footer 链 Privacy + Terms | ✅ |

### 模板 / 跨站残留（Residue Scan）

| 站点 | 攻略数 | 模板残留 | 状态 |
|---|---|---|---|
| stagetourwiki | 8 | `node scripts/check-site-residue.mjs stagetourwiki` exit 0「无模板残留」；手动 grep 他站游戏名/域名/模板短语无命中（仅 "Mastodon" 被 `TODO` 大小写误命中，非残留）；无 Hugo shortcode；无 `ca-pub`（layout AdSense `<script>` 受空 `googleAdsenseId` 门控，线上 HTML 无 `adsbygoogle`/`ca-pub`）；无 codes 路由/页（QR/download code 仅在 price 页作"非游戏内兑换码"说明，按矩阵设计）；GA4 线上 `G-JMFJPJ9Q75` 生效；sitemap 16 条 URL（8 静态 + 8 攻略） | ✅ Clean（模板**语义**残留见 🟡 5–7，非他站名） |

### 页面矩阵与来源检查

- `node scripts/keyword-coverage.mjs --slug stagetour`：**P0 8/8 = 100%**，exit 0。矩阵外页仅 `faq`（矩阵「模板路由页」已登记，属预期路由，不算无意图页）。
- 每页来源（frontmatter `sources` + `stagetour-sources.md`）：**每篇 ≥4 源（Official 3–5 + Community 1）**，均 ≥2 源且 ≥1 官方。✅
- 无来源数字均标 `[Unconfirmed]`（全文 `[Unconfirmed]` 出现 0–12 次/页），未发现用总免责句漂白数值。

### 格式 + 页型 + 词数

| 页（slug） | 页型 | 正文词数* | 首段词数 | H1 | 问题式 H2 / H2 | 表格块（数据行） | 非文字元素 | related 块状 | 站内链接（去重） | title 字符** | description 字符 | `[Unconfirmed]` |
|---|---|---:|---:|---:|---:|---:|:--:|:--:|---:|---:|---:|---:|
| release-date-platforms | faq | 1,532 | 48 | 1 | 1 / 9 | 2（5+5） | ✅ 表格×2 | ✅ | 4 | 47 | 152 | 8 |
| price-bundles-editions | faq | 1,551 | 47 | 1 | 2 / 6 | 1（14） | ✅ 表格 | ✅ | 5 | 48 | 158 | 7 |
| controllers-compatibility | faq | 1,684 | 47 | 1 | 0 / 7 | 1（5） | ✅ 表格 | ✅ | 4 | 52 | 158 | 0 |
| drums-guide | boss-or-mechanic | 1,788 | 54 | 1 | 1 / 9 | 2（7+7） | ✅ 表格×2 | ✅ | 3 | 49 | 154 | 3 |
| beginner-guide | beginner | 1,859 | 49 | 1 | 0 / 8 | 3（7+6+10） | ✅ 表格×3 | ✅ | 6 | 50 | 157 | 0 |
| multiplayer-crossplay | faq | 1,677 | 45 | 1 | 0 / 8 | 2（5+7） | ✅ 表格×2 | ✅ | 4 | 46 | 143 | 2 |
| setlist-songs | faq | 1,455 | 49 | 1 | 2 / 9 | 2（6+14） | ✅ 表格×2 | ✅ | 4 | 49 | 158 | 5 |
| bandmates-characters | boss-or-mechanic | 1,545 | 48 | 1 | 2 / 9 | 2（10+7） | ✅ 表格×2 | ✅ | 6 | 48 | 155 | 12 |

\* QA 脚本口径正文词数（含表格文字），合计约 **13,091**（≥8,000，单篇均 ≥1,200）；`lint-guides.mjs --site stagetourwiki` exit 0 = **0 ERROR / 3 WARN**（beginner 1770 / drums 1705 / multiplayer 1629 超 800–1600 建议上界，规范只设下限，不阻断）。
\** frontmatter title 46–52 全在 40–60；加模板后缀「 · STAGE TOUR Wiki」后 `/guides/bandmates-characters` 66 字符（seo-check WARN，按 2026-10-29 决定不处理）。description 143–158 全在 140–160。H1 线上实测 = 1（ReactMarkdown 移除正文首行 H1，标题由 frontmatter 渲染）。
- 页型覆盖：新手 1、核心机制 2（drums / bandmates）、FAQ 5、`/tier-list` 模板路由已填实（编辑输入分级 + 官方 Tour builds，非空占位）；`codes` 页按矩阵**有意不建**（买断制、无游戏内兑换码，回答已并入 price 页）。无批量灌水痕迹（每页结构与内容独立）。

### 基建检查

| 站点 | Build | Deploy | Sitemap | GA4 | GSC | Dashboard | Ad slots | SEO (`--live`) |
|---|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| stagetourwiki | ✅ `pnpm build` exit 0（21 路由） | ✅ 抽检 6 路由 `/`、`/guides/setlist-songs`、`/guides/price-bundles-editions`、`/faq`、`/tier-list`、`/guides/bandmates-characters` 均 200、H1=1；`/privacy` `/terms` `/about` `/contact` `/guides` 200 | ✅ 16 URL 含 8 slug | ✅ `G-JMFJPJ9Q75` 线上 HTML 可见 | 🟡 验证文件 `public/google12f8715471cef7b7.html` 在位；`gsc-auth --status` 显示已见 123 属性全部已验证、台账 GSC=是 111 行对得上（不含新站）→ 新属性待人工建/验证 | ✅ `check-dashboard-registry --site stagetourwiki` exit 0 | 🟡 空 zone（见 🟡 1） | ✅ `seo-check --site stagetourwiki --live` exit 0，**ERROR 0 / WARN 11**（WARN = L-TITLE-LEN 5 + L-CANONICAL 4 + S-CANONICAL-STATIC 1 + L-DESC-LEN 1；`logs/seo-fix-stagetourwiki.md` 在位，ERROR 清单为空） |

- 广告接线复核：`AdsterraSlot` 只在 `app/layout.tsx`（global）+ `components/PageAdBanner.tsx`（静态页 guide）+ `components/GuideLayout.tsx`（攻略页 guide，PageAdBanner 在 `/guides/*` 返回 null 防叠放）使用，**无页面手写广告**；空 zone 属预期缺口。

### 🟡 警告（不阻断，记录备查）

1. **广告位空 zone**：`node scripts/check-ad-slots.mjs stagetourwiki` / `--live` exit 1，global/SocialBar 与 guide/NativeBanner 均无 ID。渲染层接线正确；唯一入口是飞书「站点台账(人工)」两列，20:00 `sync-ledger-manual` 回填部署。本轮未编造/手改 zones。
2. **GSC 属性待建/验证**：`public/google12f8715471cef7b7.html` 已就位，但 `gsc-auth --status` 对账 111 行未见 stagetourwiki；属性建立并验证后由 `gsc-submit-sitemaps.mjs` 自动提交 sitemap（人工活/下一轮体检补）。
3. **drums-guide.md 两处官方源未直接支持的推断**：(a) 对比表行「Expert+ (single pedal) … Expert+ is playable on a single pedal」——O2 写的是「Pro Drums … Expert+ 需 two kick pedals / 快速 double bass 曲目兼容 Expert+（需两个 kick pedals）」，页面同文其余段落也写「Expert+ adds a second kick pedal」；建议改为「Expert+ 为双踩编排，单踏板非官方确认玩法」或标 `[Unconfirmed]`（不构成 🔴 虚构，属推断/表述张力）。(b) 表行 Standard Drums 硬件列「Basic drum controller or keyboard/gamepad equivalent if supported」——O1–O9 只确认 Arcade 4/5-Lane 用键盘/手柄，未说 Drums 可用键盘/手柄；建议删掉该半句或标 `[Unconfirmed]`。
4. **输入默认硬件推断**：`beginner-guide.md` 表格与 `/tier-list` 对比表把 Lead/Groove 默认输入写「Guitar controller or keyboard」、Drums 写「Drum kit, MIDI e-kit or supported controller」；O2/O3 仅明确键盘/手柄用于 Arcade 4/5-Lane，O1 `about_the_game` 列出 PC Keyboard 作为可玩输入但未说明可用于 Lead/Groove（O2 明写「不用乐器控制器也能玩（Arcade 4-Lane/5-Lane 用标准手柄/键盘）」）。建议收窄为「Guitar controller」或标 `[Unconfirmed]`。
5. **Header 导航标签模板语义残留（用户可见）**：`components/Header.tsx` 把 `/tier-list` 导航项标为「Upgrade Priority」，但该页是「STAGE TOUR Input Tier List and Tour Mode Builds」（非 RPG 升级优先级页）——建议改标签为「Tier List」（非阻断）。
6. **模板语义残留与文案小瑕**：`app/terms/page.tsx` 第 23 行「connected to RedOctane Games or RedOctane Games.」（`{{DEVELOPER}} or {{PUBLISHER}}` 占位符两值相同导致重复）；`app/guides/page.tsx` description 含「boss strategies」、`app/about/page.tsx` 含「bosses, items」「upgrade priority」、`lib/metadata.ts` keywords 含「STAGE TOUR boss guide」等——属模板通用文案（about 同句在 56 站存在，全站级非本站在独有），与 STAGE TOUR 实际页型不符，建议后续统一清理。
7. **信任页模板沿用项**：`privacy`/`terms` 「Last updated: October 24, 2026」；`privacy` 与 `terms` 仍写 Google AdSense 为广告方（项目 2026-10-25 起 AdSense 暂缓、只走 Adsterra）——模板通用文案，非阻断，建议合规审计时统一处理。
8. **孤儿文件**：`content/home-content.md` 在站内代码无任何读取方（`rg home-content` 空；首页内容/FAQ 硬编码在 `app/page.tsx` + `getAllGuides`）——按 Profile 记孤儿，建议归档或由模板移除（未删改）。

### 🟢 建议（不阻断）

1. `lib/schema.ts` `videoGameSchema()`：`operatingSystem: 'Windows'`、`platform: ['Steam','PC']` 未含 Linux / PS5 / Xbox Series X\|S / Switch 2，`genre: ['Video Game']` 可补 Action/Music；`datePublished: 2026-12-10` 与官方 FAQ 一致（无需改）。
2. 歌单页诚实说明 2000s 11 首与 2020s 51 首未完整摘录（PDF 文本抽取不全）；后续若拿到完整 95 首列表可补齐曲目表（当前留白优于编造）。
3. `multiplayer-crossplay.md` Practice 表格行写「Single-player practice / Local practice」，同页正文又说 Practice 多人支持未确认——建议表格改为「Not specified / [Unconfirmed]」保持一致。

### 证据命令摘要

```
node scripts/check-dashboard-registry.mjs --site stagetourwiki   → ✓ 已在 dashboard 注册 (exit 0)
node scripts/check-ad-slots.mjs stagetourwiki / --live            → ❌ global、guide 无广告 ID (exit 1，预期缺口)
node scripts/check-site-residue.mjs stagetourwiki                 → ✓ 无模板残留 (exit 0)
node scripts/lint-guides.mjs stagetourwiki                        → 0 ERROR / 3 WARN (exit 0)
node scripts/keyword-coverage.mjs --slug stagetour                → P0 8/8 100% (exit 0)
node scripts/seo-check.mjs --site stagetourwiki --live            → ✅ 通过 ERROR 0 / WARN 11 (exit 0)
cd stagetourwiki && pnpm build                                    → exit 0 (21 routes)
curl -s https://stagetourwiki.vercel.app/{,guides/setlist-songs,faq,tier-list,...} → 200, H1=1
```

---

# QA 报告 — 2026-12-08（04:00 轮，quick）

> 本轮：新建 aminimawiki + groundworksimulatorwiki（各 8 篇）。下方 12-06 / 12-04 记录保留。

## 0. aminimawiki + groundworksimulatorwiki — 新建站（本轮，quick）

**结论：PASS（0 🔴；各 1 项 🟡 = Adsterra 广告位待人工飞书回填，不阻断上线）**

- **aminimawiki**（Am I Nima，appid 3224600，HO! Games/Outersloth，2026-11-27）：8 篇 ~10,599 词；`pnpm build` / `seo-check --live` / `check-dashboard-registry` 均 exit 0，`seo-check` ERROR 0（WARN 全为 title/desc 长度 + canonical，按 2026-10-29 决定不处理）；每篇 3 来源（≥1 官方）；GA4 自动建 `G-806FY60H2W`（propertyId 567904928）；线上 200、H1=1、sitemap 16 条含 8 slug。结局数 11/7/13 来源冲突按 disputed 标注，未二选一。
- **groundworksimulatorwiki**（Groundwork Simulator，appid 5306540，XYZ STUDIO，EA 2026-10-22）：8 篇 ~10.6k 词；lint/residue/`seo-check --live`/dashboard 均 exit 0，seo-check ERROR 0；每篇 4 来源（3 官方）；GA4 自动建 `G-815F21N072`（propertyId 567909267）；线上 200、H1=1、sitemap 16 条。机器功率/坐标/售价等未公布项均 `[Unconfirmed]`，未编造。
- 🟡 **广告位**：两站 `check-ad-slots` 均仅「zone 无广告 ID」，渲染层接线正确 → 人工飞书「站点台账(人工)」两列，20:00 `sync-ledger-manual` 注入；MUST NOT 手改 zones / 编造代码。
- **看板线上**：本地注册已推 + dashboard 已重新部署，`check-new-sites` 两站「看板线上=有」。
- **主动跳过**：booknook 闸门3撞名（实体手工书角 / LEGO 书角套件）；frontwars P=3（frontwars.wiki + frontwarsio.com + frontwars-game.com 三个专属厚站）。
- **扩充 SKIP**：shiftatmidnightwiki 75 篇饱和，无真实未覆盖高频缺口（GSC gap 报告「该写页=0」+ Steam Bugs 296 主题全部映射到现存页）。

---

# QA 报告 — 2026-12-06（21:00 轮，quick）

> 本轮：新建 sailwindwiki（8 篇）。上方 12-04 / 12-06 04:00 的扩充与体检记录保留在下方。

## 0. sailwindwiki — 新建站（本轮，quick）

**结论：PASS（附 🟡 警告，不阻断）**

- **事实来源**：每页 ≥1 个 Official 来源（Steam 商店 / 1.0 新闻 / 0.29–0.41 patch notes）+ 社区交叉核验（Fandom / PCGamingWiki / Steam 讨论 / Nexus / namu.wiki）。矩阵与来源清单：`keyword-results/sailwind-matrix.md`、`keyword-results/sailwind-sources.md`。
- **闸门 3 排除已落盘**：队列 #1 Paint the Town（词实为 Paint the Town Red，含 FH6 车查询）、#2 Magic Kingdom（词实为迪士尼乐园 rides/lightning lane）、#5 Worst Class Ever（70.3% 噪声、guide/wiki 后缀 0 条、无法填满 8 页）→ `logs/gate3-rejects.json`；#3 Sailwind P=1、#4 LYSSA P=1 结论回写 `logs/serp-verdicts.json`。
- **诚实标注**：船价/容量/航速/鱼种纬度/贸易路线利润均标 [Community]；官方未公布的地图尺寸、通关时长在 FAQ 写 "not published"，未编数字；SailwindCoop 的版本要求明确警告 1.0 后可能失效。
- **无编造 / 无残留**：其他游戏名与模板占位符 grep 均为 none；无 ca-pub；`deploy-wiki-site.sh` 的 lint 与 residue 检查通过。
- **格式**：8 篇正文 1,202–1,430 词（seo-check 口径最低 1,177 词）；title 54–58 字符、description 142–155 字符、H1=1、related 均为块状列表、每篇 ≥3 条站内链接（ships 页已补到 3 条）。
- **基建**：`pnpm build` exit 0（21 路由）；`seo-check` 本地与线上 ERROR 0；部署 HTTP 200；sitemap 16 条 URL；6 条抽样路由 200；dashboard 注册 ✓；GA4 `G-6PYYR6FXX0` 已自动创建并回填飞书人工表。

**🟡 警告（不阻断，记录备查）**

1. **广告位缺失**：`check-ad-slots --live` 报 global/SocialBar 与 guide/NativeBanner 均无 ID。这是人工活，唯一入口是飞书「站点台账(人工)」两列；本报告不编造广告代码，也未手改 zones 文件。
2. **GSC 属性待建/验证**：`public/google12f8715471cef7b7.html` 已就位；属性建立并验证后，下一轮 `gsc-submit-sitemaps.mjs` 会自动提交 sitemap。
3. canonical 与 title/description 长度 WARN 按 2026-10-29 决定继续不处理。
4. SailwindCoop / DiamondMiner99 fork 的版本要求写于 1.0 之前（0.40 / 0.38），页面已明确提示需核对 1.0 兼容性。

---

> 范围：12-04 / 12-06 04:00 轮扩充 1 站（shiftatmidnightwiki）。全量审计未到期。新建站队列见下方第 2 节（待 daily-scan 完成后补）。

## 1. shiftatmidnightwiki — 扩充 `driver-flamez-guide`

**结论：PASS（附 🟡 警告，不阻断）**

- **需求来源可追溯**：GSC 缺口报告（2026-11-05→12-02，39,277 曝光 / 645 点击）把 flamez 词簇列为「站内无页」：`shift at midnight flamez` 11、`flamez shift at midnight` 12、`shift at midnight flamez car` 14，平均排名 5.1–8.3。站内原无任何页含 "Flamez"。
- **事实来源**：FuxoLogy 逐车目录（FLAMEZ 归为 Human，黑色改装警用 Hummer + 火焰贴花 + 车尾自行车；九条假司机 tell）+ Tpose Gaming 独立编号司机表（印证其中七条 tell）；官方侧为 Steam 商店页 + Steam News 公告原文（"some are only pretending to be human"、"board up, set traps, and hide"）。
- **诚实标注**：车辆代码明确标注为社区目录标签、非游戏内 ID [Editorial]；TheGamer 页面本轮打不开（socket hang up），其搜索摘要把 FLAMEZ 与 QPB6（浅蓝 SUV / Madison Gray）混在一起，页面单列「未能确认」并**不**据此判定 FLAMEZ 身份；司机出现班次标 [Community]。
- **无编造**：未给 FLAMEZ 编造专属 tell（源目录把它归 Human）；"先成交后开枪（Blood Moon 除外）"与站点既有页一致；无虚构系统/数值。
- **格式**：title 52 字符、description 158 字符、首段 53 词、H1=1、正文 2,375 词；`related` 与 `sources` 均为块状数组。
- **模板残留**：其他游戏名 / 模板短语 grep 均为 none。
- **基建**：`pnpm build` exit 0（85 静态页）；`seo-check --live` ERROR 0 / WARN 87（均为已知延迟项）；`check-ad-slots --live` exit 0；线上两个解析 IP 均 200（73,018 bytes，1 个 H1）；sitemap 含新页；ads.txt 200。

**🟡 警告（不阻断，记录备查）**

1. 车辆代码（RGB6 / QPB6 / FLAMEZ …）来自社区目录，不是官方游戏内 ID；页面已按 [Editorial] 标口径。
2. PL98（十年前的婚礼请柬）与 LFF2（法国机票 vs 旅行禁令）两条 tell 只有 FuxoLogy 一个目录给出，Tpose 未印证 —— 页面已放在 [Community] 表格内，未升级为事实。
3. seo-check 的 canonical 与 title/description 长度 WARN 按 2026-10-29 决定继续不处理。

## 2. 新站体检（STEP -1，最近 3 天上线 5 站）

- arkheronwiki（D+1）：GA4 有、GSC 文件有、SEO ERROR 0、线上 200、sitemap 16 条 / 8 篇攻略。两个缺口：
  - **广告位缺** → 人工活，唯一入口是飞书「站点台账(人工)」两列；本报告只列清单，未编造广告代码。
  - **看板线上未生效** → 本轮已 `vercel --prod` 重新部署 dashboard，线上 `/api/traffic` 站数由 99 → 100，`G-VKMMK66YDV` 已出现，缺口关闭。
- horsesofhoofprintbaywiki / legendofdefenderswiki / pitofgoblinwiki / underkeepwiki：两位齐全、看板线上有、GSC 文件有、SEO ERROR 0，无缺口。
- GSC sitemap 提交：检查 97 个属性，提交 0、已是最新 96、跳过 1（arkheronwiki 属性尚未建立 —— 人工活，属性建好后下一轮自动补提交）。

## 3. arestheironvanguardwiki — 新建站（8 篇）

**结论：PASS（附 🟡 广告位缺口，不阻断）**

- **来源面**：Steam appdetails API（官方，SECONDDIVE 开发 / Com2uS Holdings 发行，Steam 2026-11-18）+ Com2uS 全球上线新闻稿（官方，2026-09-15、iOS/Android/PC、跨平台）+ Hive 官方 minisite/社区（官方，四职业、Suit Change、PC 配置、兑换路径）+ 社区 allthings.how / togame.io / jupigameblog / free-apps-android + 媒体 Slopranks 更新稿。`keyword-results/arestheironvanguard-sources.md` 逐条记 URL 与抓取日。
- **独立复核**：开发/发行、9-15 全球上线、11-18 Steam 上线、Ranger（Long Bow + Chain Sword、Lunar 冰属性）四项经主 Agent 另跑 WebSearch 对官方新闻稿核对一致。
- **诚实标注**：代码 `U6NEWHAVEN / LLQ4RMFF / K7Q9M2VX` 明确标为社区追踪、未获 Com2uS 公开确认，并保留两站奖励口径冲突；移动端安装大小、手柄支持标 `[Unconfirmed]`；tier list 标为社区共识 + 编辑判断，Ranger 不排名。
- **格式**：8 篇 1,441–2,588 词（合计 16,718）；title 45–58、description 147–158、首段 51–60、H1=1、`related`/`sources` 块状数组。
- **模板残留**：其他游戏名 / 模板短语 grep 干净；sitemap 16 条 URL（8 攻略 + 8 静态）。
- **基建**：`pnpm build` exit 0（21 静态页）；`seo-check --live` ERROR 0 / WARN 8（canonical 静态页与站名后缀 title 超长，均为已知延迟项）；线上两个解析 IP 均 200、1 个 H1；dashboard 注册 exit 0；GA4 `G-68RM60G2JD` / property 567165395 已建。

**🟡 警告（不阻断）**
1. **广告位缺**（global/SocialBar、guide/NativeBanner 均无 ID）：人工活，唯一入口是飞书「站点台账(人工)」两列，20:00 sync-ledger-manual 回填并部署；本轮未编造 ID。
2. 全球上线日（2026-09-15）与 Steam 上线日（2026-11-18）不同：站点 schema 用全球上线日，FAQ 同时解释两者，与扫描的 D+15（Steam 口径）不冲突。

---

# QA 报告 — 2026-12-06（04:00 轮，quick）

> 范围：本轮扩充 1 站（shiftatmidnightwiki）。全量审计未到期。

## 1. shiftatmidnightwiki — 扩充 `spin-wheel-guide`

**结论：PASS（附 🟡 警告，不阻断）**

- **需求来源可追溯**：Overheard 对 12 场 Twitch 直播的试玩分析（104 条问题）中，转盘相关 5 条：back-room roulette 难找且开局锁定、赌博机吃掉治疗用 token、货币/奖励不清、外观穿戴不清、不会全损。站内 73 篇 guide 中 `roulette`/`lottery`/`gacha` 0 命中，`spin wheel` 仅两处引文/转述，判定无自噬。
- **事实来源**：官方 1 条（Steam 公告 2026-02-23 原文 “The ‘Spin Wheel’: A game of chance has been installed in the break room.”）+ 社区 3 条（Overheard 直播分析、Thunderstore SpinWheelCustomizer、GameRant/SmartCDKeys/Niche Game Guides）+ 编辑整理 1 条。`keyword-results/` 未新增（扩充不写词表）。
- **诚实标注**：约 5 token/次、$10 奖励、帽子集齐返还 token 均标 `[Community]`；解锁 shift、精确赔率、联机共享 token 池标 `[Unconfirmed]`；未把社区数值写成官方。
- **格式**：title 54 字符、description 148 字符、首段 52 词、H1=1、正文 ≈1,823 词；`related` 块状数组（6 条，slug 全部存在）、`sources` 块状数组（5 条）。
- **模板残留**：其他游戏名 / placeholder / TBD / XXX grep 均为 none。
- **基建**：`pnpm build` exit 0（87 静态页，含 `/guides/spin-wheel-guide`）；`seo-check --site` exit 0（ERROR 0 / WARN 77，存量）；`check-ad-slots` exit 0；部署后线上 `GET /guides/spin-wheel-guide` HTTP 200、title 正确、H1=1、含 “Spin Wheel”/“break room”；`seo-check --live` exit 0（ERROR 0 / WARN 87）；`check-ad-slots --live` exit 0。

**🟡 警告（不阻断，记录备查）**

1. 转盘精确 token 成本、赔率、解锁班次无官方口径，页面按社区/未确认分级。
2. 本机 Steam 商店与 API 全天超时，官方原文取自已记录的 2026-11-28 逐字读取，非本轮重拉。
3. seo-check 的 canonical 与 title/description 长度 WARN 按 2026-10-29 决定继续不处理。
4. 部署脚本 `vercel inspect` 取不到生产别名，但生产 URL 200 且内容正确；未把未知写成已验证。

---

# QA 报告 — 2026-12-06（04:00 轮，新建站 quick）

## 1. dirttownwiki — 新建站（8 篇）

**结论：PASS（附 🟡 广告位/GSC 待人工，不阻断）**

- **选品链路**：`daily-scan 2026-12-06` C 池 #1 Dirt Town（appid 5275590，D+1，618 评测，独立词 100 / 攻略型 28，P_探测 0）。主 Agent SERP 复核：`dirttowngame.wiki` 为厚站（sitemap 134 URL / 54 攻略），无 Fandom/Game8/Fextralife/wiki.gg 专属 hub，`P = max(0,1) = 1 < 3` → 过闸 2；已 `serp-verdict --set dirttown --p 1` 回写 30 天。类型 `sim`，生命周期「长期候选」（绿灯：多人/合作、模拟经营沙盒）。
- **来源面**：每页 ≥2 源且 ≥1 官方（Steam 商店页 O1）；社区/媒体为 dirttowngame.wiki（键位/机器/价格/合约/demo 坐标）、GrindNStrat（grade sticks）、NineWiki（新手流程/联机分工/18 成就）、AUTOMATON（demo 反响/雪地图路线图）、gry-online、IndieDB。`keyword-results/dirttown-{matrix,sources}.md` 逐页记录。
- **诚实标注**：host/join 步骤、专用服务器、跨平台（Steam↔macOS）、mod/Workshop、demo 上线后是否仍可下载、主机版/DLC 一律 `[Unconfirmed]`；未编造补丁号、DLC、移动版。Steam 官方 news feed 本轮为空 → 不引用任何补丁说明。
- **格式**：8 篇 1,286–1,796 词（合计 ≈11,800），title 44–55、description 142–159、首段 50–59 词、H1=1、`related`/`sources` 块状数组；`lint-guides` 0 error / 0 warn。
- **模板残留**：其他游戏名 / placeholder / TODO grep 全 none；无 `ca-pub`；GA 组件读 `SITE_CONFIG`（G-9S6HQHK4V9）。
- **基建**：`pnpm build` exit 0（21 静态页，8 攻略预渲染）；`seo-check --site` exit 0（ERROR 0 / WARN 3）；部署 HTTP 200；线上 `/`、`/faq`、`/tier-list` 与 8 篇攻略共 11 路由 200 且 H1=1；sitemap 16 URL（8 攻略 + 8 静态）；`seo-check --live` exit 0（ERROR 0 / WARN 14）；dashboard 注册 exit 0；GA4 G-9S6HQHK4V9 / property 567525453；飞书人工表已补 GA4 两列。

**🟡 警告（不阻断）**

1. **广告位两 zone 空**：唯一入口是飞书「站点台账(人工)2026-12」两列，20:00 回填脚本注入后重跑 `check-ad-slots --live`；本轮未编造广告代码。
2. **GSC 属性**：新站属性需人工在建（验证文件 `public/google12f8715471cef7b7.html` 已在位）；建好后 `gsc-submit-sitemaps.mjs` 自动补提交。
3. 2 条 `P-INTERNAL`（controls 1 条、grade-sticks 2 条内链，建议 ≥3）与 canonical / 静态页 description 长度属已知延迟 WARN，按 2026-10-29 决定不处理。
4. 竞品 `dirttowngame.wiki` 很厚，按闸门 2 的 `P=1 < 3` 仍然建站；后续靠 D+30/D+60 的 GSC 留存验证，不用单站预期收入加码。

---

## QA Report — 2026-12-07 — LYSSA: Goddess of Rage Wiki（lyssawiki，新站）

**结论：PASS（附 🟡 广告位待人工，不阻断；无 🔴 阻断）**

- **范围**：`lyssawiki/content/guides/*.md` 共 8 篇（codes / beginner / tier-list / characters / battle / progression / tips / faq），新建站。
- **虚构检测**：6 名指挥官（Ethan/Rachie/Ceres/Melissa/Roxie/Gia）与其解锁联赛、三阵营（Peacekeepers/Freemen/Syndicate）、melee/ranged 行规则、四档稀有度、143 merc/41 Legendary、Captain's Path 三个免费 Epic、League 23 联盟均来自官方 wiki / Steam，逐条可追溯。**未编造任何兑换码**（官方 wiki 检索 codes/redeem/promo 均 0 命中，页面明写「暂无官方确认码」）。PS5/主机版、co-op、cross-save 三处标 `[Unconfirmed]`。Steam「real-time PvP」措辞与回合制标签的冲突已在 FAQ + battle guide 显式标注，未二选一当事实。
- **一致性**：指挥官解锁联赛、阵营倾向、稀有度命名在 beginner / characters / tier-list / battle / faq 之间一致。
- **格式**：8 篇 1,378–1,665 词（合计 ≈12,189），title 48–54、description 142–159、H1=1、首段 40–60 词、`related`/`sources` 块状数组（每页 ≥2 源含 ≥1 Official）。
- **模板残留**：其他游戏名 / placeholder / TODO grep 仅命中 `app/tier-list/page.tsx` 一条源码注释（不渲染，`check-site-residue` exit 0）；无中文标记泄漏；无 `ca-pub` / AdSense 注入（`googleAdsenseId: ''`，线上 `<head>` 无 pagead2）。
- **基建**：`pnpm install` + `pnpm build` exit 0（21 静态页，8 攻略 SSG）；`seo-check --site` exit 0（ERROR 0 / WARN 1 canonical）；部署 HTTP 200；线上 11 路由（`/`、`/faq`、`/tier-list`、`/guides` + 8 攻略）全部 200 且 H1=1；sitemap 16 URL；`seo-check --live` exit 0（ERROR 0 / WARN 10：title/desc 长度 + canonical，按 2026-10-29 不处理）；dashboard 注册 exit 0；GA4 `G-SK1BN9QF2X` / property `567736895`；飞书人工表已补 GA4 两列；GSC 验证文件线上 200。

**🟡 警告（不阻断）**

1. **Adsterra 两 zone 空**：`check-ad-slots lyssawiki --live` 仅报 `zone global/SocialBar 无广告 ID` / `zone guide/NativeBanner 无广告 ID`；渲染接线正确（layout global + PageAdBanner + GuideLayout inline 均无结构问题）。唯一入口是飞书「站点台账(人工)2026-12」两列，20:00 回填脚本注入后重跑即可；本轮未手改 `adsterra-zones.ts`。
2. **静态页 title/description 长度与 canonical**：属 2026-10-29 已决定不处理的 WARN；首页 description 169 字符来自 `new-site.mjs` 自动生成，`lib/seo-config.ts` 不手改。
3. **GSC 属性**：验证文件已在位，属性需按其流程建立后由 `gsc-submit-sitemaps.mjs` 自动提交。

---

## QA Report — 2026-12-14 — godzillameleewiki（扩充，EXPAND-GODZILLA-2026-12-14）

**结论：PASS（无 🔴 阻断；仅 🟡 已知延迟 WARN）**

- **范围**：`godzillameleewiki/content/guides/sightings-guide.md` 共 1 篇（新增，补 GSC 缺口词 `godzilla destroy all monsters melee remastered sightings`）。现有 8 篇均未覆盖 Sightings/Gallery Coins，新页不与其它页抢同意图（unlock-guide 只在「Stages and Gallery Share the Same Currency」一节顺带提过，FAQ 只一句带过）。
- **选题依据**：`keyword-results/godzillamelee-gsc-gaps.md` 里 `sightings` 曝光 22 / CTR 9.09% / 平均排名 5.0，站内三级都没专门页；玩家反馈（Steam 讨论区 "Need help finding a specific sighting"）确认这是真实高频困惑点，非臆造需求。
- **虚构检测（逐一可追溯，未编造）**：
  - Gallery Coins / G-Force Coins = Adventure/Classic 中藏在可破坏建筑里的蓝色盾形拾取物，每关 1–3 枚，打碎建筑出现；Gauntlet/Challenge 不掉币；研究树末端是 Toho 标志的 Gallery 收藏条目 —— 来自 godzillamelee.wiki（社区 wiki）。
  - "Gallery Coins unlock Gallery items, not monsters" + "Smash a few buildings before finishing a stage" —— tposegaming（2026-11-08）。
  - Mechagodzilla sighting 绑定 Challenge Mode 通关、OP 通关 6 次仍不出现、疑为 bug、游戏无追踪器、"改成 3 或 4 怪兽" 试试、检每栋建筑 —— 来自 Steam 官方讨论区原帖（第一手玩家）。
  - 官方 Atari 新闻稿**不描述** Gallery/Coin/Sighting 系统 —— 页面已显式写明「collection mechanics 来自社区文档，非官方」，未把社区描述冒充官方。
  - 来源分歧（部分画廊条目用 Research Points vs 蓝盾拾取）已作为「诚实的 caveat」写进正文，未二选一当唯一事实；无 `[Unconfirmed]` 之外的无依据精确数值。
- **格式**：正文 1,500 词（区间 800–1500 内，≥1200 达标）；title 56 字符、description 157 字符；渲染 H1 = 1（正文以 H2 起，GuideLayout 用 frontmatter.title 出唯一 H1）；首段约 50 词直答；`related` 块状数组（5 项均存在）；`sources` 4 条 = 1 Official（Atari 新闻稿）+ 3 Community（Steam 讨论区 / godzillamelee.wiki / tposegaming）；非文字元素 = 两张数据表，其中「模式 × 是否掉币」表 7 数据行（含表头 8 行），满足 ≥5 行。
- **模板残留**：其他游戏名 / placeholder / TODO / TBD / ca-pub 均 none。
- **基建**：Vercel CLI 本轮遇 `fetch failed`（本机到 api.vercel.com 创建部署后轮询失败，已知问题）→ 按 runbook 用 `--no-wait` 创建 + `vercel inspect` 轮询至 `● Ready`；生产 alias `godzillameleewiki.vercel.app` 已指向本次部署 `dpl_EjyYEcvGJPanh1rb5yBAGAAR6JbS`。
  - 线上 `GET /guides/sightings-guide` = **HTTP 200**，线上 H1 = 1，title 正确，正文小节命中，sitemap 含该 URL。
  - `seo-check --site godzillameleewiki --live` = **exit 0**（ERROR 0 / WARN 9，均为既有 canonical / 静态页 title·description 长度项，按 2026-10-29 不处理）。
  - `check-ad-slots godzillameleewiki --live` = **exit 0**（1 站通过 1，失败 0）。

**🟡 警告（不阻断，均为既有项）**

1. canonical 仅攻略页生成、静态页无 canonical（`S-CANONICAL-STATIC` / `L-CANONICAL`），2026-10-29 决定暂不处理。
2. 静态页与存量页 title/description 长度（`/guides`、`/tier-list`、`all-characters-guide`）属既有 WARN，本页 title 56 / desc 157 不触发。
3. 手工 `--no-wait` 部署已补写 `logs/deploy-log.jsonl` 一行 `status:"ok"`，与两次脚本失败留下的 `fail` 行并存（真实记录了本轮 CLI 故障与绕行）。

---

# QA Report — 2026-12-14 — EXPAND-SHIFT（shiftatmidnightwiki 扩充 `anomaly-lens-guide`）

**结论：PASS（无 🔴 阻断，附 🟡 警告）**

- **模式/范围**：quick；1 站 1 篇新增 guide（`shiftatmidnightwiki/content/guides/anomaly-lens-guide.md`）。
- **选题依据**：Shift At Midnight 的核心循环是筛查 doppelganger，玩家评测/讨论反复围绕「怎么识破」；站内 76 篇中 `Anomaly Lens` 仅以零散引用出现在 6 篇（`new-customers-guide`、`speedrun-guide` 等），无专属页面。`ls content/guides` 与新增 slug 比对确认 `anomaly-lens-guide` 未被占用；主题为「工具机制深挖」，与 `doppelganger-guide`（识别流程）、`all-doppelgangers-list`（名单）、`emotion-scanner-missing-guide`（EmotiScope 缺失 Bug）意图不同，不构成自噬。
- **来源面**：`sources` 7 条 = Official 2（Steam 商店页、Steam News API 公告流）+ Community 4（ShiftAtMidnightDB Anomaly Lens 条目、shiftatmidnight.wiki emotion detector / tips、TPose Gaming 名单）+ Editorial 1。满足「≥2 独立来源且 ≥1 官方」。
- **事实核验**：Lens 描述逐字来自 ShiftAtMidnightDB（“Look through the Anomaly Lens for abnormalities in a customer's appearance…”）；Lens-only 客户（Ren Takahashi、Wade Callahan、Aria Romero、Evan Walker、Vivien Marrow、Yasmin Carvalho、Kevin Larson、Diana Volkov）均来自 TPose/shiftatmidnight.wiki，与站内 `new-customers-guide` 的 Ren/Wade 条目不冲突；Amelia Kramer「不可见」、Diana Volkov「Norbert 伪装」两处反例保留并标注 [Community]。
- **诚实标注**：解锁班次、价格、解锁条件、射程/电量/冷却、是否对司机生效均无官方或社区定论 → 页面写 `[Unconfirmed]` 或「not documented」，未编造具体数值。官方公告「未提及 Lens」限定为「本轮检查的最新 feed」，未扩大成全量断言。
- **格式**：title 53 字符、description 157 字符、首段 53 词、H1=1、H2=9、正文 1,399 词；`related` 块状数组 5 条（slug 全部存在）、`sources` 块状数组 7 条；非文字元素 = 2 张表（工具对比 6 行、客户 Lens 表现 9 行）。
- **Residue**：`check-site-residue` exit 0；新文件 grep 他站游戏名 / TODO / FIXME / lorem / TBD / 中文标记均为 none。
- **基建**：`deploy-wiki-site.sh` 首次 `vercel deploy` 报 `fetch failed`，重试一次成功（build 与本地 SEO 均 exit 0）；线上 `GET /guides/anomaly-lens-guide` **HTTP 200**，`<title>` 与本页一致、H1=1、含「Which Customers the Lens Exposes」「Diana Volkov」与修订后的来源句，canonical 指向自身，sitemap 含该 URL；`seo-check --site --live` **exit 0（ERROR 0 / WARN 83）**；`check-ad-slots --live` **exit 0（1 站通过 1，失败 0）**；攻略页实际广告容器 1 个（RSC payload 中的转义副本不计）。

**🟡 警告（不阻断）**

1. Lens 的精确解锁夜、价格与获取方式无任何来源可证；页面只写「later nights」并明确 not documented，后续若有官方/实测数据应回填。
2. 「Lens 对司机无效」只能证明社区司机清单不使用 Lens，不能证明工具在车窗外失效；页面将该点标为 `[Unconfirmed]`，未写成确定事实。
3. `vercel inspect` 3 次取不到生产 alias，按内容级验证判定部署成功（title/正文/H1/sitemap 均命中），未把「未知」写成「已验证」。
4. 站内既有 WARN（存量页 title/description 长度、canonical 静态页缺口）未新增、未处理，按 2026-10-29 口径保留。
5. 本页未提交 git（按派单要求由主 Agent 统一提交）。

---

## QA Report — 2026-12-14 — hooplandwiki（新建，BUILD-HOOPLAND-2026-12-14）

**结论：PASS（无 🔴 阻断；🟡 = Adsterra 两 zone 待人工注入 + 既有长度/canonical WARN）**

- **范围/模式**：quick；新站 `hooplandwiki`（Hoop Land，Koality Game，2026-12-10 正式版 1.20，Steam appid 2453660），`--no-codes` 建站，无 codes 页/文案。
- **页型与词数**：8 篇内容页 + `/tier-list`、`/faq` 两路由页。8 篇正文词数（去表行 prose 口径）：beginner 1474、custom-league 1253、career 1308、franchise 1278、campus 1286、commissioner 1265、best-builds 1249、shooting-defense 1278；空白切分合计 11,858（均 ≥1,200，全站 ≥8,000）。页型覆盖 beginner / boss-or-mechanic（模式与实战）/ tier-list（建案）+ 路由 tier-list、faq。
- **格式**：8 篇 title 52–59、description 154–160、H1=1（正文首行 `#`，渲染器剥离，线上实测 H1=1）、首段 40–60 词；`related` 块状数组每篇 7 条（slug 均存在）；`sources` 块状数组每篇 3 条且 ≥1 Official。
- **非文字元素**：每篇均含 ≥1 张 ≥5 行数据表（表行总数 17–35），无竞品截图 / AI 假画面。
- **素材/事实**：来源见 `keyword-results/hoopland-sources.md`（官方站 3 篇 + Steam 商店页 + OperationsSports + Slopranks + 社区建案）。价格 $14.99（区域 10% 折 $13.49）、2026-12-10 正式版 v1.20、仅本地多人无在线联机、Steam Workshop、五模式、六属性 INS/3PT/DRB/PAS/DNK/BLK 均来自官方/媒体；球队/球员评分、属性阈值等未公布项一律写 `[Unconfirmed]` 或标 Community，未编造。
- **模板残留**：`check-site-residue` exit 0；他站游戏名 / ca-pub / 中文标记 = none；仅 `app/page.tsx` 一条源码 TODO 注释（不渲染）。
- **基建**：`pnpm install` + `pnpm build` exit 0（8 攻略 SSG）；`seo-check --site` exit 0（ERROR 0 / WARN 9）。部署：`deploy-wiki-site.sh` 首次 `vercel deploy` 报 `fetch failed`（本机到 api.vercel.com 已知问题）→ 按 runbook `vercel --prod --yes --no-wait` + `vercel inspect` 至 ● Ready，生产 alias `hooplandwiki.vercel.app` 指向 `dpl_2d2H8npH8W99aWiRRHzHBttUfdT7`；已补写 `logs/deploy-log.jsonl` 一行 `status:"ok"`。
  - 线上：8 篇攻略 + `/`、`/tier-list`、`/faq` 抽查全部 HTTP 200 且 H1=1；sitemap 16 URL 含全部 8 攻略与路由。
  - `seo-check --site hooplandwiki --live` = **exit 0**（ERROR 0 / WARN 20：静态页 title/description 长度、canonical，均为 2026-10-29 既定不处理项）。
  - `check-dashboard-registry --site hooplandwiki` = **exit 0**；GA4 `G-0PNPE10MX8` / property `569517118`；飞书人工表已补 GA4 两列。
  - `check-ad-slots hooplandwiki --live` = **FAIL**（`zone global/SocialBar 无广告 ID` / `zone guide/NativeBanner 无广告 ID`）：新站两 zone 空，唯一入口为飞书「站点台账(人工)2026-12」两列，20:00 回填脚本注入后重部署即可；渲染接线正确（layout global + PageAdBanner + GuideLayout inline），未手改 `adsterra-zones.ts`。→ **需人工/主 Agent 处理**。

**🟡 警告**

1. Adsterra 两 zone 未注入（人工飞书填写后自动回填并重部署；本轮未手改 zones 文件）。
2. 静态页 title/description 长度与 canonical（2026-10-29 既定不处理）；`/faq` 路由 title 因模板追加站名达 70 字符，属同类 WARN，未追改。
3. GSC 属性需按其流程建立后由 `gsc-submit-sitemaps.mjs` 自动提交；验证文件已在位、线上可访问。
4. 本批未 git commit（按派单由主 Agent 统一提交）。

---

# QA Report — 2026-12-21 — 5 个站点（扩充 ×2 / 改写 ×3）+ 1 新站（BUILD-glorytotheheroes）

> 模式：**quick**（各子 Agent 逐站执行，主 Agent 汇总）。全部 0 🔴 阻断。

| 站点 | 任务 | 页面 | QA | 关键检查 |
|---|---|---|---|---|
| shiftatmidnightwiki | 扩充 | rejoin-midgame-guide (1,315w, SVG+2表) | PASS | lint 0 / seo-check --live 0 / ad-slots --live 0 / build 0 / live 200 单H1 |
| godzillameleewiki | 扩充 | audio-sound-fix-guide (1,497w, SVG+表) | PASS | lint 0 / seo-check --live 0 / ad-slots --live 0 / build 0 / live 200 单H1 |
| shiftatmidnightwiki | 改写 | story-walkthrough (1,583w, SVG+4表) | PASS | lint 0 / seo-check --live 0 / ad-slots --live 0 / build 0 / live 200 单H1 |
| moonlightpeakswiki | 改写 | money-guide (1,600w, SVG+3表) | PASS | lint 0 / seo-check --live 0 / ad-slots --live 0 / build 0 / live 200 单H1 |
| themoundwiki | 改写 | enemy-bestiary (1,600w, SVG+5表) | PASS | lint 0 / seo-check --live 0 / ad-slots --live 0 / build 0 / live 200 单H1 |
| glorytotheheroeswiki | 新建站 | 8 篇 10,765w + /faq /tier-list + 7 SVG | PASS（带人工待办） | lint 0 / seo-check --live ERROR 0 / build 0 / live 16 路由 200 单H1 / dashboard-registry 0 / ad-slots --live exit 1（新站空 zone，预期） |

- **虚构检查**：各站子 Agent 逐篇对照官方 Steam 新闻/商店页 + 社区来源核对；未验证项均标 `[Unconfirmed]`，社区报告标 `[Community]`，未发现编造实体；无竞品截图/AI 假游戏画面。
- **需人工**：glorytotheheroeswiki Adsterra 两广告位填飞书「站点台账(人工)2026-12」；GSC 属性建/验证（验证文件已在位）；dashboard 线上生效需 commit+push。
- **数据异常（已记周报 §9）**：SpiritVale Wiki 的 GA4 property 返回 The Mound 的路径数据，待人工在 GA4 后台核 data stream 绑定。

---

# QA Report — 2026-12-22 — 2 个扩充 + 1 新站 + QA deep 全站审计

> 模式：**quick**（各子 Agent 逐站执行，主 Agent 复核汇总）+ **deep**（全站脚本化审计，上次 12-14，间隔 8 天逾期补跑，见 `logs/qa-deep-2026-12-22.md`）。全部 0 🔴 阻断。

| 站点 | 任务 | 页面 | QA | 关键检查 |
|---|---|---|---|---|
| shiftatmidnightwiki | 扩充 | stuck-in-dialogue-guide (1,477w, SVG+3表) | PASS | lint 0 ERROR / seo-check --live 0 / ad-slots --live 0 / build 0（98/98 页）/ live 200 单 H1 / sitemap 93 条含新页 |
| godzillameleewiki | 扩充 | december-21-update-patch-notes (1,386w, SVG+2表) | PASS | lint 0 ERROR / seo-check --live 0 / ad-slots --live 0 / build 0（30/30 页）/ live 200 单 H1 / sitemap 25 条含新页 |
| rejecteddraftwiki | 新建站 | 8 篇 11,182w + /faq /tier-list + 8 SVG | PASS（带人工待办） | lint 0 / seo-check --live ERROR 0 / build 0（21/21 页）/ live 16 路由 200 单 H1 / dashboard-registry 0 / ad-slots --live exit 1（新站空 zone，预期） |

- **虚构检查**：两篇扩充逐条对照 Steam News/公告/讨论原贴，未验证项标 `[Unconfirmed]` / 社区标 `[Community]`；新站 8 篇对照 `keyword-results/rejecteddraft-sources.md`（官方 O1–O6、社区 B1–B9）逐篇核对具名实体与数值，未发现编造；无竞品截图 / AI 假游戏画面。
- **QA deep**：residue 120 站干净；seo-check --all ERROR 3 全在存量 `gunfirerebornbuildswiki`（结构层，12-14 已报，待人工决策）；ad-slots 119/120 通过（失败 = `glorytotheheroeswiki` 缺广告位，人工）；dashboard 注册正常。
- **需人工**：
  - `rejecteddraftwiki`：飞书「站点台账(人工)2026-12」广告位两列（agent 未填，zones 空）；GSC 属性建/验证（验证文件在线 200）；dashboard 线上生效需 commit+push。
  - `glorytotheheroeswiki`：广告位两列（12-21 新站，已缺 1 天）；GSC 属性建/验证。
  - `gunfirerebornbuildswiki`（存量）：3 条结构层 SEO ERROR + 缺 GSC 属性，待决定改造成合规 wiki 站或从 wiki 矩阵迁出。
- **遗留**：godzilla 12-21 大更新使多篇既有页过时（controller-rebinding/military-tanks-freeze/achievements/audio-sound-fix/adventure-challenge/unlock-all-monsters/tier-list/combat-mechanics/all-characters），建议安排校准轮（明细见 `logs/expand-godzillameleewiki-2026-12-22.md` §7）。

---

# QA Report — 2026-12-23 04:00 — 2 个扩充

> 模式：**quick**（子 Agent 逐站执行，主 Agent 复核汇总）。全部 0 🔴 阻断。

| 站点 | 任务 | 页面 | QA | 关键检查 |
|---|---|---|---|---|
| shiftatmidnightwiki | 扩充 | hat-hunter-achievement-guide（新页，1,324w，SVG+4 表，16 sources） | PASS | residue 0 / lint 0 ERROR / seo-check --live 0 / ad-slots --live 0 / build 99/99 / live 200 单 H1 / sitemap 94 含新页 |
| godzillameleewiki | 扩充（校准） | controller-rebinding-guide（校准 1,499w，按 12-21 官方 patch notes）+ patch-notes 1 句同步 + SVG 更新 | PASS | residue 0 / lint 0 ERROR / seo-check --live 0 / ad-slots --live 0 / build 30/30 / live 200 单 H1 / sitemap 25 含新页 |

- **虚构检查**：shiftatmidnight 新页逐条对照官方 1.2 公告、Steam 成就 API/schema 统计、Steam 讨论帖与社区指南；未确认项（官方帽数、Spin 细节、Xbox 成就列表）标 `[Unconfirmed]` / `[Community]`。godzilla 校准页逐字核对 12-21 官方 patch notes 与 Steam 讨论原帖，未确认项标 `[Unconfirmed]`。无竞品截图 / AI 假游戏画面。
- **需人工**：
  - `glorytotheheroeswiki`（D+2）：飞书「站点台账(人工)2026-12」广告位两列（zones 空）；GSC 属性未建（gsc-submit 报「GSC 里没有这个属性」）。
  - `rejecteddraftwiki`（D+1）：广告位两列；GSC 属性未建；自动化台账缺行（--apply 时会补）。
  - 存量 `gunfirerebornbuildswiki`：3 条结构层 SEO ERROR（空站：无攻略文件/sitemap 未读攻略/无 H1）+ 无 GSC 属性，待人工决策（改造成合规站或迁出矩阵）。
  - 存量 `steclassbuildswiki`：无 GSC 属性。
- **遗留**：godzilla 12-21 大更新后仍待校准页：military-tanks-freeze / achievements / audio-sound-fix / adventure-challenge / unlock-all-monsters / tier-list / combat-mechanics / all-characters（详见 `logs/expand-godzillameleewiki-2026-12-23.md` §7）。shiftatmidnight 可选后续校准：achievements-guide（仍写「exactly ten achievements」）、character-customization-guide（帽子数/解锁方式仍为未知）。

---

# QA Report — 2026-12-25 21:00 — EXPAND godzillameleewiki molten-pit-stage-guide

> 模式：**quick**（子 Agent 执行，只报告未改站点/内容，未 commit）。**0 🔴 阻断 / 1 🟡 警告。**

| 站点 | 任务 | 页面 | QA | 检查 |
|---|---|---|---|---|
| godzillameleewiki | 扩充（新页 1 篇） | `molten-pit-stage-guide`（title 60 / desc 155 / 首段 49 词 / 正文 ~902–1,241 词 / 原创 SVG + 4 表 / 6 sources = Official 3 + Community 2 + Editorial 1） | ⚠️ PASS with warnings | residue 0 / lint 0 ERROR / seo-check --live exit 0（ERROR 0 / WARN 9 均存量）/ ad-slots exit 0 / live 200 单 H1 / sitemap 28 条含新页 / SVG 线上 200 |

- **虚构检查**：引文逐条对 Steam 讨论原帖 `563675782653991985` 逐字命中（OP + 3 回复：`It's legit, game calls it "Molten Pit"` / `destructable wall` / `Basketball…fly or drill…grab them back`）；12-21 官方 patch notes 与 12-22 hotfix 经 Steam News API 复核**确未提** Molten Pit / stage option（`lava/pit/stage/Monster Island/option/toggle/disable` 计数 0）；store 页 `12 Kaiju`、`8 locations…`、Pipeworks/Atari、Nov 3 2026 一致 → 未发现 🔴 明确虚构，未编造开发者回复/机制/名称。未确认项（能否关闭、在线列表过滤、墙投是否必出）标 `[Unconfirmed]`，玩家报告标 `[Community]`。无竞品截图 / AI 假游戏画面（SVG 为原创矢量）。
- **🟡 警告（需 Coordinator/Builder 改）**：`molten-pit-stage-guide.md:28-29,60,76-80,85,103-106,108,140` 与 SVG 第 72/111 行日期失实 —— 线上原帖是 **10 Dec @ 6:40pm** 发帖、**共 3 条评论**（#2 23 Dec @ 9:57am、#3 **23 Dec @ 7:39pm**），页面误写「December 11」与「A December 24 reply / Dec 24 reply ×4 / Dec 23–24 / Dec 11–24」，且与既有 `custom-battle-settings-guide.md:149` 的正确「December 10」矛盾。引文文本真实，只改日期。
- **需人工**：无（新增）。
- 详报：`logs/qa-expand-godzillameleewiki-2026-12-25.md`。
- **主 Agent 处置（21:14）**：已修日期（`molten-pit-stage-guide.md` frontmatter/正文 10 处 + SVG 2 处：Dec 11→Dec 10、Dec 24 reply→Dec 23、Dec 23–24→Dec 23；引文文本未动），重新 build + 部署（deploy-log `2026-12-25T21:1x ok`），线上复验 200、`Dec 10 thread` ×2、无残留 `Dec 11 thread / Dec 24 reply`，SVG 线上含 `Dec 23 thread reply` / `Dec 10–23`。qa 警告关闭。

---

# QA Report — 2026-12-25 21:00 — EXPAND shiftatmidnightwiki gpu-crash-pc-restart-guide

> 模式：**quick**（子 Agent 执行，只报告未改站点/内容，未 commit）。**0 🔴 阻断 / 0 🟡 警告。**

| 站点 | 任务 | 页面 | QA | 检查 |
|---|---|---|---|---|
| shiftatmidnightwiki | 扩充（新页 1 篇） | `gpu-crash-pc-restart-guide`（title 55 / desc 149 / 首段 49 词 / 正文 ~1,491–1,508 词 / 原创 SVG + 1 表 / 9 sources = Official 4 + Community 4 + Editorial 1） | ✅ PASS | residue 0 / lint 0 ERROR（1 WARN 为存量 forest-creatures 超字数）/ seo-check --live exit 0（ERROR 0 / WARN 81 均存量，新页 0 条）/ ad-slots exit 0 / live 200 单 H1 / sitemap 97 条含新页 / SVG 线上 200 `image/svg+xml` 10,567 bytes |

- **虚构检查**：引文脚本逐字核对 22 条带引号片段对 12-25 抓取的 5 个来源页面 + News API JSON **命中 0 失配**；日期/作者/回复数逐条对上 —— GPU 帖 OP `19 December, 2026 @ 6:23:17 pm PST`（6 回复：GoldenSmack 12-21、Kain 12-21、SirensV 12-22、ShatteredPumpkin 12-22、Bloody Bubba 12-22、DjCesarWTF 12-24）、`craash pc`（9-12 时间戳，OP Magicapple + 1 回复 Mannyrue）、置顶 Guide（7-16，hermionekw）、Microsoft Q&A（9-14，`nvlddmkm.sys` / 0x113 / DDU 未解决 / MSI Stealth 14 Studio A13VF / RTX 4060）、8-04 黑屏帖（OP 8-04 10:38 pm PST，8 回复：Booty Warrior 8-15、starry dark 8-16 2400Mhz、Icy 8-29 CPU 过热、UnL1k3 9-07 80%、War Inc. 8-20/9-21）；**Steam News API 39 条全量扫描证实**：`gpu` 0 命中，`crash` 仅 5 条通用句（1.2 / 9-01 / 8-20 / 7-29 / 7-23），`restart`/`driver` 仅 2-23 demo 公告无关语境 → 「无公告点名 GPU 崩溃 / 蓝屏 / 驱动故障 / 整机重启」为真；1.2 gid `1851729137134092` / 2026-12-15 / 两句引文 / discord 链接逐字命中；store appdetails（Bun Muen / Kwalee / 22 Jul 2026 / GTX 1050 Ti+DX11 / GTX 1660 Ti+DX12）一致。未编造开发者回复或修复承诺；未确认项标 `[Unconfirmed]` / `[Community]` / `[Editorial]`。无竞品截图 / AI 假游戏画面（SVG 原创矢量）。
- **需人工**：无（新增）。
- 详报：`logs/qa-expand-shiftatmidnightwiki-2026-12-25.md`。

---

# QA Report — 2026-12-25 21:00 — BUILD quadrillioncarrotswiki (new site)

> 模式：**quick**（子 Agent 执行，只报告未改站点/内容，未 commit）。**0 🔴 阻断 / 3 🟡 警告（2 内容小警告 + 1 模板文案残留）。**

| 站点 | 任务 | 页面 | QA | 检查 |
|---|---|---|---|---|
| quadrillioncarrotswiki | 新建（8 篇 guide + /faq + /tier-list） | 8 篇：safe-code（1,600w）/ beginner（1,599w）/ great-gate-and-portal（1,600w）/ robots-and-propeller（1,430w）/ tools-and-upgrades（1,296w）/ collectibles-and-targets（1,220w）/ release-date-platforms-faq（1,283w）/ achievements（1,219w）；合计 11,247w；title 54–60 / desc 152–160 / 首段 49–57 词 / H1=1 / related 5–6 块状 / 每篇原创 SVG + ≥3 表（最大表 7–14 行）/ sources 3–4 Official（总 5–6） | ⚠️ PASS with warnings | residue 0 / lint 0 ERROR 0 WARN（--changed + 全站）/ keyword-coverage exit 0（P0 8/8 = 100%，P1 2/4 = 50%）/ seo-check --live exit 0（ERROR 0 / WARN 13 均 10-29 暂不处理项）/ check-dashboard-registry exit 0 / ad-slots exit 1（空 zone 预期）/ 线上 12 路由 + 8 SVG + sitemap/robots/GSC 文件 200，guide H1=1，sitemap 16 loc 含全部 8 guide / GA4 G-2YGSJ2MRXB（真 id） |

- **虚构检查**：现抓 appdetails / News API（14 条）/ 成就页 JSON（32 条，hidden 0）/ 成就全局 API / 商店页 HTML（Very Positive 89% of 1,468）/ quadcarrots.wiki 10 页对照 8 篇 + 2 路由。32 条成就名/描述 32/32 一致、% 与 API 差 ≤0.1；safe code 机制（4 符号每存档随机、10 glyph、4 区蓝卖管、Field 编号 = 拨槽、Air Strike）逐条命中社区页；圣甲虫/Mandrake 22/7HP/7+15+7=29 stones/22 Souls、机器人 14/28/10 Propeller、升级 14 组 51 项 240,572 / 8 工具 21,110 / Carrot Price 四档、Hidden Pass 7,777 +15%、Forgotten Island 30,000、Elden Mandrake、PS5/$5.99/13 语言/单人等均对上；未确认项标 [Unconfirmed] / [Community]（引擎、PS5 价、demo 日期、Leaping Heights 映射、时长）。未发现 🔴 虚构或竞品逐段抄写；无竞品截图 / AI 假画面。
- **🟡 警告（需 Builder 改，非阻断）**：
  1. 模板文案残留：`quadrillioncarrotswiki/app/page.tsx:55-56`「Stuck on a boss or a system? / fight」、`app/about/page.tsx:28`「Bosses and challenges: fight structure」、`app/guides/page.tsx:10`「boss strategies」、`lib/metadata.ts:34`「Quadrillion Carrots boss guide」—— 本站无常规 boss 战。
  2. `quadrillioncarrotswiki/content/guides/beginner-guide.md:97-98`：Inventory tier 1/2「5 → 15 / → 50 carrots」容量数未见源（价格 3/10 有源），建议标 [Community] 或删数字。
  3. `quadrillioncarrotswiki/content/guides/tools-and-upgrades-guide.md`：Carrot Price 表含 0.45/30,000 终档，同页正文称 Day One Patch 已移除最后 Carrot Price 升级（社区表同样并列），建议加一句提示。
  4. `quadrillioncarrotswiki/app/page.tsx:12` 注释里残留 `// TODO(per site)`（非正文占位符，lint 不打，不阻断）。
- **需人工**：飞书「站点台账(人工)2026-12」填 `quadrillioncarrotswiki` 两个广告位（zones 空，ad-slots exit 1 预期）；GSC 属性未建/未验证（验证文件 `google12f8715471cef7b7.html` 在线 200）；`public/icon.png` 仍模板图标；STATS 未跑 update-stats；dashboard 线上生效待确认；P1 候选 2 个未建（patch-notes-history / hidden-pass-and-secrets）。
- 详报：`logs/qa-build-quadrillioncarrotswiki-2026-12-25.md`。
- **主 Agent 处置（21:45）**：警告 2 已修（`beginner-guide.md:97-98` 容量数改标 [Community] 且 tier 2 不再写无源 50 → 写「full track 5→1,000」）；警告 3 已修（`tools-and-upgrades-guide.md` Carrot Price 段加「社区数据采于 Day One Patch 前 [Community]」）；两者已 rebuild + 重部署（deploy-log 21:44:13 + 21:49:43 两行 ok），线上复验命中。警告 1（模板文案 boss 措辞）与警告 4（注释 TODO）为非阻断遗留，记入下轮清理。

---

# QA Report — 2026-12-30 21:00 — EXPAND ×3（godzillameleewiki / shiftatmidnightwiki / sephiriawiki）+ QA deep 全站审计

> 模式：**quick**（3 站各 1 篇扩充，子 Agent 逐站执行，主 Agent 复核汇总）+ **deep**（全站脚本化审计，上次 12-22，间隔 8 天逾期补跑，见 `logs/qa-deep-2026-12-30.md`）。

## EXPAND godzillameleewiki — rumor-progress-reset-guide
- 主题：Rumor / Research Project 进度重置（Steam Bug Reporting 讨论 + 12-23 回复指 12-21 更新重置 Showa Mechagodzilla 进度；官方补丁注未提重置修复）。
- 规模：1,563 词 / title 59 / description 152 / H1 1 / 3 张数据表（22 行）+ 原创 SVG；10 源（4 官方 / 5 社区 / 1 编辑）。
- QA quick：**PASS**（0 🔴）；residue exit 0；lint changed exit 0；seo-check --live exit 0（0 ERROR / 9 既有 WARN）；ad-slots --live exit 0；线上 200、H1=1、2 广告容器。commit `ddbe3455`。详报 `logs/expand-godzillameleewiki-2026-12-30.md`。

## EXPAND shiftatmidnightwiki — graphics-settings-too-few-options-guide
- 主题：画质设置选项过少（只有分辨率 / gamma / V-Sync / FPS），「调低画质」无从下手；证据：Steam 讨论贴 12-17/12-21/12-22 卡顿贴 + 官方 Update 1.2。
- 规模：1,379 词 / title 60 / description 153 / H1 1 / 6 行数据表 + 原创 SVG；10 源（4 官方 / 5 社区 / 1 编辑）。
- QA quick：**PASS**（0 🔴）；residue exit 0；lint changed exit 0；seo-check --live exit 0（0 ERROR / 80 既有 WARN）；ad-slots --live exit 0；线上 200、H1=1、2 广告容器。commit `9747fc09`。详报 `logs/expand-shiftatmidnightwiki-2026-12-30.md`。

## EXPAND sephiriawiki — defense-evasion-toughness-guide
- 主题：Defense vs Evasion vs Toughness 三防御属性怎么选（Steam General 7 帖 + 2 粉丝站 + 5 官方公告；现有 53 篇 0 覆盖 toughness）。
- 规模：1,580 词 / title 54 / description 146 / H1 1 / 2 张数据表（10 行）+ 原创 SVG；12 源（5 官方 / 6 社区 / 1 编辑）。
- QA quick：**PASS**（0 🔴）；residue exit 0；lint changed exit 0；seo-check --live exit 0（0 ERROR）；ad-slots --live exit 0；线上 200、H1=1、2 广告容器。commit `9c5388f9`。详报 `logs/expand-sephiriawiki-2026-12-30.md`。

## QA deep（全站脚本审计）
- residue 130 站全干净；seo-check --all ERROR 3 全在存量 `gunfirerebornbuildswiki`（结构层，待人工决策）；ad-slots 128/130 通过，失败 2 = `abyssallapidarywiki` / `drunkengoddessrefluxwiki`（12-30 D+0 新站，人工填飞书台账广告位两列）；dashboard 注册正常。
- 结论：本轮 0 🔴 新阻断。下次 QA deep 到期 2027-01-06。

---

# QA Report — 2027-01-02 04:00 轮（5 站各 1 篇扩充，quick）

> 模式：**quick**（5 站各 1 篇，子 Agent 逐站执行 + 主 Agent 复核汇总）。QA deep 上次 2026-12-30（下次到期 2027-01-06，未逾期）。逐站详报见 `logs/qa-<site>-quick.md`。

## EXPAND godzillameleewiki — godzilla-melee-grab-spam-escape-guide
- 主题：grab spam 怎么应对（玩家报告的连按挣脱 grab hold + 躲避 + 12-21 在线投技改动）。
- 规模：1,495 词 / title 50 / description 159 / H1 1 / SVG + 2 张数据表；11 源（3 官方 / 7 社区 / 1 编辑）。
- QA quick：**PASS**（0 🔴）；residue exit 0；lint 0 ERROR；seo-check --live exit 0（0 ERROR / 9 既有 WARN）；ad-slots --live exit 0；线上 200、H1=1、2 广告容器。详报 `logs/expand-godzillameleewiki-2027-01-02.md`。

## EXPAND shiftatmidnightwiki — post-story-mode-vs-relaxed-endless-guide
- 主题：POST-STORY MODE vs RELAXED ENDLESS 是否同一回事 / 该留哪个存档（Update 1.2 拆分 + 12-28 讨论帖）。
- 规模：1,477 词 / title 53 / description 159 / H1 1 / SVG + 3 张数据表；10 源（5 官方 / 4 社区 / 1 编辑）。
- QA quick：**PASS**（0 🔴）；residue exit 0；lint 0 ERROR；seo-check --live exit 0（0 ERROR / 80 既有 WARN）；ad-slots --live exit 0；线上 200、H1=1、2 广告容器。主 Agent 复核：与 pulse-scanner 页意图不同，保留。详报 `logs/expand-shiftatmidnightwiki-2027-01-02.md`。

## EXPAND sephiriawiki — controller-menu-opening-cannot-open-during-combat-guide
- 主题：手柄 block+攻击时弹出 'Cannot open during combat'（左摇杆按下 L3 绑菜单键）。
- 规模：1,339 词 / title 55 / description 144 / H1 1 / SVG + 4 行数据表；8 源（4 官方 / 3 社区 / 1 编辑）。
- QA quick：**PASS**（0 🔴）；residue exit 0；lint 0 ERROR；seo-check --live exit 0（0 ERROR / 101 既有 WARN）；ad-slots --live exit 0；线上 200、H1=1、1 广告容器。详报 `logs/expand-sephiriawiki-2027-01-02.md`。

## EXPAND cpm2wiki — cpm2-money-cars-disappeared-save-fix-guide
- 主题：更新后钱重置成 25,000 / 车库的车没了 / 车牌消失 —— 存档丢了怎么办、怎么防。
- 规模：1,352 词 / title 58 / description 154 / H1 1 / SVG + 6 行数据表；20 源（6 官方 / 13 社区 / 1 编辑）。
- QA quick：**PASS**（0 🔴）；residue exit 0；lint 全部通过；seo-check --live exit 0（0 ERROR / 9 既有 WARN）；ad-slots --live exit 0；线上 200、H1=1、1 广告容器。详报 `logs/expand-cpm2wiki-2027-01-02.md`。

## EXPAND dragonswordwiki — stat-priority-guide
- 主题：1.1.0 之后该堆什么属性（crit 公式重做、Defense Ignore 改动、怪物 HP 下调）。
- 规模：1,497 词 / title 59 / description 151 / H1 1 / SVG + 6 行数据表；15 源（5 官方 / 9 社区 / 1 编辑）。
- QA quick：**PASS**（0 🔴）；residue exit 0；lint 0 ERROR；seo-check --live exit 0（0 ERROR / 64 既有 WARN）；ad-slots --live exit 0；线上 200、H1=1、1 广告容器。详报 `logs/expand-dragonswordwiki-2027-01-02.md`。

## 本轮结论
- 本轮 0 🔴 新阻断。5 站 5 篇全部 PASS。
- 下次 QA deep 到期 2027-01-06。
