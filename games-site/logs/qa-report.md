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
