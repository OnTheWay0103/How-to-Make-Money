# WINX CLUB - MOONLIGHT QUEST — 素材源（每页 ≥2 源、≥1 官方）

> 抓取日期统一：**2026-12-18**（除另注）。层级：**A 官方** / **B 社区** / **C 媒体**。
> 对应矩阵：`keyword-results/winxclubmoonlightquest-matrix.md`（8 篇 P0 + `/tier-list` + `/faq`）。
> 所有事实逐条附 URL + 抓取日期；拿不到或官方未公布的写 **[Unconfirmed]**（见文末「事实缺口清单」）。
> 抓取备注：`store.steampowered.com` 的 appdetails / 商店页 HTML 在 2026-12-18 全 IP 超时不可达；官方数据改用 `api.steampowered.com` 的 **ISteamNews**（公告）与 **IStoreBrowseService/GetItems**（商店元数据）两个 Steam 官方接口，全部 HTTP 200。

---

## 通用官方源（多页共用，A 级）

### O1：A 官方 — Steam IStoreBrowseService API（商店元数据，appid 5189950）
- URL：`https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json={"ids":[{"appid":5189950}],"context":{"language":"english","country_code":"US"},"data_request":{...}}`
- 抓取日期：2026-12-18（HTTP 200）
- 关键字段：
  - `name`: **Winx Club - Moonlight Quest**；`appid`: **5189950**；`type`: 0 (game)；`visible`: true。
  - `basic_info.short_description`: "Fly into a brand-new Winx Club adventure! Play as Bloom, transform, take flight, and freely explore an open world inspired by the series. Unravel the mystery of the Festival of the 100 Moons."
  - `basic_info.developers` / `publishers`: **Balio Studio**（自研自发）。
  - `best_purchase_option`: `final_price_in_cents` **3999** → `$39.99`（`packageid` 1796051, `package_group` default）。
  - `release.steam_release_date`: **1795992930** = 2026-11-29 22:55:30 UTC（欧洲/亚洲时区即 11-30；官方公告写 11-30 全球发售）。
  - `reviews.summary_filtered`: `review_count` **531**，`percent_positive` **55**，`review_score_label` **Mixed**。
  - `categories.supported_player_categoryids`: [2, 1, 49, 37, 24]（含 Single-player、Multi-player、Local Multi-Player、Shared/Split Screen 等）；`feature_categoryids`: [22, 74, 78, 79, 80, 23, 43, 44, 62]（含 Steam Achievements 22、Steam Cloud 23、Remote Play Together 44、Family Sharing 62 等）；`controller_categoryids`: [28, 55, 56, 57, 58, 60]（Full controller support 28 + 多种手柄）。
  - `supported_languages`: **26 种**（含 English、French、Italian、Russian、Brazilian Portuguese 等；full_audio 为 5 种：English、French、Italian、Russian、Brazilian Portuguese）。
  - `screenshots.all_ages_screenshots`: **9 张**；`trailers`/`movies`: 无返回。
  - 未返回字段：genres、pc_requirements、achievements 列表、dlc 列表、Steam Deck 报告、开发者官网 → 相关结论写 [Unconfirmed] 或引用公告。

### O2：A 官方 — Steam 商店页（URL 引用；2026-12-18 本机网络不可达）
- URL：https://store.steampowered.com/app/5189950/Winx_Club_Moonlight_Quest/
- 抓取状态：2026-12-18 curl 全 IP 超时（HTTP 000），**未直接抓到 HTML**；商店元数据由 O1 官方接口复核，PC 配置/实体版/折扣等由媒体转述（C1–C3）并明确标注。
- 已知官方 url 路径：`store_url_path` = `app/5189950/Winx_Club_Moonlight_Quest`（O1 返回）。

### O3：A 官方 — Steam News API / 官方公告（9 条，2026-10-15 → 2026-12-14）
- URL：https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=5189950&count=50&maxlength=0&feeds=steam_community_announcements
- 抓取日期：2026-12-18（HTTP 200；`appnews.newsitems` 长度 9，全部作者 Balio Studio）
- 公告清单（UTC 日期 / 标题 / gid）：
  1. 2026-10-15 「New screenshots: a sneak peek at the Magic Dimension!」（gid 1846651706678556）：Winx Club - Moonlight Quest 将提供**英语、法语、意大利语、俄语、巴西葡萄牙语全语音**。
  2. 2026-11-21 「150,000 Wishlists! Thank You for Your Support!」（gid 1849827110435406）：Steam 愿望单 **150,000**；11-30 发售。
  3. 2026-11-28 「The Official Trailer Is Here!」（gid 1850460852993045）：Festival of 100 Moons 期间 Trix 偷走 Lunar Grimoire、书页散落 Magix；扮演 **Bloom**，变身、在 **8 个标志性区域**（如 Alfea、Magix City、Red Fountain）自由飞行，重建 **Lunar Seal**；**70+ 任务（missions and quests）**、**4 种游戏模式**、**最多 4 人本地游玩**、**24 名角色**（含 Stella、Flora、Musa、Tecna、Aisha）；11-30 发售。
  4. 2026-11-30 「A huge THANK YOU to the entire Winx community!」（gid 1850460852999550）：感谢 BALIO STUDIO 与 RAINBOW；承认玩家反馈的 **对话、动画、技术问题** 并致歉，修复更新即将推出；**Cardix DLC 的可用性问题** 正在解决；「Moonlight Quest is only the first chapter」——后续**新章节将分别献给不同的 Winx，各有故事、能力与新玩法机制**，陆续加入新内容/新世界。
  5. 2026-12-01 「Patch 1.0.3」（gid 1850460853004221）：性能（纹理内存、加载、PC 帧率上限）；telekinesis 操作、镜头/鼠标灵敏度、Hold/Toggle 冲刺、键鼠调整、画板鼠标支持；**技能树重置并重新分配已花宝石**；地图导航加方位、滚轮缩放、**日志（journal）** 回看已收集笔记；敌人血条；任务指引；Boss 对话音量；读档位置修正等。
  6. 2026-12-03 「Patch 1.0.4 Coming Soon」（gid 1851095567573082）：预告新的移动方式与秘密。
  7. 2026-12-04 「Update 1.0.4: The Wind Rider Cup is here!」（gid 1851095567578894）：**Wind Rider Cup**（PC 上线飞行摩托；与 Sky 考执照后参加三杯赛、银/金奖杯；drift mini-turbo、漏门罚时、键鼠控制、解锁 biker 服装）；**Aisha's balloon challenges**（9 项，靠近饮品处）；**Moon archery（Alfea）重做**（无限箭、4 阶段 57 靶、无重叠、新奖牌线）；**Bloom Cardix Transformation Skin DLC** 上架 Steam；世界更活跃（路人反应、夜间 Magix City、monorail 车厢视角、新音景）；Boss 战：**Reveals the Invisible** 在 Boss 战生效；**Stormy** 镜头瞄准辅助/白色描边/更远射程/telekinesis 与开放世界一致；**Darcy** 自动锁定不再选镜子；**Darcy 与 Trix** 重做攻击模式（vortex、clone、lunar wave、ice blocks、shadow turret）并**新增最终阶段**；**Trix** 战显示「free the Winx」目标、大监狱水晶可锁定；**Meteor 不再一击秒杀怪物**、Boss 血量调整、简单难度调整；Boss 战地面冲刺耗耐力；Boss HUD 法术冷却显示与真实施放一致；**Combat Shield 持续 7 秒（原 4 秒）**、受伤有涟漪、反伤真正生效；**Mana bubbles** 掉率调整；Decay soldiers 变体显示名称；键盘飞行 Space 升 / Ctrl+方向降；**telekinesis 键盘 Q/E（AZERTY 为 A/E）旋转**，左键或 G 放下、E 不再放下；网格谜题鼠标灵敏度降低；亮度设置、关闭 bloom；HUD 75%–115%；分辨率列表修正；右下法术布局；地图自定义标记、Documents 筛选、POI 图标、光标吸附、奖励 Grimoire page 的任务徽章、楼层箭头；技能树列标题翻译；Pixies 彩色头像；修复：**Festival Under Watch**（Specialists 小游戏目标卡 3/5）、Stormy 加载黑屏冻结、Intro festival 跳出 dome、红泉飞船旁怪物营地无法清零、Alfea 东北牧场附近宝箱打不开；**Fireball exercise** 左右假人能点燃；**Labyrinth** 拉杆替代压力板与石头、火把更易点燃；**Lunar globes puzzle** 自动校验；**Torn map puzzle** 按真实路径重画；Magic challenges 任务 GPS 指向下一挑战；90+ 收集品移到可达处；小游戏：**Lunar checkers 对手更弱**、Magic challenges 教程横幅、**Chamboule-tout** 罐头算倒下；Alfea/Magix City/Lake 等多处碰撞与穿模修复；角色/动画/画质/音频多语言文本修复（英文 "Lightrock Lake" 改 "Lake Roccaluce"）；性能优化。
  8. 2026-12-13 「Update 1.0.5 arrives tomorrow」（gid 1851729137126260）：预告 Magix Arcade、三套 Bloom 服装、Dragon Flame 终结技、对话新镜头、重制语音与混音、PC 电影感外观与更密草地、Immersive camera 默认开启、PC 全键位重绑。
  9. 2026-12-14 「Update 1.0.5: Magix Arcade is open!」（gid 1851729137129943）：**Magix Arcade**（Magix City 两层街机厅，免费游戏：4 台弹球、9-ball 台球、fairy chess、与 Specialist 的棋局、抓娃娃机、复古街机柜与高分榜）；**三套新 Bloom 服装**（Dance Class、Formal Dance、Raincoat）与重做服装店；**Bloom 在 Boss 战保留已装备服装**；**Dragon Flame**（击败 Trix 后解锁的新终结技）；Alfea 与 Magix 户外长椅可坐；飞行摩托银/金杯多加一圈、每杯最佳时间、对手更强；PC 可重绑开放世界所有按键（含 AZERTY/QWERTY）与菜单鼠标操作；性能与加载提升；对话新镜头/重制语音/混音；PC 电影感角色外观、草更密（含花与萤火虫）、**Immersive camera** 开关；修复：任务阻塞（**Abandoned crypt**、"Follow the Trail"、Wizgiz's exam、Alfea 最终任务）、Bloom 卡在湖底或节日穹顶外、宝箱重复领奖、全屏黑边、不可达笔记与收集品；大量碰撞/动画修复。

### O4：A 官方 — Steam News 单条永久链接格式（引用用）
- 格式：`https://store.steampowered.com/news/app/5189950/view/<gid>`（上列 gid 直接拼接）。
- 抓取日期：2026-12-18（公告正文经 O3 API 取得；网页版链接未逐一抓取）。

### O5：A 官方 — 开发商/发行商公开口径（经 O3 公告转引）
- Balio Studio 为开发商兼发行商；IP 属 Rainbow（11-30 公告致谢 RAINBOW）；官方 Discord 设有 #bugs-and-feedbacks 频道（多篇公告提及）。
- 官方公告销售数据：150,000 Steam 愿望单（11-21）。

### O6：A 官方 — Steam 成就数
- 2026-12-18 IStoreBrowseService 未返回 achievements 统计（数据请求未含或空）；官方成就列表未取得 → **成就数 [Unconfirmed]**（PS 奖杯表见 C5，为社区第三方汇总）。

---

## 社区 / 媒体源（B/C 级）

### C1：C 媒体 — 2UpSkill PC System Requirements
- URL：https://2upskill.com/winx-club-moonlight-quest-pc-system-requirements-2026-minimum-recommended-and-performance-guide/
- 抓取日期：2026-12-18（WebSearch 摘要）
- 内容：按 Steam 商店列表转述的 PC 配置——**最低**：Windows 10 64-bit、第 5 代 Intel Core i5 或同级、8 GB RAM、GeForce GTX 1060 6GB 或同级、DirectX 11、8 GB 存储；**推荐**：Windows 10+ 64-bit、第 8 代 i5 / Ryzen 5、16 GB RAM、RTX 2060 6GB、DirectX 11、8 GB（建议 SSD）。**Steam Deck：未知/未验证**。另注部分来源写存储 5 GB（发布前页面差异）。

### C2：C 媒体 — RedReactions《Winx Club: Moonlight Quest Multiplayer and Switch 2 Guide》
- URL：https://redreactions.com/articles/winx-club-moonlight-quest-multiplayer-switch-2-challenges/
- 抓取日期：2026-12-18（WebFetch 成功）
- 内容：Bloom 主线为**单人**；本地多人只在独立的 **Magic Challenge** 模式；Switch 单机最多 4 人（每人需兼容手柄）；Xbox 列表 2–4 本地玩家；PlayStation 1–4 玩家；Steam 为 shared/split-screen 竞争玩法；Steam 可通过 **Remote Play Together** 远程共享本地多人；未确认原生在线匹配或主机跨平台；Switch 2 使用兼容的 Switch 数字版（UK eShop 约 1.5 GB），无单独 Switch 2 版；**Magic Challenge 32 项挑战 / 4 种模式 / 最多 24 名可解锁角色**，故事只跟随 Bloom。

### C3：C 媒体/汇总 — 发售覆盖（价格、实体版、折扣）
- 来源（WebSearch 2026-12-18 汇总）：gamevit、dlcompare、thexboxhub、nintendoreporters、2UpSkill 等
- 内容：标准价 **$39.99 / €39.99**；首发/预购 **15% 折扣 → $33.99**（PS Store 与 eShop 至 12-15；Xbox £33.49；巴西 R$229.90）；**无实体版公布**（Nintendo Reporters 明确称发行信息显示首发为数字版；2UpSkill 称美国实体店早期列表有限）；PC（Steam）11-29、主机 11-30；Switch 2 兼容；Xbox Smart Delivery。预购/首发奖励 **Bloom Cardix 服装**（主机至 ~12-15，Steam 至 12-30）。

### C4：C 媒体/社区 — 发售口碑与反馈
- 来源（WebSearch 2026-12-18 汇总）：playground.ru、igromania.ru、metaratings.ru、stopgame.ru（用户评测）、gamedrive.pl、Steam Community reviews（steamcommunity.com/app/5189950/reviews/）
- 内容：Steam 首批评测约 42% 好评、峰值 CCU 约 1,300（12 月初媒体口径），之后 **559 条 55% Mixed**（O1 API 2026-12-18：531 条 55%）。主要批评：**配音**（被指机械/AI，开发方未确认；后期玩家收回 AI 说法但仍批质控）、**优化/卡顿/加载**、穿模、**过场触发不灵**（StopGame 用户评测）、**键位不可改**（1.0.5 已修）、主线约 **5–10 小时**、主线只能操作 Bloom、"24 名角色"含变体（一说 14 名独特角色，Bloom 6 变体、其他 Winx 各 2）、战斗偏浅（强攻击连按）。开发方 11-30 公告致歉并承诺修复；1.0.3/1.0.4/1.0.5 连续补丁。

### C5：B 社区 — PSNProfiles 奖杯表（社区第三方）
- URL：https://psnprofiles.com/trophies/43410-winx-club-moonlight-quest
- 抓取日期：2026-12-18（WebFetch 403，仅经 WebSearch 摘要；**未直接读到原始页面**，标为社区二手）
- 摘要内容：奖杯列表的剧情节点顺序——参加 Festival of the Hundred Moons 开幕式 → 目睹 Trix 洗劫 → 首次 Winx 变身 → 潜入 **Cloud Tower** 找 Lunar Grimoire 封印咒语 → 营救 **Red Fountain** → 收集 Lunar Seal 碎片 → 收集全部 **32 页 Lunar Grimoire** → 击败 **Icy、Darcy、Stormy** → 封印 grimoire。支线奖杯涉及 6 个 Magix 区域、Bloom 技能解锁、击败 100 名敌人、蜘蛛茧，以及 20+ 具名小游戏（Choreography、Dancing Queen、Library Lolly、Knuckle Battle、Bumpy Fairy、Away Ray、Shocking Shopping、Holly Territory、Music Band、Frozen Bullets、Archery Folly、Calligraphy、Climbing、Nightclub、Stone Puzzle、History Memory、Maze、Puzzling Painting、Find It、Sliding Landing 等；部分提示如 Library Lolly 35 块、Knuckle Battle ≤20 发、Calligraphy ≥85%、Find It <3 秒、Stone Puzzle <10 秒）。**需以官方源复核，正文中此类具体数值一律标 [Community-reported, 未官方复核]**。

---

## 事实缺口清单（[Unconfirmed]）

| 项 | 状态 | 说明 |
|---|---|---|
| 兑换码系统 | 无（可确认） | 买断制；官方无兑换码公告；`cloud tower code` / `the abandoned room code` 具体答案官方未公布 |
| 官方成就数量与列表 | [Unconfirmed] | Steam 接口未返回 achievements；仅奖杯表社区汇总（C5） |
| PC 配置要求官方原文 | [Unconfirmed] | appdetails 不可达；按媒体转述（C1），发布后可能变化 |
| Steam Deck 兼容级别 | [Unconfirmed] | C1 称 Unknown/Unverified；无官方报告 |
| 实体版 | 未公布 | 媒体称首发数字版（C3）；无零售商 SKU |
| 主线精确时长 | [Unconfirmed] | 媒体评测称约 5–10 小时（C4）；官方未给数字 |
| 24 名角色完整名单 | [Unconfirmed] | 官方只点名 Stella/Flora/Musa/Tecna/Aisha + Bloom |
| Icy 战详细机制 | [Unconfirmed] | 公告提到 Darcy、Stormy、Trix 重做，未单列 Icy |
| 跨平台联机 / 在线匹配 | [Unconfirmed] | 官方只提本地 4 人；C2 称无原生在线匹配 |
| 后续章节上线日期 | [Unconfirmed] | 11-30 公告称未来章节主角为其他 Winx，无日期 |
| 游戏引擎 | [Unconfirmed] | 官方未公布 |
