# QA 报告 — 2026-12-04（04:00 轮，quick）

> 范围：本轮扩充 1 站（shiftatmidnightwiki）。全量审计未到期。新建站队列见下方第 2 节（待 daily-scan 完成后补）。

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
