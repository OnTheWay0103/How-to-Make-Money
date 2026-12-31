# 扩充记录 — sephiriawiki（2027-01-01 04:00 轮）

> 任务编号：expand-sephiriawiki-2027-01-01-0400
> 站点：`sephiriawiki`（Sephiria，TEAM HORAY；host: sephiriawiki.vercel.app，Steam appid 2436940）
> 结果：built（新增 1 页 `grimoire-spellbook-guide`）
> 准入：`node scripts/expansion-targets.mjs --verify sephiriawiki` → exit 0（`PV30=1262 状态=加码`）

## 1. 选题依据（complaint-driven + system-inventory 复核）

**所选问题**：**「Sephiria 的 Grimoire（法术书）到底是什么 / 怎么解锁拿到 / 怎么施法 / 用什么属性加成」**——玩家反复在 Steam 讨论区发帖问「grimoire 是什么」「academy 树里一直提 grimoire 是啥」「怎么拿到 spells」「魔法系统怎么用」。

- 玩家侧（Steam 讨论区 2027-01-01 抓取；`discussions/search/?q=` 测过 `grimoire` / `spell` / `spells` / `talent` / `tablet` / `motion` / `alchemist` / `mirror` / `spellbook` / `spell book`，逐帖抓全文）：
  - `What is the grimoire actually?`（`discussions/0/591813130434174755/`，OP 2026-08-19，3 回复）—— OP: "I keep getting items that enhance grimoire, chance to find grimoire, etc but I've had many runs and not found anything called a grimoire."；回复 "all items that are #grimoires are active item spell books." / "Grimoires are spells, you'll see them from time to time. You stick them anywhere like usual and you have the option to hit numbers to cast a spell." / "spellbooks. if you don't have any yet ya gotta unlock em up the inscription tree (meta progression) they are really good tbh."
  - `How to get spells`（`discussions/0/596271495257291008/`，OP 2025-04-06，1 回复）—— "I have unlocked the spell upgrade from the tree and done the stitching quest in the town. The only thing I got from it is the pouch where my potions go to but no spells." → "You get most of the spells through one of the \"Unlock Artifact\" nodes in the Destiny Inscription."
  - `can someone explain the magic system?`（`discussions/0/592937127158951187/`，OP 2026-07-31，1 回复）—— "I unlocked the magic system but couldn't really understand it, it said to hold shift then select a spell and cast it... during a run I don't see any spells"；回复讲 number keys / hold shift casting mode。
  - `grimoire? not sure what this means?`（`discussions/0/592937127158988278/`，OP 2026-07-31，1 回复）—— "i see this academy skill tree that keeps referring to grimoire haste, etc, not sure what a grimoire is" → "The spells."
  - `Offensive spell casting needs a rework. A couple ideas`（`discussions/0/599663989456618082/`，OP 2025-09-21，4 回复）—— 回复详述 Left Shift casting mode、mouse wheel 选择、left click 施法、"Cast stance input" 选项，以及 thumb button 绑定。
  - `Is mage setup weak or I'm not playing it right?`（`discussions/0/592938720043467608/`，OP 2026-08-18，12 回复）—— 讲 mage 构筑（Mana regen / Haste / Lake+Academy / starting Bolt spell）。
  - `Spirit Staff with grimoire buffs?`（`discussions/0/565919666444326966/`，OP 2026-09-13，1 回复）—— Grimoire haste / Grimoire damage 与 staff 攻击的关系。
  - `how does meditation book work i thought it autocasted spells?`（`discussions/0/596284150003073742/`，OP 2025-08-25，1 回复）—— "It removes all cast time from spells. It doesn't auto cast them."
  - `Grimoire Tutorial blocked by items`（`discussions/1/562549249178547697/`，Bug Reports，OP 2026-12-04，0 回复）—— "Unlock Grimoires at the mirror, use a Mixing Pot, obtain a Grimoire from the pot to automatically trigger the tutorial screen"。
- 官方侧（Steam News API 全量 114 条，2024-06-10 → 2026-12-04，2027-01-01 抓取）：
  - Combo System 公开 beta（2025-10-01，gid 1811772772443871）—— "#Academy: A collection of support artifacts that allow more effective use of spellbooks."；"An 'Activated Artifact' system ... in addition to spellbooks."；"Added a skills UI that consolidates unique abilities from spellbooks ... You can bind hotkeys by dragging skills or entering keys."；"#Lake: A combo that enhances maximum MP and MP-using abilities."
  - 1.0.26（2026-08-13，gid 1840944183776721）—— "Fixed an issue where magic casting mode was not canceled while the Steam overlay was open."；gamepad "More quick cast keys can now be added in the Options - Gamepad menu." / "The RT key has been changed to the default key for Quick Cast 1." / "A gamepad skill UI is now displayed on screen."
  - 0.12.0（2026-05-13，gid 1832700592786134）—— "Rylie's Pocket Watch • Added effect that reduces Grimoire MP Cost."；"Evasion increases Grimoire Damage per 5/4/3/2/1"；"Improved to show the reduced cooldown speed from Grimoire Haste under Grimoire."
  - 1.0.31（2026-09-10，gid 1843481262692576）—— Prismatic Magic Wand "Increases Grimoire Damage by 30%."；"Magic Wound: Increases Grimoire damage taken by 6% for 10 seconds. (Max 5 stacks)"
  - 1.1.0 Beta（2026-10-29，gid 1847920302234739）—— "Added 2 new Artifacts, 2 new Tablets, and 1 new Grimoire."；"The book behind Grimoire icons now uses new artwork for each rarity."
  - 0.7.43（2025-07-01，gid 1803527891669095）—— "Magic quick slots can now be expanded up to 8 slots."
  - 0.11.5（2026-04-03，gid 1828894815560280）—— Comprehensive Training Grounds；"Reduced MP consumption of Grimoire: Duplicate. (10 → 6)"
  - 0.10.15（2026-02-12，gid 1824459501606666）—— "6 Artifact and 1 Grimoire have been added."
  - 0.8.13（2025-09-17，gid 1811138915349058）—— "Subspace Shop: Fixed an issue where magic icons did not disappear after purchasing spellbooks."
  - 0.11.0（2026-03-25，gid 1827626365768135）—— Staff weapon；"Changed to 'Grimoire' through weapons (e.g., Tome of Mimicry) to build stacks."
- 搜索侧（`logs/gsc-raw.json` 2026-12-02→12-29）：`sephiria grimoire` / `sephiria grimoires` / `sephiria grimoire build` / `sephiria best grimoire build` 有 1–2 曝光的小词，意图明确；`keyword-results/sephiria-gsc-gaps.md` 本轮 0 条新词候选（不冲突）。
- **与站内共存 / 查重**：全站 55 篇 grep `grimoire` 仅 7 篇（mods-workshop / stats-explained / costume-stats-and-character-unlocks / sephiria-achievements / combo-system / defense-evasion-toughness / patch-1-0-31）顺带提及，**没有任何一页以 grimoire / spellbook / 魔法系统为标题或小节**；`controller-casting-keybind-fix-guide` 只手柄施法键位（不讲解锁/是什么），`combo-system-guide` 只讲 combo（Academy 一行），`inscriptions-guide` 只讲 Destiny Inscription 树（没讲 grimoire 解锁）。**结论：无自噬，新页 `grimoire-spellbook-guide`。**
- 素材数：20 条 sources = Official 10 + Community 9 + Editorial 1（≥2 独立来源、≥1 官方）。

**同轮其它候选的取舍（未写，留作后续轮）**：
- `Motion sickness issue`（`discussions/0/589565769440940262/`，OP 2026-10-11，3 回复）—— 玩家求让商店/铁砧升级的 bunny 背景停止滚动；有社区 mod 链接（nexusmods）。单帖证据、无官方公告来源 → 素材不足（无官方），留待有官方条目再评估。
- `个人化或增加多人药水掉落`（`discussions/0/562548881469162347/`，13 回复）—— 多人药水分配讨论帖，`coop-guide` / `potions-consumables-guide` 主题已覆盖大部分，无官方对应；暂缓。
- `Alchemist's Flask - How do you even use this thing?`（`discussions/0/589564796296401417/`，2 回复）—— 单帖，1 条回复即答完，不够成页。
- `Please revert the Barnacle crossbow`（`discussions/0/562550517080798919/`，0 回复）—— 单一武器数值诉求帖，非可写主题。
- `Stuck at chapter 5 "Enjoy the peace"` / `Am I stuck because of a bug?` —— `chapter-guide` §"Enjoy the Peace" 已覆盖（旧轮）。
- `How play with mod in workshop?` / `Mods do not show up in workshop section` —— `mods-workshop-guide` 已覆盖。
- `The game was really laggy tonight.` / `disconnect during multiplayer` —— `coop-lag-ping-hit-timing-guide` / `coop-freeze-recovery-guide` 已覆盖。
- `Toughness Stat`、`Is Defense useless?`、`bro why is dodge chance even capped` —— `defense-evasion-toughness-guide` 已覆盖。
- `Flourish Staff: Solar Blade DPS nearly halves above ~150% attack speed` —— 单武器数值帖（前轮已列）。
- `I keep getting "cannot open during combat" when blocking/attacking?` —— `controls-settings-guide` / `controller-casting-keybind-fix-guide` 方向。
- `What exactly is the Frost Relic?` / `Destiny Progression 99%` —— 单帖物品/进度讨论；`inscriptions-guide` 相关覆盖。
- `Hard runs and story`（2 回复）—— 与 `hard-mode-guide` 重合。
- `Costumes and Stats need to be split`（16 回复）—— 讨论/建议帖，`costume-stats-and-character-unlocks-guide` 已有对应页。

## 2. 新页

- 文件：`sephiriawiki/content/guides/grimoire-spellbook-guide.md`
- title（60 字符）：`Sephiria Grimoire Guide: What It Is and How to Unlock Spells`
- description（149 字符）：`Sephiria Grimoire guide: what a grimoire (spellbook) is, how to unlock and get spells, how to bind and cast them, and which stats scale spell damage.`
- 字数（lint 口径）：**1,508**（800–1,600 内、≥1,200）；首段 **49 词**（40–60）
- H1：正文 1 个 markdown `#`；本地/线上渲染 H1 = 1；H2 7（渲染 8，含模板对正文首行 H1 的降级 h2，与站内其它攻略同口径）；无 H3/跳级
- 非文字元素：原创 SVG `public/images/grimoire-guide-flow.svg`（900×620，英文，`<title>`/`<desc>`，xmllint OK，5,818 bytes，0 CJK，文本宽度估测在框内 ≤ 420px、全画布 ≤ 644px）+ 2 张数据表（「The short answer」表头 1 + 5 数据行；「What scales spell damage」表头 1 + 6 数据行；渲染 `<tr>` 13）。无竞品截图、无 AI 假游戏画面
- related（块状数组 6 个，均存在）：`controller-casting-keybind-fix-guide` / `combo-system-guide` / `inscriptions-guide` / `artifacts-guide` / `staff-build-guide` / `builds-guide`
- 正文站内链接 6 个落点：`inscriptions-guide`、`controller-casting-keybind-fix-guide`、`combo-system-guide`、`staff-build-guide`、`artifacts-guide`、`builds-guide`
- 未改任何既有页

## 3. 来源清单（frontmatter `sources` 20 条 = Official 10 + Community 9 + Editorial 1）

| 层级 | 标题 | URL | 日期 |
|---|---|---|---|
| Official | Combo System Public Beta Announcement | https://store.steampowered.com/news/app/2436940/view/1811772772443871 | 2025-10-01（2027-01-01 读） |
| Official | 1.0.26 Update | https://store.steampowered.com/news/app/2436940/view/1840944183776721 | 2026-08-13 |
| Official | 0.12.0 Update | https://store.steampowered.com/news/app/2436940/view/1832700592786134 | 2026-05-13 |
| Official | 1.0.31 Update | https://store.steampowered.com/news/app/2436940/view/1843481262692576 | 2026-09-10 |
| Official | 1.1.0 Beta Update | https://store.steampowered.com/news/app/2436940/view/1847920302234739 | 2026-10-29 |
| Official | 0.7.43 Update | https://store.steampowered.com/news/app/2436940/view/1803527891669095 | 2025-07-01 |
| Official | 0.11.5 Update: Training Grounds | https://store.steampowered.com/news/app/2436940/view/1828894815560280 | 2026-04-03 |
| Official | 0.10.15 Update | https://store.steampowered.com/news/app/2436940/view/1824459501606666 | 2026-02-12 |
| Official | 0.8.13 Update | https://store.steampowered.com/news/app/2436940/view/1811138915349058 | 2025-09-17 |
| Official | 0.11.0 Update | https://store.steampowered.com/news/app/2436940/view/1827626365768135 | 2026-03-25 |
| Community | Steam Discussion — `Grimoire Tutorial blocked by items`（Bug Reports） | https://steamcommunity.com/app/2436940/discussions/1/562549249178547697/ | OP 2026-12-04（Steam 显示 3 Dec，PST）；0 回复 |
| Community | `What is the grimoire actually?` | https://steamcommunity.com/app/2436940/discussions/0/591813130434174755/ | OP 2026-08-19 |
| Community | `How to get spells` | https://steamcommunity.com/app/2436940/discussions/0/596271495257291008/ | OP 2025-04-06（Steam local；04-07 UTC） |
| Community | `can someone explain the magic system?` | https://steamcommunity.com/app/2436940/discussions/0/592937127158951187/ | OP 2026-07-31 |
| Community | `Offensive spell casting needs a rework. A couple ideas` | https://steamcommunity.com/app/2436940/discussions/0/599663989456618082/ | OP 2025-09-21；回复至 2026-02-13 |
| Community | `grimoire? not sure what this means?` | https://steamcommunity.com/app/2436940/discussions/0/592937127158988278/ | OP 2026-07-31 |
| Community | `Is mage setup weak or I'm not playing it right?` | https://steamcommunity.com/app/2436940/discussions/0/592938720043467608/ | OP 2026-08-18；12 回复 |
| Community | `Spirit Staff with grimoire buffs?` | https://steamcommunity.com/app/2436940/discussions/0/565919666444326966/ | OP 2026-09-13 |
| Community | `how does meditation book work i thought it autocasted spells?` | https://steamcommunity.com/app/2436940/discussions/0/596284150003073742/ | OP 2025-08-25 |
| Editorial | Grimoire flow chart and the unlock/cast summary table | https://sephiriawiki.vercel.app/guides/grimoire-spellbook-guide | 2027-01-01 |

- 10 个 Official URL 在 2027-01-01 用 `curl --resolve store.steampowered.com:443:<ip>` 实测 200（个别 IP 首次 000，换 IP 重试 200）；Community 9 个帖页面均 200 且抓到正文。
- 正文引号内文本逐条对抓取的讨论页 HTML / News API 文本核验（HTML unescape + 去标签后 `in` 判断），全部命中（0 miss）。
- 官方/社区区分：[Official] 标在公告引文后；[Community, Steam thread, ...] 标在玩家回复后；`Unlock Artifact 节点解锁`（社区口径，官方无直述）明确写成「Players asking ... get the same answer」；「无官方 spell 全表」写在正文。

## 4. 验证结果

| 项 | 命令 | 结果 |
|---|---|---|
| 准入 | `node scripts/expansion-targets.mjs --verify sephiriawiki` | ✅ exit 0（PV30=1262 状态=加码） |
| lint | `node scripts/lint-guides.mjs sephiriawiki --changed` | ✅ exit 0（新页 0 ERROR / 0 WARN） |
| 模板残留 | `node scripts/check-site-residue.mjs sephiriawiki` | ✅ `✓ sephiriawiki 无模板残留`，exit 0 |
| seo-check（本地） | `node scripts/seo-check.mjs --site sephiriawiki` | ✅ exit 0，ERROR 0 / WARN 92（均存量，新页无 WARN） |
| 构建 | `cd sephiriawiki && pnpm build` | ✅ exit 0，**69/69** 静态页（含 `/guides/grimoire-spellbook-guide`；上次 68） |
| 本地渲染 | `.next/server/app/guides/grimoire-spellbook-guide.html` | H1=1 / H2=8 / table=2 / tr=12（首次构建时）→ 加 Lake 行后 13 / SVG 引用 2 / `container-` 2 / title、desc(149)、canonical 正确 |
| 部署（首次） | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh sephiriawiki` | ✅ exit 0；`sephiriawiki-ciyi8wby6-zhaoq0103s-projects.vercel.app`（dpl_EPSArSBErecYWmxuDhnEqtLVwjwB）；脚本内 `vercel inspect` 3 次取不到 alias（「未知」）→ 手工 `vercel inspect sephiriawiki.vercel.app` 确认 alias 指向本次部署；`logs/deploy-log.jsonl` 写 1 行（04:18:31 ok） |
| 部署（修订后，最终） | 同上 | ✅ exit 0；`sephiriawiki-eik5ohsji-zhaoq0103s-projects.vercel.app`（dpl_ELACSwzi7TbyRCSTMCfL4D3x6WhL，Ready，created 04:22:44）；手工 `vercel inspect sephiriawiki.vercel.app` → 指向 eik5ohsji；`logs/deploy-log.jsonl` 04:23:26 ok |
| 部署（引文修订后，最终） | 同上 | ✅ exit 0；`sephiriawiki-ntd664rmr-zhaoq0103s-projects.vercel.app`（dpl_H5DoXwnttcgWZLZzo3Km2PJRaEmG，Ready，created 04:25:10）；手工 `vercel inspect sephiriawiki.vercel.app` → 指向 ntd664rmr；`logs/deploy-log.jsonl` 04:25:49 ok |
| 线上验证（页面） | `curl --resolve sephiriawiki.vercel.app:443:216.198.79.195 … /guides/grimoire-spellbook-guide` | ✅ HTTP 200（82,838 bytes）；H1=1；H2=8；table=2；tr=13；SVG 引用 2；广告容器 `container-` 2；title = `Sephiria Grimoire Guide: What It Is and How to Unlock Spells · Sephiria Wiki`；desc 149；canonical 自指；引文命中（`all items that are #grimoires are active item spell books` / `Unlock Artifact` / `Cast stance input` / `Grimoire Damage per 5/4/3/2/1` / `Lake combo` / `build 3 lake for mana and regen` / `Magic quick slots can now be expanded up to 8 slots.`） |
| 线上验证（SVG） | `curl --resolve … /images/grimoire-guide-flow.svg` | ✅ HTTP 200 `image/svg+xml` 5,818 bytes，与本地 `cmp` 一致 |
| 线上验证（sitemap / /guides） | curl | ✅ `sitemap.xml` 64 条 `<loc>` 含 `/guides/grimoire-spellbook-guide`；`/guides` HTTP 200 列出新页 |
| seo-check（线上，最终） | `node scripts/seo-check.mjs --site sephiriawiki --live --report logs/seo-fix-sephiriawiki.md` | ✅ exit 0，ERROR 0 / WARN 103（均存量；report 里新页 0 条） |
| 广告位（线上，最终） | `node scripts/check-ad-slots.mjs sephiriawiki --live` | ✅ exit 0（通过 1 / 失败 0） |

## 5. QA（quick，仅新页）

- 详细见 `logs/qa-sephiriawiki-quick.md`：✅ PASS（0 🔴 阻断 / 0 🟡 警告）。
- 虚构检测：全部具名系统/物品/机制（grimoire、spellbook、Destiny Inscription、Unlock Artifact、Academy、Lake、Prismatic Magic Wand、Magic Wound、Grimoire Damage/Haste、Subspace Shop、Comprehensive Training Grounds、Meditation Book）在 2027-01-01 抓取的 News API 或 Steam 讨论页原文中命中；无编造。
- 一致性：与 `combo-system-guide`（Academy/ Lake 定义）、`inscriptions-guide`（Destiny Inscription）、`staff-build-guide`（Staff）、`controller-casting-keybind-fix-guide`（1.0.26 手柄施法）不矛盾。
- 诚实标注：社区口径标 [Community]，官方引文标 [Official]；「无官方 spell 全表」明写。

## 6. 备注 / 待主 Agent 处理

- **未提交**（按任务要求由主 Agent 统一 commit）：`sephiriawiki/content/guides/grimoire-spellbook-guide.md`（新）、`sephiriawiki/public/images/grimoire-guide-flow.svg`（新）、`logs/expand-sephiriawiki-2027-01-01-0400.md`（本文件）、`logs/qa-sephiriawiki-quick.md`（新）。
- 工具改动了工作区里其它文件，**未提交**：`logs/seo-fix-sephiriawiki.md`（`--report` 重写）、`logs/deploy-log.jsonl`（部署脚本追加 3 行 sephiriawiki，另有并行站点的行）、`.next/` 构建产物。
- 网络：steamcommunity.com 直连可达但搜索接口会 429 限流（`/?q=` 连续打会限流，需 sleep 后再打）；`api.steampowered.com` News API 本机默认 IPv4 偶发超时，用 `--resolve 23.193.170.72` 成功（count=200 → 114 条全量）；`store.steampowered.com` 解析到 23.193.226.117 时有时 000，换 IP 重试 200；`store.steampowered.com/appreviews/...` 被 302 回首页（未用）；Reddit r/Sephiria 403（未用）。
- 本轮抓取原件在 `/tmp/seph-20270101/`（仓库外临时目录，未删）。
- 未触碰：其他站点、`lib/seo-config.ts`、`lib/adsterra-zones.ts`、`dashboard/lib/sites.ts`、广告组件、`keyword-results/*`、`logs/daily-scan-*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`；未改任何既有攻略页；未 git commit / push。
