# 扩充记录 — godzillameleewiki（2027-01-01 21:00 轮）

> 任务：反馈驱动 +1 篇（完成本日 04:00 轮已建 `mechagodzilla-sighting-hidden-treasure-guide` 之后的第 2 篇）
> 站点：`godzillameleewiki`（Godzilla: Destroy All Monsters Melee Remastered，host: godzillameleewiki.vercel.app，Steam appid 4251460）
> 结果：built（新增 1 页；站点 28 → 29 篇）
> 前置：`node scripts/expansion-targets.mjs --verify godzillameleewiki` → `✅ godzillameleewiki 在本轮可扩清单内：PV30=1629 状态=加码`（exit 0）

## 1. 选题依据（真实玩家反馈）

**所选问题**：**「Orga 的 Paralyzing Goo（stun goo / stun orb）怎么打：为什么玩家说它挡不住、被打中就被抓一套、12-21 更新后还强不强、拿什么怪反制」**

- **高频 + 具体（Steam 讨论区，appid 4251460，2027-01-01 抓取）**：
  - 11-04 「Orga feels kinda overpowered」（3 回复）：「Long range melee moves and unblockable small blast that stuns. Orga is very overpowered.」；回复「the poison goop alone makes Orga the strongest monster in the game」。
  - 11-05 「Orga downsides」（10 回复）：「That stun orb is so overpowered. It can't even be blocked.」「straight up stunned 4 sec even if you block it」。
  - 11-05 「How likely will they balance the characters?」（13 回复）：「You cant block his stun either … 6-7 grab combos you for about 200 of your HP with no escape」。
  - 11-19 「orga bums (petition to nerf orga to the ground please)」（9 回复）：「keep coming across these bums that just no life orga n stun lock me what do i do」；反制回复：「The trick to fighting Orga is to bait out the goo shot, it takes almost his full energy bar…」「Orga is a grappler by design so pick a monster with better movement speed…」。
  - 11-26 「Stun locking in online pvp is annoying」（2 回复）。
  - 12-21 「What do you guys think of the new balancing update?」（12 回复）：「don't mind that much Orga always being one of the strongest monsters even after the goo nerf」。
  - 12-14 「Make Changes or Kill the Game」请求把 Orga 的 spit stun 「reduced from 7 seconds to about 3」。
- **站内未覆盖**：29 篇里只听过 Orga 的名字（`all-characters-guide`、`tier-list-guide`、`beginner-guide` 的 Stun 表一行、`december-21-update-patch-notes` 的 Orga 清单、`online-pvp-balance-guide` 一句 Orga 被削弱）。**没有**任何一篇回答「能不能挡 / 怎么反制 / 12-21 之后强弱 / 挨了怎么办」。全站 grep `goo` 命中 4 处，均无专页。
- **多源互证**：6 个独立 Steam 讨论帖（11-04、11-05 ×2、11-19、11-26、12-21）+ 官方 12-21 补丁说明（Orga 条目）+ 官方 PlayStation Blog fighter guide（Orga 描述：best grappler、goo 高耗能、slow）。
- **有官方可锚定**：12-21 patch notes 的 Orga 三条（Paralyzing Goo range/reaction level/stun duration reduced；grab frames slightly reduced；Fierce throw damage fixed），以及「Rage Attacks now unblockable」「blocking reduce explosive damage 75%」。
- **剔除的其它候选**：MKG 盾（`december-21-update-patch-notes` 已覆盖）、Anguirus parry（`achievements-guide` 有 Stop Hitting Yourself 记录，但无专页，属次选）、「Crossplay」（`online-multiplayer-guide` 已覆盖）、「Steam Deck 性能」（属新站建设类，不是反馈驱动）。

## 2. 新页规格

- 文件：`godzillameleewiki/content/guides/orga-paralyzing-goo-stun-counter-guide.md`
- title（54 字符）：`Godzilla Melee Remastered: How to Beat Orga's Stun Goo`
- description（158 字符）：`Orga's Paralyzing Goo stuns through block and grabs follow. Steam players explain how to bait and punish the goo shot, and what the December 21 patch changed.`
- 字数（lint 口径字母/词）：**1,496**（目标 800–1,500）；首段 **58 词**（40–60）
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 8
- 非文字元素：**原创 SVG** `public/images/godzilla-orga-goo-counter-loop.svg`（1200×760，英文，`<title>`/`<desc>`，`xmllint --noout` OK，0 CJK，8,940 bytes，Chrome headless `getBBox` 量测 53 个 text 无溢出）+ **3 张数据表**（表 1「What players report」头+5 数据行；表 2「Step / What to do / Why it works」头+5 数据行；表 3「Confirmed vs. Reported」头+9 数据行）
- related（块状数组，6 个均存在）：`online-pvp-balance-guide` / `tier-list-guide` / `december-21-update-patch-notes` / `controls-guide` / `combat-mechanics-guide` / `all-characters-guide`
- 正文站内链接：6 处 / 6 个落点（均存在）
- 未改任何既有页

## 3. 来源清单（frontmatter `sources` 10 条 = Official 3 + Community 6 + Editorial 1）

- **Official ×3**：Steam 12-21 公告「First Major Update - Patch Notes for December 21, 2026」（`steamcommunity.com/games/4251460/announcements/detail/435323919973484259`，2027-01-01 经 Steam News API 重拉）；PlayStation Blog fighter guide（2027-01-01 抓取）；Steam 商店 appdetails（2027-01-01 直抓，cc=us, l=english）。
- **Community ×6**：Steam 11-04「Orga feels kinda overpowered」、11-05「Orga downsides」、11-05「How likely will they balance the characters?」、11-19「orga bums (petition to nerf orga to the ground please)」、11-26「Stun locking in online pvp is annoying」、12-21「What do you guys think of the new balancing update?」。
- **Editorial ×1**：汇总、步骤表、Confirmed vs. Reported 表、SVG 与 FAQ 综合。
- **引文核对**：本地抓取原件（6 个讨论帖 html、ps-blog.html、news.json、appdetails.json）逐条检索：正文全部双引号片段命中（唯一 2 段非逐字：「How likely will they balance…」已改成完整标题「How likely will they balance the characters?」；「poke him down」已改成原文「poking him down」）。sources 内 `text:` 引文均来自抓取原文；PS Blog 的引文按原文保留（含 `…` 与 `hasn't`）。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| 前置 verify | `node scripts/expansion-targets.mjs --verify godzillameleewiki` | ✅ exit 0，`PV30=1629 状态=加码` |
| lint | `node scripts/lint-guides.mjs godzillameleewiki` | ✅ exit 0，0 ERROR / 15 WARN（全部为既有 15 篇无 H1 的存量 WARN，新页 0 WARN） |
| 模板残留 | `node scripts/check-site-residue.mjs godzillameleewiki` | ✅ `✓ godzillameleewiki 无模板残留`，exit 0 |
| 本地 seo-check | `node scripts/seo-check.mjs --site godzillameleewiki` | ✅ exit 0，ERROR 0 / WARN 1（S-CANONICAL-STATIC 存量） |
| 线上 seo-check | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` | ✅ exit 0，ERROR 0 / WARN 9（均存量；新页 0 条 ERROR / 0 条 WARN） |
| 线上 ad-slots | `node scripts/check-ad-slots.mjs godzillameleewiki --live` | ✅ exit 0，`共 1 站，通过 1，失败 0` |
| 本地 build | `cd godzillameleewiki && pnpm build` | ✅ exit 0，42 个静态页，含 `/guides/orga-paralyzing-goo-stun-counter-guide`；`.next/server/app/guides/orga-paralyzing-goo-stun-counter-guide.html`（78,373 bytes），h1=1、h2=8、table=3、`container-` 2、SVG 引用 2 |
| 部署 | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh godzillameleewiki` | ✅ exit 0，新部署 `godzillameleewiki-pfn2iiz0x-zhaoq0103s-projects.vercel.app`；脚本内 `vercel inspect` 3 次取不到 alias → 随后手工 `vercel inspect godzillameleewiki.vercel.app` 确认 Aliases 含 `godzillameleewiki.vercel.app` 且指向本次部署（created 21:15:13） |
| 线上新页 | `dig +short @1.1.1.1 godzillameleewiki.vercel.app` → 216.198.79.3 / 216.198.79.131；`curl --resolve … /guides/orga-paralyzing-goo-stun-counter-guide` | ✅ HTTP 200（79,316 bytes）；`<title>` = `Godzilla Melee Remastered: How to Beat Orga's Stun Goo · Godzilla: Destroy All Monsters Melee Remastered Wiki`；H1=1；H2=8；table=3；tr=22；SVG 引用 2；`container-` 2；canonical 指向自身；正文含 `Paralyzing Goo` |
| 线上 SVG | `/images/godzilla-orga-goo-counter-loop.svg` | ✅ HTTP 200，`image/svg+xml`，8,940 bytes，与本地 `cmp` 一致 |
| sitemap | `/sitemap.xml` | ✅ HTTP 200，37 条 `<loc>`，含 `/guides/orga-paralyzing-goo-stun-counter-guide` |
| /guides 列表 | `/guides` | ✅ HTTP 200，含 `orga-paralyzing-goo-stun-counter-guide` |
| 首页 / 未知路径 | `/`、`/guides/zzz-not-exist-xyz` | ✅ 200 / 404（无软 404） |
| SVG 文本量测 | Chrome headless `getBBox`（53 个 text） | ✅ 0 溢出 / 无越界 |

## 5. QA（quick，仅新页）

- **虚构检测**：本页用到的游戏特有名词 —— `Orga`、`Paralyzing Goo`、`Mecha-King Ghidorah`、`Gigan`、`Godzilla`、`Mechas`、`zoners` —— 均在 2027-01-01 抓取原文（Steam 讨论帖 / PS Blog / patch notes）中出现。没有编造武器/模式/角色名；「Orga stun 不可挡」明确标 `[Community]` + 「No official text says whether the Goo can be blocked」+ Confirmed vs. Reported 表标 player-reported；没有编造官方确认或开发者回复。无 🔴。
- **一致性**：与 `december-21-update-patch-notes`（Orga Paralyzing Goo range/reaction/stun duration reduced；grab frames slightly reduced；Fierce throw damage fixed；Rage Attacks now unblockable）一致；与 `online-pvp-balance-guide`（12-21 不是平衡补丁、Orga 被削弱）一致；与 `tier-list-guide`/`all-characters-guide`（Orga 是 best grappler、goo 高耗能）一致；与 `controls-guide`（block stops most highs）一致。
- **诚实标注**：所有玩家引文均标 `[Community]`；stun 时长没写死（「The exact stun length is not confirmed [Unconfirmed]」）；「block 之后仍被 stun 4 秒」是单一玩家报告（表中写 Single player report）；「blocking works against the Goo after December 21」写 Not announced。
- **模板残留**：`check-site-residue` exit 0；无 TODO/FIXME/TBD/lorem；无 CJK；related 为块状数组；无其他游戏名。
- **结论：PASS**（0 ERROR、无虚构、无模板残留、无 CJK）。

## 6. 备注

- 本次新增工作区文件：`godzillameleewiki/content/guides/orga-paralyzing-goo-stun-counter-guide.md`（新）、`godzillameleewiki/public/images/godzilla-orga-goo-counter-loop.svg`（新）、`logs/expand-godzillameleewiki-2027-01-01.md`（本文件）。
- 工具顺带改动：`logs/deploy-log.jsonl`（新增 1 行 `status:"ok"`）、`logs/seo-fix-godzillameleewiki.md`（由 `--report` 重写，ERROR 0 / WARN 9）。
- **未触碰**：其他站点、`lib/seo-config.ts`、`lib/adsterra-zones.ts`、`keyword-results/`、`CANDIDATE-POOL.md`、既有攻略页。
- **未 git commit / push**（本轮只产文件；按任务要求，主 Agent 统一提交）。
- 网络：steamcommunity.com 经 `--resolve 23.220.64.217`（直接）可达（搜索接口 429 限流，等 20s + `--compressed` 后恢复）；Steam News API 经 `--resolve 23.44.5.16` 可达；godzilladestroyallmonsters.wiki、godzillamelee.wiki 直连 200；Reddit 403（未用）。
- 部署网络：`api.vercel.com` 本机解析到 76.76.21.21 不可用，用 `/tmp/vercel-dns-patch.cjs`（指向 76.76.21.61）后 `vercel whoami` / `inspect` 正常；`deploy-wiki-site.sh` 在 `set -euo pipefail` 下 `vercel inspect` 3 次取不到 alias 只告警不阻断（与上一轮一致），手工 inspect 已确认 alias 指向本次部署。
- 本轮抓取原件在 `/tmp/godz-20270101-b/` 与 `/tmp/godz-20270101/`（仓库外临时目录，未删）。
