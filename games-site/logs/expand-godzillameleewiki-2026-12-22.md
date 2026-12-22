# 扩充记录 — godzillameleewiki（2026-12-22）

> 任务编号：EXPAND-2026-12-22-godzillameleewiki
> 站点：`godzillameleewiki`（Godzilla: Destroy All Monsters Melee Remastered，怪兽格斗）
> 结果：built（新增 1 页）

## 1. 玩家反馈来源（URL + 抓取日期）

| 来源 | 层级 | URL | 抓取日期 | 关键内容 |
|------|------|-----|----------|----------|
| Steam 公告「First Major Update - Patch Notes for December 21, 2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/435323919973484259 | 2026-12-22（Steam News API + 公告页，200） | 游戏首个大型更新（posttime 2026-12-21 10:50 PST）：首段「It's been just over a month, and we're dropping our first major update to the game!」；7 条 headline changes（Freeze Tanks no longer freeze characters under 20% health / Rage Attacks now unblockable / MKG shield requires 1 second to activate / Orga's Paralyzing Goo rage and stun duration reduced / unlock requirements for character rumors significantly reduced / keyboard and mouse bindings customizable on PC / additional control schemes for controllers added）；完整分区：Military Changes、Input System Changes、Gameplay Fixes、Menus / UI / Progression Fixes、Online Bug Fixes、Character-specific fixes（12 角色）；原文「we're sticking close to the original game data and NOT looking at character balance at this time」；bug 报告引导至「Atari Club」discord。Steam News API 同次返回的官方公告仅 4 条：10-15 demo、11/3 hotfix、11/4 hotfix、本次 12-21 major update |
| Steam 商店页（appdetails API） | Official | https://store.steampowered.com/app/4251460/ | 2026-12-22（cc=us, l=english） | Pipeworks Studios 开发 / Atari 发行，2026-11-03 发售，Windows；12 Kaiju、8 locations、improved unlock system；未提及 12 月更新、键位重绑或军事开关 |
| Steam 公告「Hotfix - 11/4/2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/708913699377644294 | 2026-12-22（Steam News API 复核） | 更新前两条 hotfix 之一（存档损坏锁角色名单 + Steam 音频输出设备）；用于确认 12/21 是首个大型更新 |
| Steam 公告「Hotfix - 11/3/2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/708913061799398879 | 2026-12-22（Steam News API 复核） | 更新前两条 hotfix 之一（VSync 默认 On） |
| Steam 讨论「What do you guys think of the new balancing update?」 | Community | https://steamcommunity.com/app/4251460/discussions/0/415058161127441508/ | 2026-12-22（12-21 发帖，5 回复至 12-22） | OP Fubukio：「Personally I like that they made unlocking characters easier and nerfed Orga.」；breadstick（12-21 20:03 PST）：「I like that there was an update lol. Wasn't sure we'd get one...」；Die Knallerbse（12-22 00:03 PST）觉得 Kiryu 冒险模式被削；wingatk（12-22 03:03 PST）：「They said rage attacks are now ub but I was able to block Gigan's. And MKG's shield doesn't seem to heal anything anymore, so blocking just depletes his energy for nothing?」 |
| Steam 讨论「Rebindable Keys Don't Work」 | Community | https://steamcommunity.com/app/4251460/discussions/1/415058161127412749/ | 2026-12-22（12-21 15:00 PST 发帖，0 回复） | 更新上线按键重绑当日 bug 报告：把 movement UP 绑到 UP ARROW 提示已绑定但控制列表里看不到绑定；W 绑 KICK 冲突；请求可解绑（如 hold ESC） |
| Steam 讨论「Concentrate Fire notices still constant」 | Community | https://steamcommunity.com/app/4251460/discussions/1/415058161127409018/ | 2026-12-22（12-21 14:29 PST 发帖，0 回复） | 更新后 bug 报告：军事「concentrate fire」提示仍过于频繁，打/毁几栋楼就再弹一次，建议每个被瞄准怪物只提示一次 |
| Steam 讨论「It was easier to unlock the monsters in the OG」 | Community | https://steamcommunity.com/app/4251460/discussions/0/415057973179721934/ | 2026-12-22（12-20 08:32 PST 发帖，12-21 两回复） | 更新前解锁抱怨：「Can't believe what a tedious time waste it's been to get all the monsters in the remaster」，OG 只要用特定怪物通关；回复「what do you mean? all you have to do is play the game?」 |
| Steam 讨论「military PMO」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563674774514235882/ | 2026-12-22（11-29 发帖，8 回复至 12-15） | 更新前军事高频抱怨：OP「the freeze tanks are nuts in the remaster」，冻坦克在战斗附近快速重生；回复讨论军事 aggro 与 MKG 盾不能挡冻结 |
| Steam 讨论「Without a scratch achievement not popping」 | Community | https://steamcommunity.com/app/4251460/discussions/0/565928216801416433/ | 2026-12-22（12-21 有回复） | 12-21 仍在的成就 bug 帖（本轮未写入正文，作候选留档） |
| Steam 讨论区列表（General Discussions p1–p2 / Bug Reporting p1–p2） | Community | https://steamcommunity.com/app/4251460/discussions/ | 2026-12-22 | 确认 12-21→12-22 新帖主题：balancing update 讨论、Rebindable Keys Don't Work、Concentrate Fire notices still constant、Giant preview（13 回复）、等；检索 `audio`/`sound` 类旧帖未变 |

搜索侧备注：本轮先跑 **complaint-driven**（Steam 讨论区 General/Bug Reporting 第 1–2 页 + 关键词搜索 update / patch / control / unlock；Steam 评测 API 本机被反爬拦截返回 HTML，未使用；Reddit 返回 403 Blocked，未用）与 **system-inventory-driven**（Steam News API 全量公告 + 商店 appdetails 系统清单 × 现有 16 篇攻略查重）。两条路径共同指向同一缺口：**2026-12-21 官方首个大型更新补丁在站内 16 篇中完全未覆盖**，且多条更新后玩家讨论（12-21→12-22）集中在更新改动（解锁变快、Orga 削弱、Rage unblockable 实际可挡、MKG 盾不再回血、键位重绑不可用、军事提示仍频繁）。`keyword-results/godzillamelee-gsc-gaps.md` 最新缺口只有「two largest cities」观察项（已在 `stages-guide` 关键词），无 update/patch 词；本轮从官方公告 + 一手社区帖选题。未点名任何玩家 ID：正文中社区引文一律匿名化（写作 "One player" / "a December 22 reply" / "the original poster"），frontmatter sources 只记录帖子标题、链接、日期与原文内容，不含用户名。前一日日志 §7 留的候选「Kiryu Challenge mode bug」「Stuck in black and white mode」仍在，本轮让位于更新大缺口。

## 2. 所选问题

**「Godzilla Melee Remastered 在 2026-12-21 发布的首个大型更新（First Major Update）到底改了什么：冻坦克 20% 血量阈值、Rage Attacks 不可格挡、Mecha-King Ghidorah 盾牌 1 能量格 + 1 秒格挡、Orga Paralyzing Goo 削弱、PC 键位重绑与多套手柄布局、解锁传闻门槛大幅降低、加权 Forecast（Black & White 大幅变少）、在线投技/架招与 12 个角色具体修复、以及更新后仍未解决的报告」**——具体、未被覆盖（16 篇全部早于该更新，grep `december|major update|12/21` 零命中；`controller-rebinding-guide` 仍写无键位重绑、`military-tanks-freeze-guide` 仍写 10% 阈值的旧状态）、高频（官方补丁 + 7 个独立社区帖/讨论 在 12-20→12-22 提及更新或更新后问题：新 balancing 帖、Rebindable Keys、Concentrate Fire、easier unlock、military PMO、General 列表两条新帖）。两条路径均命中：① complaint-driven——解锁太肝、Orga/rage/军事抱怨；② system-inventory-driven——官方公告系统清单（Military / Input / Gameplay / Menus / Online / Character fixes）+ 商店清单（12 Kaiju、8 locations、improved unlock system）对照站内 16 篇的未覆盖块。

## 3. 新页

- slug：`december-21-update-patch-notes`
- 文件：`godzillameleewiki/content/guides/december-21-update-patch-notes.md`
- title（56 字符）：`Godzilla Melee Remastered December 21 Update Patch Notes`
- description（150 字符）：`Godzilla Melee Remastered December 21 update patch notes: freeze tank changes, unblockable Rage, MKG shield, PC key rebinding and every character fix.`
- 字数：lint 口径 1,386 词（`lint-guides` 拉丁词口径；按空白分词 1,522 含表格分隔符）；首段 46 词；正文 1 个 markdown `#` H1（模板丢弃首个 `#`，线上 H1=1）；H2 共 10 个
- 非文字元素（3 个）：
  1. 原创 SVG 总览图 `public/images/godzilla-december-update-overview.svg`（1200×720，含 `<title>`/`<desc>`；英文图内文字：6 张卡片 Military & freeze tanks / Input & controls / Combat & characters / Progression & menus / Online & adventure fixes / Not a balance pass + 底部官方标题与日期；正文 `![alt](/images/godzilla-december-update-overview.svg)` 嵌入，长 alt + 图注；原创示意图、非游戏截图、非 AI 画面）
  2. 数据表 1「Headline changes」：3 列 7 行（Freeze tanks / Rage Attacks / Mecha-King Ghidorah shield / Orga / Unlocks / PC input / Controller layouts，Source 列）
  3. 数据表 2「Which Characters Got Specific Fixes?」：3 列 12 行（Anguirus / Destoroyah / King Ghidorah / Gigan / Godzilla 2000 / Godzilla / Kiryu / Mechagodzilla / Mecha-King Ghidorah / Megalon / Orga / Rodan，Source 列）
- related（块状数组，6 个）：military-tanks-freeze-guide / controller-rebinding-guide / unlock-all-monsters-guide / online-multiplayer-guide / audio-sound-fix-guide / combat-mechanics-guide（6 个 slug 均存在）
- 正文内链 8 处 / 8 个不同落点（military-tanks-freeze-guide、controller-rebinding-guide、unlock-all-monsters-guide、adventure-challenge-guide、online-multiplayer-guide、audio-sound-fix-guide、controls-guide、combat-mechanics-guide，均存在）
- 既有页 related 追加（仅追加 1 行新 slug，不动其它字段）：`military-tanks-freeze-guide.md`、`controller-rebinding-guide.md`、`unlock-all-monsters-guide.md` 各在 related 块状数组末尾追加 `  - december-21-update-patch-notes`

## 4. 来源清单（页面 frontmatter `sources`，共 10 条：官方 4 / 社区 5 / 编辑 1）

- Official — Steam 公告「First Major Update - Patch Notes for December 21, 2026」`https://steamcommunity.com/games/4251460/announcements/detail/435323919973484259`（2026-12-21 发布；2026-12-22 经 Steam News API 与公告页访问）：全文要点逐条写入 text（7 条 headline + Military / Input / Gameplay / Menus / Online / 12 角色修复 + 不作平衡调整声明 + Atari Club discord 报 bug）
- Official — Steam 商店页 `https://store.steampowered.com/app/4251460/`（2026-12-22 appdetails cc=us l=english）：Pipeworks Studios / Atari，2026-11-03，12 Kaiju、8 locations、improved unlock system
- Official — Steam 公告「Hotfix - 11/4/2026」`https://steamcommunity.com/games/4251460/announcements/detail/708913699377644294`（2026-12-22 复核）
- Official — Steam 公告「Hotfix - 11/3/2026」`https://steamcommunity.com/games/4251460/announcements/detail/708913061799398879`（2026-12-22 复核）
- Community — 「What do you guys think of the new balancing update?」`.../discussions/0/415058161127441508/`（12-21 发帖，12-21→12-22 共 5 回复）
- Community — 「Rebindable Keys Don't Work」`.../discussions/1/415058161127412749/`（12-21 发帖，0 回复）
- Community — 「Concentrate Fire notices still constant」`.../discussions/1/415058161127409018/`（12-21 发帖，0 回复）
- Community — 「It was easier to unlock the monsters in the OG」`.../discussions/0/415057973179721934/`（12-20 发帖，12-21 两回复）
- Community — 「military PMO」`.../discussions/0/563674774514235882/`（11-29 发帖，回复至 12-15）
- Editorial — 汇总表、12 角色表、「没改什么」分组、SVG 总览图、更新后清单均为编辑整理；官方结论标 `[Official]`，社区帖标 `[Community]`，单帖报告/未确认结果标 `[Unconfirmed]`。

**事实处理**：官方结论逐字核对 Steam 公告原文（「Freeze Tanks no longer freeze characters under 20% health.」「Rage Attacks now unblockable.」「Mecha-King Ghidorah's Shield requires 1 second to activate.」「Orga's Paralyzing Goo rage and stun duration reduced.」「Unlock requirements for character rumors significantly reduced.」「Keyboard and mouse bindings customizable on PC.」「Additional control schemes for controllers added.」「Human military attacks have never damaged monsters below 10% of their health.」「Yes, that includes the dreaded freeze tank.」「Allow input remapping on PC keyboards」「Allow mouse use during pause menu」「Multiple control schemes now supported. Can be changed in settings or via the pause menu.」「Black & White now appears FAR less frequently via random select!」「can be unlocked MUCH faster」「Was much too high!」「NOT looking at character balance at this time」「slightly increased」「delayed 8 frames」「Cross Attack Beams now target "any" height, not "medium"」「starting score reduced from 12k to 11k」等）；社区引文逐字核对抓取的原帖（wingatk：「They said rage attacks are now ub but I was able to block Gigan's. And MKG's shield doesn't seem to heal anything anymore, so blocking just depletes his energy for nothing?」；Fubukio：「Personally I like that they made unlocking characters easier and nerfed Orga.」；breadstick：「I like that there was an update lol. Wasn't sure we'd get one...」；Rebindable Keys OP 与 Concentrate Fire OP 摘要；easier unlock OP「a tedious time waste」；military PMO OP「nuts in the remaster」）。玩家观察与"仍存在"的 bug 均标 `[Community]` / `[Unconfirmed]`；明确写「12-21 更新未提及平衡调整/跨平台/军事开关/音量滑条/PC 无声修复」及「冻坦克未被删除」；未编造补丁数字、日期或开发者原话；未点名玩家 ID（正文只写 "One player" / "a December 22 reply" / "the original poster"）。

## 5. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 可扩校验 | `node scripts/expansion-targets.mjs --verify godzillameleewiki` | ✅ exit 0（PV30=1116 状态=加码） |
| 本地静态检查 | title 56 / description 150 / lint 口径 1,386 词（空白分词 1,522）/ 首段 46 词 / 正文 1 个 `#` H1 / 10 H2 / 2 张表（7 行 + 12 行）/ related 块状数组 6 项 / 正文内链 8 处 8 个落点均存在 / SVG XML 合法（xmllint） | ✅ 通过 |
| lint-guides | `node scripts/lint-guides.mjs godzillameleewiki --changed` | ✅ exit 0，0 ERROR / 0 WARN（新页干净；3 个追加 related 的既有页各有本站模板口径的存量 `[h1]` WARN，非阻断） |
| 模板残留 | `node scripts/check-site-residue.mjs godzillameleewiki` | ✅ exit 0，无残留 |
| seo-check（本地） | `node scripts/seo-check.mjs --site godzillameleewiki` | ✅ exit 0，ERROR 0 / WARN 1（存量 S-CANONICAL-STATIC） |
| 广告位（render） | `node scripts/check-ad-slots.mjs godzillameleewiki` | ✅ exit 0，通过 1/1 |
| 构建 | `cd godzillameleewiki && pnpm install && pnpm build` | ✅ exit 0（Already up to date，Compiled successfully）；30/30 静态页（原 29），含 `/guides/december-21-update-patch-notes`；构建 HTML H1=1、`<title>` 含新标题、`<tr>` 21（表头×2 + 7 + 12）、图片带 alt、`container-` 2 处 |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh godzillameleewiki` | ✅ exit 0；首次 `Not authorized` 由脚本 `vercel whoami` 刷新后自动重试成功（脚本行为，未手工绕过）；新部署 `https://godzillameleewiki-5wyunlf2c-zhaoq0103s-projects.vercel.app`；`rootDirectory PATCH 失败（token 过期？）— 忽略`；`vercel inspect` 3 次取不到 alias（按内容级验证补证） |
| deploy-log | `logs/deploy-log.jsonl` 末行 | `{"ts":"2026-12-22T21:09:21+0800","site":"godzillameleewiki","commit":"bf83866d","status":"ok","url":"https://godzillameleewiki.vercel.app"}` |
| 线上验证（新页） | `dig +short @1.1.1.1 godzillameleewiki.vercel.app`（216.198.79.131 / 64.29.17.131）+ `curl --resolve godzillameleewiki.vercel.app:443:216.198.79.131 https://godzillameleewiki.vercel.app/guides/december-21-update-patch-notes` | ✅ HTTP 200（79,661 bytes）；`<title>` 含新标题；meta description 150 字符；canonical 指向自身；H1=1；H2=10；`<tr>`=21；`container-` 2 处；图片 alt 命中；关键文本命中（`Freeze Tanks no longer freeze characters under 20% health`、`Rage Attacks are now unblockable`、`Rebindable Keys Don`、`Mecha-King Ghidorah`、`December 21, 2026 First Major Update`） |
| 线上验证（SVG） | 同上 `--resolve` 抓 `/images/godzilla-december-update-overview.svg` | ✅ HTTP 200，`content_type: image/svg+xml`（10,731 bytes） |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200（4,333 bytes），25 条 URL（原 24 → 25），含 `/guides/december-21-update-patch-notes` |
| /guides 列表 | 生产域 `/guides` | ✅ HTTP 200，列出 `/guides/december-21-update-patch-notes` |
| 既有页 related 线上生效 | 生产域 `/guides/controller-rebinding-guide` | ✅ 页面 HTML 命中 `december-21-update-patch-notes` |
| seo-check（线上） | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` | ✅ exit 0，ERROR 0 / WARN 9（均为存量：L-CANONICAL×4、L-TITLE-LEN×3、S-CANONICAL-STATIC×1、L-DESC-LEN×1；无新页 ERROR）；报告写入 `logs/seo-fix-godzillameleewiki.md`（无结构层 ERROR 需交修复清单） |
| 广告位（线上） | `node scripts/check-ad-slots.mjs godzillameleewiki --live` | ✅ exit 0，通过 1/1 |
| 仪表盘注册 | `node scripts/check-dashboard-registry.mjs --site godzillameleewiki` | ✅ exit 0，已注册（未改动任何配置） |
| QA quick | 本文件 §6 | ✅ PASS：无虚构、无残留、标注齐全、内链/related 均存在、线上 200 |

## 6. QA quick 自检

- **模式**：quick（本轮新增 1 篇 + 3 处 related 追加）
- **范围**：`godzillameleewiki/content/guides/december-21-update-patch-notes.md`、`godzillameleewiki/public/images/godzilla-december-update-overview.svg`、3 个既有页的 related 行
- **虚构检测**：全部具名实体、数值与引文均可回到 10 条 frontmatter 来源——Steam 官方公告「First Major Update」（全文逐条核对）、Steam 商店 appdetails、两条 hotfix 公告、5 个 Steam 社区线程（含原文引文）。未编造补丁数值、日期、回复数或开发者原话；官方未说的（「是平衡补丁」「跨平台」「军事开关」「音量」「PC 无声修复」）明确写成"notes do not mention"；玩家单帖报告（Gigan Rage 可挡、MKG 盾不再回血、Rebindable Keys 冲突、Concentrate Fire 提示）标 `[Community]` 或 `[Unconfirmed]`。
- **一致性**：与 `military-tanks-freeze-guide`（旧阈值/冻坦克战术）、`controller-rebinding-guide`（更新前无键位重绑）、`unlock-all-monsters-guide`、`online-multiplayer-guide`、`audio-sound-fix-guide` 回链并注明其反映更新前状态；未改写任何既有页正文或其它字段，仅 related 块状数组各追加 1 行。
- **残留**：`check-site-residue.mjs` exit 0；无 TODO/FIXME/lorem/中文标记/他站游戏名。
- **诚实标注**：官方 / 社区 / 编辑分层明确；单帖与未确认观察标 `[Unconfirmed]`；更新后仍存在的两条 bug 均注明「single reports with no developer reply as of December 22, 2026」。
- **内部链接**：正文内链 8 处、8 个不同落点均存在；related 6 项均存在且为块状数组。
- **基建健康**：本地 seo-check exit 0（ERROR 0 / WARN 1 存量）；--live exit 0（ERROR 0 / WARN 9 均为存量）；check-ad-slots render/live 均 exit 0；lint exit 0（新页 0 ERROR / 0 WARN）；build exit 0（30/30）；deploy exit 0；新页线上 HTTP 200、H1=1、title/description 命中、canonical 指向自身、`<tr>`=21、`container-` 2 处；SVG 线上 200 image/svg+xml；sitemap 含新页（25 条）；/guides 列出新页；dashboard 已注册。
- **结论**：✅ PASS（0 阻断 / 0 新增 ERROR / 0 新增 WARN）

## 7. 备注 / 需主 Agent 或人工处理

- **部署过程**：按前几轮做法用 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh godzillameleewiki` 部署一次即成功（exit 0）；首次 `Not authorized` 被脚本自动 `vercel whoami` 刷新后重试成功（脚本内置行为，未手工绕过）；`vercel inspect` 3 次取不到生产别名、`rootDirectory PATCH 失败（token 过期？）— 忽略`；已按内容级验证确认生效（HTTP 200 79,661 bytes + H1=1 + 关键文本命中 + SVG 200 + sitemap 25 条含新 slug + /guides 列出新页 + controller-rebinding-guide 线上命中新 related）。新部署地址 `https://godzillameleewiki-5wyunlf2c-zhaoq0103s-projects.vercel.app`。
- **⚠️ 既有页已因 12-21 更新过时（建议主 Agent 安排校准轮，本轮按任务约束未改正文）**：
  - `controller-rebinding-guide`：写「No in-game key rebinding」，但更新已加入 PC 键盘/鼠标重绑与多套控制方案（且出现「Rebindable Keys Don't Work」bug 报告）。
  - `military-tanks-freeze-guide`：写旧的非致命阈值 10%、无官方军事开关（仍无开关），冻坦克 20% 阈值与 airstrike 不可格挡、Vortaak 伤害改爆炸、格挡减伤 75% 等变化需补。
  - `achievements-guide`：写「The two post-launch Steam announcements are ... 11/3 and 11/4」现已过时（新增 12/21 major update）；更新修复「achievement counter progression becoming corrupted」可补。
  - `audio-sound-fix-guide`：写「Steam News API lists three announcements」（截至 12-21 检查）现已变四条；更新本身仍无音频修复公告（「Burning Godzilla beam audio corrected」「Audio for Mothra Airstrike」「Removed audio callouts」「Muted character audio during adventure map」为本次音效相关项）。
  - `adventure-challenge-guide`：Megalon「Smash their toys」vs MKG 起始分 12,000 → 11,000（更新改动）；Gold Adventure Gauntlet 现在总是 2 KO 获胜；Rodan Adventure Gauntlet logic bug 已修。
  - `unlock-all-monsters-guide`：解锁 rumor 门槛已降（Destoroyah / Mechagodzilla 大幅加快、survival rumors 可提前退出仍完成、列表可滚动）。
  - `tier-list-guide` / `combat-mechanics-guide` / `all-characters-guide`：若提到 Rage 可格挡、MKG 盾回复等旧机制，需核对后校准（本轮未改）。
  - **未处理，仅留档**。如需校准请走维护轮/单独派单。
- **未暂存 / 未提交**：按任务要求**未执行 git add / git commit / git push**；本轮新增未跟踪文件为 `godzillameleewiki/content/guides/december-21-update-patch-notes.md`、`godzillameleewiki/public/images/godzilla-december-update-overview.svg`、本记录 `logs/expand-godzillameleewiki-2026-12-22.md`；修改文件为 `military-tanks-freeze-guide.md`、`controller-rebinding-guide.md`、`unlock-all-monsters-guide.md`（仅 related 各 +1 行）；`logs/seo-fix-godzillameleewiki.md` 由 `--report` 覆盖、`logs/deploy-log.jsonl` 由部署脚本追加，均由主 Agent 统一提交。注意 `public/` 目录受全局 gitignore 影响，提交时需 `git add -f` 新 SVG（04 Profile 规则）。
- **未触碰**：未编辑 `logs/expand-daily.json`、`keyword-results/CANDIDATE-POOL.md`、`lib/seo-config.ts`、`lib/adsterra-zones.ts`、`logs/qa-report.md`、`keyword-results/*` 或任何其他站点页面；未写 discovery/selection 文件。
- **可留待后续**：①更新后新 bug 帖（Rebindable Keys Don't Work、Concentrate Fire notices still constant）若多回复/开发者回应可追踪回写本页或开新页；②12-21「Without a scratch achievement not popping」帖作下一轮候选；③如官方发布后续 hotfix 修键位重绑或音量/性能，需回写本页与相关旧页。
