# 扩充记录 — godzillameleewiki（2026-12-24）

> 任务编号：EXPAND-2026-12-24-godzillameleewiki（21:00 round）
> 站点：`godzillameleewiki`（Godzilla: Destroy All Monsters Melee Remastered，怪兽格斗；host: godzillameleewiki.vercel.app，Steam appid 4251460）
> 结果：built（新增 1 页）

## 1. 选题依据（complaint-driven，先跑）

2026-12-24 抓取 Steam 讨论区（General / Bug Reporting 分页列表 + 帖内正文 + 讨论搜索）、Steam 官方源与 Steam 社区指南：

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — 「" Win 1 v 1 matches with Gigan"」（General） | Community | https://steamcommunity.com/app/4251460/discussions/0/415058161127508259/ | 12-22 发帖（6 回复，至 12-23）；12-24 抓取 | 12-21 更新后新帖：OP 标题「Win 1 v 1 matches with Gigan」、正文 `*Online is dead*`；回复：`any match counts as a 1v1 as long as it is one monster vs another monster, does not have to be online`（12-22）；`Its best to run a destruction match for the Megalon or Gigan thing make sure that its offline and single player for fastest clear times get your 10 runs and done.`（12-22）；OP 追问 `well i tried doing other modes and it never went up....im guessing its bugged`（12-22）；`I played Custom, chose Gigan and an enemy 1v1. You have to beat them twice as usual and only counts as one, but it counts. I t worked for me!`（12-23）；`Don’t single player matches in custom match count? I unlocked a “finish 1v1 matches of Gaigen vs Megalon” entirely offline`（12-23）；无开发者回复 |
| Steam 社区指南 — 「Guía de desbloqueo de TODOS los Monstruos / All Monsters Unlock Requirements」 | Community | https://steamcommunity.com/sharedfiles/filedetails/?id=3849345998 | 12-01 发帖；12-24 抓取 | 双语（西/英）解锁指南。Orga 三项：`Complete the "Alien Investigations" research for 25,000 research points` / `Win 12 1v1 fights as Megalon and Gigan (6 with each)` / `Complete the "Doppleganger Research" for 20,000 research points`（西语 `Gana 12 peleas 1 vs 1 como Megalon y Gigan (6 con cada uno)`） |
| Steam 社区指南 — 「100% гайд по достижениям」（DEMIKS） | Community | https://steamcommunity.com/sharedfiles/filedetails/?id=3842264288 | 11-19 发帖 / 11-29 更新；12-24 抓取 | `отыграть бой за Гайгана и Мегалона 12 раз`、`Нужно обязательно сыграть за обоих по 6 раз!`（12 局、各 6 局） |
| Steam 讨论 — 「holy crap this game dropped like a fly....」 | Community | https://steamcommunity.com/app/4251460/discussions/0/563675782653703957/ | 12-08 发帖（14 回复至 12-24）；12-24 抓取 | `most people would stay if online mode got improvements, because currently its terrible.`（12-08）；`Online PVP was never the focus and the devs shouldn't be balancing characters around online sweatlords.`（12-22） |
| Steam 讨论 — 「It was easier to unlock the monsters in the OG」 | Community | https://steamcommunity.com/app/4251460/discussions/0/415057973179721934/ | 12-20 发帖；12-24 抓取 | OP：`Can't believe what a tedious time waste it's been to get all the monsters in the remaster.`；回复：`what do you mean? all you have to do is play the game?` |
| Steam 讨论 — 「What do you guys think of the new balancing update?」 | Community | https://steamcommunity.com/app/4251460/discussions/0/415058161127441508/ | 12-21 发帖（8 回复至 12-23）；12-24 抓取 | OP：`Personally I like that they made unlocking characters easier and nerfed Orga.`；12-23 回复：`It reset my progress on Showa MG and honestly that killed my interest in continuing to grind the tedious crap they make you do to unlock characters.` |
| Steam 公告 — 「First Major Update - Patch Notes for December 21, 2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/435323919973484259 | 12-21 发布；12-24 经 Steam News API 全文复核 | `Completion requirements for several rumors reduced.` / `Unlock requirements for character rumors significantly reduced.`（headline）/ `Survival rumors now complete even if you exit the game before finishing.` / `Character unlock requirements list now scrolls.`；未给逐条 Rumor 数值 |
| Steam 公告 — 「Hotfix - December 22, 2026」 | Official | https://steamcommunity.com/games/4251460/announcements/detail/1852363463753368 | 12-22 发布；12-24 经 Steam News API 复核 | 仅 `Fixed an issue with rebinding controls for arrow keys`，未提 Rumor |
| Steam 商店页 appdetails | Official | https://store.steampowered.com/app/4251460/ | 12-24 访问 | `an improved unlock system, so you can unlock monsters, locations, and gallery items in any order you choose.`；未列逐条 Rumor 条件 |

**所选问题**：**「Godzilla Melee Remastered 的『Win 1 v 1 matches with Gigan』解锁 Rumor（Orga 链）要打几局、哪几个怪、在线算不算、为什么卡住」** —— 12-21 更新后新帖、12-23 仍有回复；两条独立 Steam 社区指南均写「12 局 / 各 6 局」（Gigan + Megalon）。

**查重**（站内 17 篇）：
- `unlock-all-monsters-guide`（11-11）只在 Orga 一行写「Alien Investigations and Doppelganger Research, starters at level 7+, plus eight 1v1 wins as Gigan or Megalon」，未给 12 局 / 各 6 局，未讲在线 vs 离线、Custom 1v1、两回合只算一次、12-21 变动。
- `achievements-guide`（12-20）只写 "The Alien Double"（另一个成就），与 1v1 Rumor 不同。
- `stages-guide`（12-16）只写 Beyond the Boundary 的 Melee（不吃 1v1）。
- `december-21-update-patch-notes`（12-22）只在「Are Unlocks Really Faster」节泛讲 rumor 要求降低，未提这条 Rumor。
- 全站 grep `1v1` / `Win 1 v 1` / `Doppleganger`：无专页。**结论：新页 `gigan-megalon-1v1-rumor-guide`，与 `unlock-all-monsters-guide` 分工（总览 vs 单条 Rumor 走查）并回链。**

## 2. 新页规格

- 文件：`godzillameleewiki/content/guides/gigan-megalon-1v1-rumor-guide.md`
- title（58 字符）：`Godzilla Melee Remastered: Gigan & Megalon 1v1 Rumor Guide`
- description（154 字符）：`Stuck on the Orga unlock Rumor that wants 1v1 wins as Gigan and Megalon? What the requirement reads like, why custom 1v1 counts, and how players clear it.`
- 字数：lint 口径字母词 **1,465**（800–1,500 内，0 length WARN）；首段 **56 词**（40–60）。
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 9 / H3 0，无跳级。
- 非文字元素：原创 SVG `public/images/godzilla-gigan-1v1-rumor-flow.svg`（1200×560，英文，`<title>`/`<desc>`，0 CJK，xmllint OK）+ 3 张数据表（4 行 / 5 行 / 7 行数据，带来源；表头 + 19 `<tr>`）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，6 个均存在）：`unlock-all-monsters-guide` / `achievements-guide` / `december-21-update-patch-notes` / `beginner-guide` / `all-characters-guide` / `tier-list-guide`
- 正文站内链接：9 处 / 6 个落点（`unlock-all-monsters-guide` ×3、`december-21-update-patch-notes` ×2、`achievements-guide`、`beginner-guide`、`stages-guide`、`tier-list-guide`，均存在）
- 未改任何既有页（本轮无 related 回填）

## 3. 来源清单（frontmatter `sources` 10 条 = Official 3 + Community 6 + Editorial 1）

- **Official ×3**：12-21 公告（Steam News API 全文）、12-22 hotfix、Steam 商店 appdetails。
- **Community ×6**：4 条 Steam 讨论帖（0/415058161127508259、0/563675782653703957、0/415057973179721934、0/415058161127441508）+ 2 条 Steam 社区指南（3849345998、3842264288）。
- **Editorial ×1**：步骤表、confirmed vs reported 表、FAQ 综合。
- **引文核对**：全部引文对 12-24 抓取原件归一化/去标签逐条命中（脚本扫描 FOUND：正文短句 + sources 全文）；未点名玩家 ID；未编造开发者回复。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 可扩校验 | `node scripts/expansion-targets.mjs --verify godzillameleewiki` | ✅ exit 0（PV30=1102 状态=加码） |
| lint（改动页） | `node scripts/lint-guides.mjs godzillameleewiki --changed` | ✅ exit 0，0 ERROR / 0 WARN |
| 模板残留 | `node scripts/check-site-residue.mjs godzillameleewiki` | ✅ exit 0，无模板残留 |
| seo-check（本地） | `node scripts/seo-check.mjs --site godzillameleewiki` | ✅ exit 0，ERROR 0 / WARN 1（存量 S-CANONICAL-STATIC） |
| 广告位（render） | `node scripts/check-ad-slots.mjs godzillameleewiki` | ✅ exit 0，通过 1/1 |
| 构建 | `cd godzillameleewiki && pnpm build` | ✅ exit 0（31/31 static pages，`/guides/gigan-megalon-1v1-rumor-guide` 已生成；H1=1、H2=9、tr=19、SVG 引用 2、ad container 1） |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh godzillameleewiki` | ✅ exit 0（首次 `Not authorized` → `vercel whoami` 刷新会话后自动重试成功；`rootDirectory PATCH 失败（token 过期？）— 忽略`；`vercel inspect` 3 次取不到 alias，按内容级验证补证）；新部署 `https://godzillameleewiki-ezgfcu81e-zhaoq0103s-projects.vercel.app` |
| deploy-log | `logs/deploy-log.jsonl` 末行 | `{"ts":"2026-12-24T21:15:22+0800","site":"godzillameleewiki","commit":"0e91d243","status":"ok","url":"https://godzillameleewiki.vercel.app"}` |
| 线上验证（新页） | `dig +short @1.1.1.1 godzillameleewiki.vercel.app`（216.198.79.131 / 64.29.17.131）+ `curl --resolve godzillameleewiki.vercel.app:443:216.198.79.131 https://godzillameleewiki.vercel.app/guides/gigan-megalon-1v1-rumor-guide` | ✅ HTTP 200（78,361 bytes）；`<title>` 含新标题；description 命中；H1=1；H2=9；`<tr>`=19；SVG 引用 2；`Figure` ×2；命中 `Win 12 1v1 fights as Megalon and Gigan`、`does not have to be online`；广告容器 1 |
| 线上验证（SVG） | 同上抓 `/images/godzilla-gigan-1v1-rumor-flow.svg` | ✅ HTTP 200，`content_type: image/svg+xml`，7,874 bytes |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，26 条 URL（前值 25 +1）含新 slug |
| /guides 列表 | 生产域 `/guides` | ✅ HTTP 200，列出 `/guides/gigan-megalon-1v1-rumor-guide` |
| 首页 | 生产域 `/` | ✅ HTTP 200 |
| seo-check（线上） | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` | ✅ exit 0，ERROR 0 / WARN 9（均存量：L-CANONICAL×4、L-TITLE-LEN×3、S-CANONICAL-STATIC×1、L-DESC-LEN×1；报告内无新页条目）；无结构层 ERROR |
| 广告位（线上） | `node scripts/check-ad-slots.mjs godzillameleewiki --live` | ✅ exit 0，通过 1/1 |
| QA quick | `logs/qa-expand-godzillameleewiki-2026-12-24.md` | ✅ PASS |

## 5. 备注 / 需主 Agent 或人工处理

- **待主 Agent 提交**（本轮未 git add / commit / push）：`godzillameleewiki/content/guides/gigan-megalon-1v1-rumor-guide.md`（新）、`godzillameleewiki/public/images/godzilla-gigan-1v1-rumor-flow.svg`（新，建议 `git add -f`，public/ 规则）、`logs/expand-godzillameleewiki-2026-12-24.md`、`logs/qa-expand-godzillameleewiki-2026-12-24.md`、`logs/seo-fix-godzillameleewiki.md`（脚本 `--report` 覆盖生成）、`logs/deploy-log.jsonl`（部署脚本自动追加 1 行）。
- **未发现结构层 ERROR**；`logs/seo-fix-godzillameleewiki.md` 头部日期为脚本输出的 2026-12-24，ERROR 0 / WARN 9。
- **网络限制**：Reddit 403 不可达，无 Reddit 来源；`store.steampowered.com/appreviews` 本轮 curl 超时（exit 28），未用；Steam 讨论搜索页可用，用于补证；`store.steampowered.com/news/app/4251460/view/435323919973484258` 返回空，未采用（改用可用的 `steamcommunity.com/games/...` 公告页 + News API）。
- **数据口径提示**：12-21 公告只说「reduced」，未公布逐条数值，页内 12/6 数标为 `[Community]` / `[Unconfirmed]`（pre-Dec-21 baseline）；如后续有人核到更新后的实际数值，可校准。
- **未触碰**：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`；未改任何既有攻略页；未 git add / commit / push。
