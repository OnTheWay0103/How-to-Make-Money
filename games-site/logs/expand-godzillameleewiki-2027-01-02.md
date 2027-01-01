# 扩充记录 — godzillameleewiki（2027-01-02 04:00 轮）

> 任务：反馈驱动 +1 篇（04:00 轮）
> 站点：`godzillameleewiki`（Godzilla: Destroy All Monsters Melee Remastered，host: godzillameleewiki.vercel.app，Steam appid 4251460）
> 结果：built（新增 1 页；站点 29 → 30 篇）
> 前置：`node scripts/expansion-targets.mjs --verify godzillameleewiki` → `✅ godzillameleewiki 在本轮可扩清单内：PV30=1641 状态=加码`（exit 0）

## 1. 选题依据（真实玩家反馈）

**所选问题**：**「被 grab spam（连续抓投）怎么办：Shift 里能不能连按挣脱 grab hold、为什么有人说连按没用、如何提前避免被抓」**

- **高频 + 具体（Steam 讨论区，appid 4251460，2027-01-02 抓取）**：
  - 10-16 「Reduce Grab Spamming」（4 回复）：请求加「grab energy」条；「The game already had a mechanic where after a while your monster would get tired and drop the monster and be left open.」；回复「It's very easy to grab punish in this game」「grabs can be interrupted by like a specific frame attack that comes out quicker and connects」。
  - 11-03 「Gigan grabs」：「its been nothing but Gigan and everyone just teleporting and grabbing over and over again.」。
  - 11-04 「The grab spam is crazy...」（12 回复）：「people with hyper armor with are just walking me down and grabbing me to death」；回复「all of em have grabs regardless, grabbing is a thing」「if you do get grabbed one of the things I wish they made easier to break out of is the grab hold」「Man, I'd forgotten you could button mash out, but it's never worked for me.」「my friend grab spammed me and i use megalon so i just mashed out of it」「what we need is a proper mashing mechanic ... for online, the mash didn't work because of latency.」「Maybe there should be a grab cooldown so players won't spam it」「orgas grabbing is CRAZY, he almost never misses.」。
  - 11-05 「NEEDS TO BE Penalties for Quitting Online Matchesq」（11 回复）：「watching a movie of you kaiju getting stun locked」。
  - 11-26 「Stun locking in online pvp is annoying」：「usually im just getting grabbed over and over till i die」。
  - 12-07 「SO MUCH BS」（5 回复）：「most punches or kicks doesn't connect even with the garbage lock system」。
  - 12-21 「What do you guys think of the new balancing update?」（12 回复）：「don't mind that much Orga always being one of the strongest monsters even after the goo nerf」。
  - 线上负面评价（12-21，balance guide 已引）：「the meta-game revolves around grabbing your opponent」。
- **站内未覆盖**：30 篇里有 grab 输入的机制说明（`beginner-guide` 的 grab/block/strike 三角、`controls-guide`、「`combat-mechanics-guide`」的「Throws beat block, but grab startup loses to strikes」），但**没有任何一篇**回答「grab hold 能不能挣脱 / 怎么防 grab spam / 被连抓怎么办」。`grep -l "grab spam\|mash out\|button mash"` 只有 `beam-clash-guide` 的引文与 `online-multiplayer-guide` 的引文，无专页。
- **多源互证**：6 个独立 Steam 讨论帖（10-16、11-03、11-04、11-05、11-26、12-07）+ 12-21 平衡帖 + 官方 12-21 补丁说明的 Online Bug Fixes（「Online throws behave better...」/「Orga grab effective frames slightly reduced」）+ 官方 PlayStation Blog fighter guide（Orga「best grappler」「too fast for grabs」）。
- **有官方可锚定**：12-21 patch notes 的 Online Bug Fixes 与 Orga 两条（grab frames；「mash-out」只指 Goo stun）；PS Blog 的 Orga 描述。
- **与昨日页区分**：昨日 `orga-paralyzing-goo-stun-counter-guide` 讲 Orga 的远程 stun goo（range / reaction / stun duration 减弱）；本页讲任意怪物的近身 grab hold 挣脱与防 grab spam（可玩性/防连抓），并在正文里显式链接昨日页说明分工。
- **剔除的其它候选**：military toggle（`military-tanks-freeze-guide` 已覆盖）、MKG shield（`december-21-update-patch-notes` 已覆盖）、Kiryu 慢（`online-pvp-balance-guide` 已引）、「no ranked/1v1 only」（`online-pvp-balance-guide` / `online-multiplayer-guide` 已覆盖）、「skippable intros」（`skip-monster-intro-guide` 已覆盖）、「Hidden Treasure achievement」（`achievements-guide` / `sightings-guide` 已覆盖）、「Mecha Kiryu rage 吼」（`rage-attack-locked-guide` 已覆盖）。

## 2. 新页规格

- 文件：`godzillameleewiki/content/guides/godzilla-melee-grab-spam-escape-guide.md`
- title（50 字符）：`Godzilla Melee Remastered: How to Escape Grab Spam`
- description（159 字符）：`Getting grab spammed in Godzilla Melee Remastered? Steam players say you can button-mash out of a grab hold, though some call it unreliable online. What works.`
- 字数（lint 口径字母/词）：**1,495**（目标 800–1,500）；首段 **51 词**（40–60）
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 8
- 非文字元素：**原创 SVG** `public/images/godzilla-grab-spam-escape-flow.svg`（1200×760，英文，`<title>`/`<desc>`，`xmllint --noout` OK，0 CJK，8,909 bytes，Chrome headless `getBBox` 量测 56 个 text 均在画布内、0 溢出）+ **2 张数据表**（表 1「Thread (date) / What players report」头+5 数据行；表 2「Confirmed vs. Reported」头+8 数据行）
- related（块状数组，6 个均存在）：`combat-mechanics-guide` / `controls-guide` / `orga-paralyzing-goo-stun-counter-guide` / `online-pvp-balance-guide` / `beginner-guide` / `all-characters-guide`
- 正文站内链接：7 处 / 6 个落点（`combat-mechanics-guide`、`all-characters-guide`、`tier-list-guide`、`december-21-update-patch-notes`、`online-pvp-balance-guide`、`orga-paralyzing-goo-stun-counter-guide`）
- 未改任何既有页

## 3. 来源清单（frontmatter `sources` 11 条 = Official 3 + Community 7 + Editorial 1）

- **Official ×3**：Steam 12-21 公告「First Major Update - Patch Notes for December 21, 2026」（`steamcommunity.com/games/4251460/announcements/detail/435323919973484259`，2027-01-02 经 Steam News API 重拉）；PlayStation Blog fighter guide（2027-01-02 复核）；Steam 商店 appdetails（2027-01-02 抓，cc=us, l=english）。
- **Community ×7**：Steam 11-04「The grab spam is crazy...」、10-16「Reduce Grab Spamming」、11-03「Gigan grabs」、11-05「NEEDS TO BE Penalties for Quitting Online Matchesq」、12-07「SO MUCH BS」、11-26「Stun locking in online pvp is annoying」、12-21「What do you guys think of the new balancing update?」。
- **Editorial ×1**：汇总、步骤表、Confirmed vs. Reported 表、SVG 与 FAQ 综合。
- **引文核对**：本地抓取原件（6 个讨论帖 html、12-21 patch 公告、news.json、appdetails.json、ps-blog.html）逐条检索：正文 42 段双引号片段全部命中抓取原文（含 11-26 「Stun locking」帖取自上一轮抓取 `/tmp/godz-20270101-b/` 并已复制到本轮 `/tmp/expand-20270102/godz/thread_563674514368714872.html`）；唯一未逐字的片段已在成稿中改为省略号分段（`...`）。sources 内 `text:` 引文均来自抓取原文。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 前置 verify | `node scripts/expansion-targets.mjs --verify godzillameleewiki` | ✅ exit 0，`PV30=1641 状态=加码` |
| lint | `node scripts/lint-guides.mjs godzillameleewiki` | ✅ exit 0，0 ERROR / 15 WARN（均存量；新页 0 WARN） |
| 模板残留 | `node scripts/check-site-residue.mjs godzillameleewiki` | ✅ `✓ godzillameleewiki 无模板残留`，exit 0 |
| 本地 seo-check | `node scripts/seo-check.mjs --site godzillameleewiki` | ✅ exit 0，ERROR 0 / WARN 1（S-CANONICAL-STATIC 存量） |
| 线上 seo-check | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` | ✅ exit 0，ERROR 0 / WARN 9（均存量；新页 0 条 ERROR / 0 条 WARN） |
| 线上 ad-slots | `node scripts/check-ad-slots.mjs godzillameleewiki --live` | ✅ exit 0，`共 1 站，通过 1，失败 0` |
| 本地 build | `cd godzillameleewiki && pnpm install --silent && pnpm build` | ✅ exit 0，静态导出含 `/guides/godzilla-melee-grab-spam-escape-guide`；`.next/server/app/guides/godzilla-melee-grab-spam-escape-guide.html`（76,980 bytes），h1=1、h2=8、table=2、tr=15、`container-` 2、SVG 引用 2 |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh godzillameleewiki` | ✅ exit 0，最终新部署 `godzillameleewiki-ghzawa7d5-zhaoq0103s-projects.vercel.app`；脚本内 `vercel inspect` 3 次取不到 alias → 手工 `vercel inspect godzillameleewiki.vercel.app` 确认 Aliases 含 `godzillameleewiki.vercel.app` 且指向本次部署（created Jan 02 04:15，第二轮为 04:2x） |
| 线上新页 | `dig +short @1.1.1.1 godzillameleewiki.vercel.app` → 216.198.79.67 / 64.29.17.67；`curl --resolve … /guides/godzilla-melee-grab-spam-escape-guide` | ✅ HTTP 200（78,109 bytes）；`<title>` = `Godzilla Melee Remastered: How to Escape Grab Spam · Godzilla: Destroy All Monsters Melee Remastered Wiki`；H1=1；H2=8；table=2；tr=15；SVG 引用 2；`container-` 2；正文含改后文本 `no matter how many times he tries it` |
| 线上 SVG | `/images/godzilla-grab-spam-escape-flow.svg` | ✅ HTTP 200，`image/svg+xml`，8,909 bytes，与本地 `cmp` 一致 |
| sitemap | `/sitemap.xml` | ✅ HTTP 200，38 条 `<loc>`，含 `/guides/godzilla-melee-grab-spam-escape-guide` |
| /guides 列表 | `/guides` | ✅ HTTP 200 |
| 首页 / 未知路径 | `/`、`/guides/zzz-not-exist-xyz` | ✅ 200 / 404（无软 404） |
| SVG 文本量测 | Chrome headless `getBBox`（56 个 text） | ✅ 0 溢出 / 无越界（初稿 1 处超右边界已改短后复测） |

## 5. QA（quick，仅新页）

- **虚构检测**：本页用到的游戏特有名词 —— `Orga`、`Gigan`、`Megalon`、`Ghidorah`、`Mecha-King Ghidorah`、`Paralyzing Goo`、`Rage Attacks`、`burrow grab` —— 均在 2027-01-02 抓取原文（Steam 讨论帖 / patch notes / PS Blog / 既有页）中出现。没有编造武器/模式/角色名；「可以连按挣脱 grab hold」明确标 `[Community]` + 「No official source explains the escape」+ `[Unconfirmed]`；「原版有 grab 超时自动松手」标单玩家记忆 + `[Unconfirmed]`；「在线连按没用」标玩家报告。无 🔴。
- **一致性**：与 `december-21-update-patch-notes`（「Online throws behave better」「Orga grab effective frames slightly reduced」「Rage Attacks now unblockable」「NOT looking at character balance at this time」）一致；与 `online-pvp-balance-guide`（grab-heavy meta、无 ranked）一致；与 `combat-mechanics-guide`（「Throws beat block, but grab startup loses to strikes」）一致；与 `orga-paralyzing-goo-stun-counter-guide` 的分工在正文里写明。
- **诚实标注**：所有玩家引文均标 `[Community]`；抓取件里无官方对 grab escape 的说明已写明；「grab hold 超时」与「mash 在线失效」均标单源/ `[Unconfirmed]`。
- **模板残留**：`check-site-residue` exit 0；无 TODO/FIXME/TBD/lorem；无 CJK；related 为块状数组；无其他游戏名。
- **结论：PASS**（0 ERROR、无虚构、无模板残留、无 CJK）。

## 6. 备注

- 本次新增工作区文件：`godzillameleewiki/content/guides/godzilla-melee-grab-spam-escape-guide.md`（新）、`godzillameleewiki/public/images/godzilla-grab-spam-escape-flow.svg`（新）、`logs/expand-godzillameleewiki-2027-01-02.md`（本文件）。
- 工具顺带改动：`logs/deploy-log.jsonl`（部署脚本写入 2 行 `status:"ok"`：首轮 + 引用修正后重部署）、`logs/seo-fix-godzillameleewiki.md`（由 `--report` 重写，ERROR 0 / WARN 9）。
- **未触碰**：其他站点、`lib/seo-config.ts`、`lib/adsterra-zones.ts`、`keyword-results/`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、既有攻略页。
- **未 git commit / push**（本轮只产文件；按任务要求，主 Agent 统一提交）。
- 网络：steamcommunity.com 本轮先解析到 23.50.45.51，后转 23.193.225.9；搜索接口多次 429（等 20–45s 后部分恢复）；Steam News API 直连可达。部署网络：`api.vercel.com` 用 `/tmp/vercel-dns-patch.cjs` 后 CLI 正常；`deploy-wiki-site.sh` 内 `vercel inspect` 仍 3 次取不到 alias（只告警），手工 inspect 已确认 alias 指向本次部署。
- 本轮抓取原件在 `/tmp/expand-20270102/godz/`（仓库外临时目录，未删）。
