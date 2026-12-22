# 扩充记录 — godzillameleewiki（2026-12-23）

> 任务编号：EXPAND-2026-12-23-godzillameleewiki（校准交付）
> 站点：`godzillameleewiki`（Godzilla: Destroy All Monsters Melee Remastered，怪兽格斗；host: godzillameleewiki.vercel.app，Steam appid 4251460）
> 结果：calibrated（未新增页；校准既有过时页 1 篇 + 同步 1 句 + 更新流程图 SVG）

## 1. 选题依据（两条路径并行）

### 路径 ① complaint-driven（Steam 讨论区 / Bug Reporting；评测与 Reddit 未用）

| 来源 | 层级 | URL | 抓取日期 | 关键内容 |
|------|------|-----|----------|----------|
| Steam 讨论「Rebindable Keys Don't Work」（Bug Reporting） | Community | https://steamcommunity.com/app/4251460/discussions/1/415058161127412749/ | 2026-12-23（12-21 15:00 PST 发帖，0 回复） | 更新上线改键当日 bug 报告：把 movement UP 绑到 UP ARROW 提示「already bound to something」但列表里看不到绑定；W 绑 KICK 冲突；请求可解绑（`Something like hold ESC to unbind the key.`）；无开发者回复 |
| Steam 讨论「What do you guys think of the new balancing update?」（General） | Community | https://steamcommunity.com/app/4251460/discussions/0/415058161127441508/ | 2026-12-23（12-21 19:30 PST 发帖，至 12-22 06:45 PST 共 6 回复） | 更新讨论：OP 称解锁变易与 Orga 削弱；回复认为 12-21 更新改变了游戏；无改键相关负面反馈 |
| Steam 讨论「Can´t block」（Bug Reporting） | Community | https://steamcommunity.com/app/4251460/discussions/1/563673016381415725/ | 2026-12-23（11-09 08:42 PST 发帖，6 评论，末条 12-22 09:25 PST） | 键盘玩家 `/` 无法格挡、无改键选项；回复提示键盘布局（西班牙语键盘）问题；末条反馈称可改按钮（历史背景） |
| Steam 讨论「no rebind controlls?」（General） | Community | https://steamcommunity.com/app/4251460/discussions/0/563672356459291883/ | 既有来源 2026-12-18（11-03 发帖，35 评论） | 更新前最大改键抱怨帖：开发者 carfries 回复、玩家 `zero mouse support`、`BASIC PC game`、`Fix this and I will buy the game.`；11-10 仍有人追问 |
| Steam 讨论「Keyboard Controls」（General，开发者回复） | Community | https://steamcommunity.com/app/4251460/discussions/0/563672356459274418/ | 既有来源 2026-12-18（11-03 发帖，3 评论） | 开发者 Aleksandar：`It is playable with a keyboard (see image below). No remapping for keyboard.` — 12-21 已过时 |
| Steam 讨论区列表（General p1 + Bug Reporting p1） | Community | https://steamcommunity.com/app/4251460/discussions/ | 2026-12-23 | 12-22→12-23 新帖/更新：`Win 1 v 1 matches with Gigan`（12-22）、`What do you guys think...`（6 回复）、`Orga Animation Issues`（lastpost 12-22，1 回复，开发者 12-22 回复 `We are aware of the issue and are looking into it.`）、`Unable to use energy/beam attacks in multiplayer if connection is poor`（lastpost 12-22，3 回复）等；无更新的改键专题帖 |

### 路径 ② system-inventory-driven（官方公告系统清单 × 站内已覆盖）

| 来源 | 层级 | URL | 抓取日期 | 关键内容 |
|------|------|-----|----------|----------|
| Steam 公告「First Major Update - Patch Notes for December 21, 2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/435323919973484259 | 2026-12-23（Steam News API 全文 7,001 字符复核） | **Input System Changes** 全量 8 条：Jump 输入漏判修复（Burrow/Teleport 组合可靠性）、斜向输入误判修复（重攻击更可靠）、weapon tap vs hold 时序、rear opponents 不再阻止重攻击、`Multiple control schemes now supported. Can be changed in settings or via the pause menu.`、`Allow mouse use during pause menu.`、`Allow input remapping on PC keyboards.`；headline：`Keyboard and mouse bindings customizable on PC.` / `Additional control schemes for controllers added.`；引言：`A few HUGE improvements to input reliability, which affected both online and offline play.` / `alternate control layouts, including full control remapping for those on PC`；报 bug 指路 `Atari Club` discord |
| Steam 商店页（appdetails API） | Official | https://store.steampowered.com/app/4251460/ | 既有来源 2026-12-18（本轮 2026-12-23 复抓超时 exit 28，未伪更日期） | Pipeworks Studios / Atari，2026-11-03，Windows；categories 含 `Full controller support`、`Gamepad Recommended`；`controller_support: full`；访问时未提改键/鼠标/提示选项 |
| Steam 商店评论 API / Reddit | — | `store.steampowered.com/appreviews/4251460` | 2026-12-23 尝试 | curl 超时（exit 28），未使用；Reddit 前几轮 403 Blocked，未用 |

### 查重对比（站内 17 篇）

- `controller-rebinding-guide`（12-18 建页）：整页写「No in-game key rebinding」，description 为 `No in-game key rebinding in Godzilla Melee Remastered...`，表格写「In-game keyboard remapping | Not available」，并断言「The only Steam announcements after launch are the November 3 hotfix and November 4 hotfix... Neither mentions rebinding」「No official statement found through Dec 18」——与 12-21 官方 Input System Changes **直接矛盾**，是本轮校准对象。
- `december-21-update-patch-notes`（12-22 建页）：记载了 12-21 输入改动，但其第 114 行仍写「Our controller and rebinding guide reflects the pre-update build」——校准后需同步该句。
- `controls-guide`：只给动词键位表，未讲改键/设备支持；`audio-sound-fix-guide` 仅普通内链指向 controller-rebinding-guide；其余 13 篇 grep `rebind|remap|keyboard|control scheme` 无「无改键」陈述。
- 结论：不新开与 `controller-rebinding-guide` 重叠的页（避免内容自噬），按 12-22 日志 §7 的过时清单走**校准交付**。

## 2. 所选问题

**「Godzilla Melee Remastered 在 2026-12-21 首个大型更新后到底能不能改键：PC 键盘/鼠标改键怎么改、手柄多套控制方案是什么、鼠标现在能做什么、PS 图标提示与旧键盘布局问题是否解决、更新后『Rebindable Keys Don't Work』键位冲突 bug 是什么、与前几周『无 in-game rebinding』开发者回复的关系」**——由官方 12-21 patch notes Input System Changes 逐字锚定（8 条输入改动 + 2 条 headline），辅以 1 条更新后 bug 帖与 11-03~11-17 的既有社区记录；对应 12-22 日志 §7 点名「`controller-rebinding-guide` 写 No in-game key rebinding 但更新已加入……且出现 Rebindable Keys Don't Work bug 报告」。两条路径均命中同一交付对象：① 更新后键位冲突帖 + 更新前 35 评论改键抱怨帖；② 官方 Input System Changes 清单 × 站内 `controller-rebinding-guide` 已过时。

## 3. 改动交付（校准，不新增页）

- 校准文件：`godzillameleewiki/content/guides/controller-rebinding-guide.md`（全文重写，slug 不变，站内 17 篇不变）
  - title（60 字符）：`Godzilla Melee Remastered Rebind Controls & Controller Guide`（沿用）
  - description（155 字符）：`Godzilla Melee Remastered now supports PC keyboard and mouse rebinding plus multiple controller schemes after the December 21 update. Here is how it works.`
  - frontmatter：`version: "1.1"`、`updated: "2026-12-23"`、`date: "2026-12-23"`；keywords 增补 `godzilla melee remastered key rebinding update`；`related` 块状数组 7 项（原 7 项不变，均真实存在）；sources 18 条 = Official 5 / Community 12 / Editorial 1（新增 12-21 官方公告 + `Rebindable Keys Don't Work`，其余 12-18 已核实来源保留并注明 pre-update 历史属性）
  - 字数：lint 口径 `countWords` **1,499**（≤1500，未触发校准超限例外）；首段 54 词；正文 1 个 `#` H1（模板丢弃首个 `#`，线上 H1=1）；H2 8 个；正文内链 8 处 / 7 个不同落点均存在
  - 非文字元素（3 个）：
    1. 更新后的原创 SVG 流程图 `public/images/godzilla-controls-rebind-flow.svg`（1200×680，含 `<title>`/`<desc>`；英文图内文字：PC 键鼠列「Want different keys? (Since Dec 21)」/「Key says "already bound" but nothing is?」/「Other input fixes in the same patch」，手柄列「Want another layout? (Since Dec 21)」/「Prompts still show Xbox icons?」/「On Steam and want per-button changes?」，底部 pre-Dec-21 开发者回复历史注记 + 商店/公告注记；正文 `![alt](/images/godzilla-controls-rebind-flow.svg)` 嵌入带长 alt + 图注；原创示意图，非游戏截图、非 AI 画面）
    2. 数据表 1「What Changed in the December 21 Input Update?」：2 列 7 行（PC remapping / Controller layouts / Mouse in menus / Jump inputs / Diagonal inputs / Tap versus hold / Rear opponents）
    3. 数据表 2「Controls and Controllers: Confirmed vs. Reported」：4 列 10 行（控制器支持 / 键盘可玩 / PC 键鼠重绑 / 手柄多方案 / 手柄逐键重映射 [Unconfirmed] / 战斗鼠标瞄准 [Unconfirmed] / PS 提示图标 / 非英文布局 / 12-21 前无重绑 / 更新后键位冲突）
- 同步句：`godzillameleewiki/content/guides/december-21-update-patch-notes.md` 第 114 行改为「Our [controller and rebinding guide](/guides/controller-rebinding-guide) now covers the post-update PC remapping and controller schemes, with the pre-update "no remapping" answer kept as history.」（仅此 1 句，未动其它字段/正文）
- 更新资源：`godzillameleewiki/public/images/godzilla-controls-rebind-flow.svg`（被校准页引用，原图写「No rebind menu in Settings?」「no key rebinding」已过时，整体重绘）

## 4. 来源清单（校准页 frontmatter `sources`，共 18 条：官方 5 / 社区 12 / 编辑 1）

- Official — Steam 公告「First Major Update - Patch Notes for December 21, 2026」`https://steamcommunity.com/games/4251460/announcements/detail/435323919973484259`（2026-12-21 发布；2026-12-23 经 Steam News API 全文复核）：逐字写入 headline 2 条 + Input System Changes 引言与 8 条 bullets + Atari Club discord 报 bug。
- Official — Steam 商店页 `https://store.steampowered.com/app/4251460/`（2026-12-18 appdetails cc=us l=english）：Full controller support / Gamepad Recommended / `controller_support: full` / 访问时未提改键。
- Official — Steam 公告「Hotfix - 11/4/2026」`.../announcements/detail/708913699377644294`（2026-12-18 经 News API 复核）：只修存档锁名单与 Steam 音频输出设备。
- Official — Steam 公告「Hotfix - 11/3/2026」`.../announcements/detail/708913061799398879`（2026-12-18 复核）：只改 VSync 默认 On。
- Official — Steam 公告「Demo Available Now」`.../announcements/detail/713415392836452999`（2026-12-18 复核）：demo 公告，无改键/提示选项说明。
- Community — 「Rebindable Keys Don't Work」`.../discussions/1/415058161127412749/`（12-21 15:00 PST 发帖；0 回复；2026-12-23 抓取）：OP 原文逐字入 sources。
- Community — 「Keyboard Controls」`.../discussions/0/563672356459274418/`（11-03 发帖；开发者 Aleksandar 回复 `No remapping for keyboard.`；pre-update · 12-18 抓取）。
- Community — 「no rebind controlls?」`.../discussions/0/563672356459291883/`（11-03 发帖，35 评论；开发者 carfries 回复；玩家 `zero mouse support` / `M, the comma, slash, and H` / `BASIC PC game` / `Fix this and I will buy the game.`；11-10 追问）。
- Community — 「key rebinding」`.../discussions/0/563672611395059178/`（11-04 发帖，3 评论；Y/triangle 格挡手感 + Steam Controller Settings 回复）。
- Community — 「Game needs the ability to natively rebind the controls.」`.../discussions/0/563673525951486839/`（11-14 发帖，2 评论；GameCube 手柄 B/X 互换；Steam Input `I did that tbh.`）。
- Community — 「A suggestion for the devs - Rebinding」`.../discussions/0/567048876338597414/`（10-19 demo 期，2 评论）。
- Community — Demo 公告评论 `.../eventcomments/567048404945075492`（10-15；改键 / PS 提示诉求；PowerA 手柄 flight/teleport 与开发者 ryanatari 追问）。
- Community — 「PS4 Controller」`.../discussions/0/563672718159032619/`（11-05；PS4 只显示 Xbox 图标；回复 `all controller button prompts will be Xbox Icons...`）。
- Community — 「ENG Keyboard setting required to play」`.../discussions/0/563672611395139868/`（11-04；非英文布局错键）。
- Community — 「Block button not working in Spanish Keyboards」`.../discussions/0/567048683131111815/`（10-17 demo 期）。
- Community — 「Any way to rebind the controls?」`.../discussions/0/563673858906822815/`（11-17，2 评论；Mechagodzilla 嘲讽与单机等级 `no Kaiju starts out with their rage attack.`）。
- Community — 「Key rebinding?」`.../discussions/0/563673016381543714/`（11-10，0 回复）。
- Editorial — 表格、流程图、workaround 列表、pre/post-update 分层为编辑整理；官方结论标 `[Official]`，社区引文逐字核对标 `[Community]`，单帖与未声明细节标 `[Unconfirmed]`。

**事实处理**：官方 12-21 公告全文经 Steam News API（2026-12-23）逐条核对，`Allow input remapping on PC keyboards` 等 10 余处引文逐字一致；社区引文逐字核对 12-18/12-23 抓取页面；明确区分「当前状态（12-21 后）」与「pre-update 历史」；更新未声明的（controller 逐键重映射、鼠标战斗瞄准、PS 图标变化、非英文默认布局是否修复、键位冲突 bug）全部标 `[Unconfirmed]`/`[Community]`；未编造菜单子路径、数值、日期或开发者回复；未点名玩家 ID；原图 SVG 与正文一致重绘。

## 5. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 可扩校验 | `node scripts/expansion-targets.mjs --verify godzillameleewiki` | ✅ exit 0（PV30=1128 状态=加码） |
| 本地静态检查 | title 60 / description 155 / lint 口径 1,499 词 / 首段 54 词 / 正文 1 个 `#` H1 / 8 H2 / 2 表（7 行 + 10 行）/ related 块状数组 7 项均存在 / 正文内链 8 处 7 个落点均存在 / SVG XML 合法（xmllint） | ✅ 通过 |
| lint-guides | `node scripts/lint-guides.mjs godzillameleewiki --changed` | ✅ exit 0，0 ERROR / 0 WARN（2 篇） |
| 模板残留 | `node scripts/check-site-residue.mjs godzillameleewiki` | ✅ exit 0，无残留 |
| seo-check（本地） | `node scripts/seo-check.mjs --site godzillameleewiki` | ✅ exit 0，ERROR 0 / WARN 1（存量 S-CANONICAL-STATIC） |
| 广告位（render） | `node scripts/check-ad-slots.mjs godzillameleewiki` | ✅ exit 0，通过 1/1 |
| 构建 | `cd godzillameleewiki && pnpm install && pnpm build` | ✅ 两次 exit 0（30/30 静态页，Compiled successfully）；构建 HTML `controller-rebinding-guide.html` H1=1、H2=8、`<tr>`=19、图片带 alt、`container-`=1、`<title>` 含新标题 |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh godzillameleewiki` | ✅ 两次 exit 0（04:08 首次；精简 11 词后 04:09 重部署）；`rootDirectory PATCH 失败（token 过期？）— 忽略`；`vercel inspect` 3 次取不到 alias（按内容级验证补证）；最终新部署 `https://godzillameleewiki-4u5iku6me-zhaoq0103s-projects.vercel.app` |
| deploy-log | `logs/deploy-log.jsonl` 末两行 | `{"ts":"2026-12-23T04:08:04+0800","site":"godzillameleewiki","commit":"5a2d5457","status":"ok",...}` 与 `{"ts":"2026-12-23T04:09:23+0800","site":"godzillameleewiki","commit":"5a2d5457","status":"ok",...}` |
| 线上验证（首页/页） | `dig +short @1.1.1.1 godzillameleewiki.vercel.app`（216.198.79.67）+ `curl --resolve godzillameleewiki.vercel.app:443:216.198.79.67 https://godzillameleewiki.vercel.app/guides/controller-rebinding-guide` | ✅ HTTP 200（85,466 bytes）；`<title>` 含新标题；H1=1；H2=8；`<tr>`=19；命中「That thread shows why rebinding led controls requests」「Allow input remapping on PC keyboards」「Rebindable Keys Don't」「December 23, 2026」「control schemes」 |
| 线上验证（SVG） | 同上抓 `/images/godzilla-controls-rebind-flow.svg` | ✅ HTTP 200，`content_type: image/svg+xml`，7,301 bytes；命中「After the December 21, 2026 update」 |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，25 条 URL（未增减） |
| /guides 列表 | 生产域 `/guides` | ✅ HTTP 200，列出 `/guides/controller-rebinding-guide` |
| 同步句线上 | 生产域 `/guides/december-21-update-patch-notes` | ✅ HTTP 200，命中「now covers the post-update PC remapping」 |
| seo-check（线上） | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` | ✅ exit 0，ERROR 0 / WARN 9（均为存量：L-CANONICAL×4、L-TITLE-LEN×3、S-CANONICAL-STATIC×1、L-DESC-LEN×1；无新页 ERROR，无结构层 ERROR） |
| 广告位（线上） | `node scripts/check-ad-slots.mjs godzillameleewiki --live` | ✅ exit 0，通过 1/1 |
| 仪表盘注册 | `node scripts/check-dashboard-registry.mjs --site godzillameleewiki` | ✅ exit 0，已注册（未改配置） |
| QA quick | `logs/qa-expand-godzillameleewiki-2026-12-23.md` | ✅ PASS：无虚构、无残留、标注齐全、内链/related 均存在、线上 200 |

## 6. QA quick 结果摘要

- 模式 quick，范围 = 本轮校准页（100% 抽查）+ 1 句同步 + SVG。
- Residue Clean；无编造（官方 10+ 引文逐字核对 12-23 公告全文，社区引文逐字核对原帖）；一致性：全站 grep 无残留「No in-game key rebinding」/「reflects the pre-update build」矛盾句（`december-21-update-patch-notes` 已同步且线上生效）；写作规格全部达标（title 60 / desc 155 / 首段 54 词 / 1,499 词 ≤1500）；非文字元素 3 个；related 与内链全部存在。
- 结论：✅ PASS（0 阻断 / 0 新增 ERROR / 0 新增 WARN）。详见 `logs/qa-expand-godzillameleewiki-2026-12-23.md`。

## 7. 备注 / 需主 Agent 或人工处理

- **未暂存 / 未提交**：按任务要求未执行 git add / commit / push。修改文件：`godzillameleewiki/content/guides/controller-rebinding-guide.md`、`godzillameleewiki/content/guides/december-21-update-patch-notes.md`、`godzillameleewiki/public/images/godzilla-controls-rebind-flow.svg`（该 SVG 已是 tracked 文件，仍需 `git add -f` 以保持 public/ 规则一致）、`logs/deploy-log.jsonl`（部署脚本追加 2 行）；新增未跟踪：本记录、`logs/qa-expand-godzillameleewiki-2026-12-23.md`；`logs/seo-fix-godzillameleewiki.md` 由 `--report` 覆盖。工作区另有 `logs/expansion-targets-2026-12-23.{err,json}` 与 `shiftatmidnightwiki/...` 未跟踪文件，非本轮产物，未触碰。
- **部署过程**：与 12-22 同法（`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs"`）两次部署均 exit 0；`vercel inspect` 3 次取不到 alias、`rootDirectory PATCH 失败（token 过期？）— 忽略` 均与前轮一致；已按内容级验证确认最终部署生效（HTTP 200 + 新句命中 + SVG 200 + sitemap 25 条 + /guides 列表）。
- **Steam 商店 appdetails 本轮复抓超时**：`store.steampowered.com` 直连 curl exit 28（DNS/网络问题，非站点故障），沿用 2026-12-18 已核实访问记录并在 sources 中保留原日期；若需刷新可网络恢复后重抓。
- **仍未校准的 12-22 日志 §7 过时页（留待后续轮）**：`military-tanks-freeze-guide`（20% 阈值、airstrike 不可格挡、爆炸伤害减免 75%、Vortaak 伤害改爆炸、spawning slowed 25%）、`achievements-guide`（公告总数/12-21 修复 achievement counter corruption）、`audio-sound-fix-guide`（Steam News 公告变 4 条；Burning Godzilla beam audio、Mothra Airstrike audio、muted character audio 等）、`adventure-challenge-guide`（Megalon 起始分 12k→11k、Gold Gauntlet 2 KO、Rodan logic bug）、`unlock-all-monsters-guide`（rumor 门槛降低、Destoroyah/Mechagodzilla 大幅加速、survival rumors 可提前退出）、`tier-list-guide` / `combat-mechanics-guide` / `all-characters-guide`（Rage 不可格挡、MKG 盾回复旧机制）。本轮按「选一种交付」只完成矛盾最直接的 `controller-rebinding-guide`。
- **未触碰**：`logs/expand-daily.json`、`logs/qa-report.md`、`STATS-游戏站点统计.md`、`build-history.json`、`keyword-results/*`、`lib/seo-config.ts`、`lib/adsterra-zones.ts`、广告组件、其他站点。
