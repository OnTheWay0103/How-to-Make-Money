# QA (quick) — godzillameleewiki — 2026-12-28

## 范围

- 本轮变更：新增 1 篇 `content/guides/online-pvp-balance-guide.md`；新增 1 个原创 SVG `public/images/godzilla-online-pvp-balance-map.svg`；未改任何既有页
- 线上：https://godzillameleewiki.vercel.app/guides/online-pvp-balance-guide
- 构建报告：`logs/expand-godzillameleewiki-2026-12-28.md`

## 结果

**QA: ✅ PASS（1/1 页；0 🔴 阻断 / 0 🟡 警告）**

> 页面内容来自 12-21 官方公告（`NOT looking at character balance at this time` + 在线 throws 修复 + 各角色修复）、12-22 hotfix、商店页（12-16 抓取）与 5 组 Steam 社区来源（4 个讨论帖 + 1 页英文负评），全部逐字核对；非官方内容全部标 `[Community]` / `[Unconfirmed]`；无虚构机制、无编造引文、无编造开发者回复、无点名玩家 ID。

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs godzillameleewiki` → `✓ godzillameleewiki 无模板残留`，exit 0；手写 grep 他站游戏名（SpiritVale / Witchspire / The Mound / Sephiria / DinoBlade / Tears of Metal 等）→ 0 命中；新 md / SVG 均 0 个 CJK 字符；无 `TODO/FIXME/lorem/TBD/placeholder` |
| 虚构检测（具名实体） | ✅ | 游戏特有名词均来自官方公告或玩家原帖：`Mecha-King Ghidorah`、`Destoroyah`、`Orga`、`Kiryu`、`Gigan`、`Rage Attacks`、`Energy Shield`、`Gravity Beam`、`Paralyzing Goo`、`Fierce throw`、`Teleport Assault`、`Hover weapon`、`prone characters`、`unblockable`、`online throws`；未编造 Boss/角色/武器名、未编造开发者回复、未编造发布日期或数值（「delayed 8 frames」「1 energy cell + 1 second」均逐字取自 12-21 公告） |
| 引文逐字核对 | ✅ | 本地抓取原件（30 个讨论帖 html + 12-21/12-22 公告页 + news.json + 负评页）`html.unescape` 后对 frontmatter `sources.text` 与正文双引号引文逐条检索：去重 **75** 段，**FOUND 75 / MISSING 0**（脚本 qa_quotes.py）；关键官方向 `NOT looking at character balance at this time`、`Character Rage Attacks are now unblockable`、`Online throws behave better`、`requires 1 energy cell and 1 second of blocking before activation`、`Was much too high!`、`to match original game` 均命中 ann_1221.html；玩家原句 `there's no sbmm`、`There's no penalty for quitting`、`the most unfair character in the game. You just spam and win.`、`is NOT OP at all`、`Funny how you talk about "Getting good" in a game WITH NO RANK SYSTEM.`、`In the recent update he got a two buffs that doesn't fix his main issues.`、`His tail attack especially is far too slow`、`from my experience the online has been fine until you run into someone hosting the match from the other side of the world`、`The characters are blatantly imbalanced, and the meta-game revolves around grabbing your opponent.`、`1/10 of my hits connecting VS 9/10 of yours` 均命中对应帖 / 负评页 |
| 引文日期/回复数 | ✅ | 'Why nerf Destroyah and Mecha king-Ghidorah?' OP **24 December, 2026 @ 4:04:42 pm PST**，`25` 条评论（抓取时 12-27 末条）；'Kiryu Needs To Be Buffed' OP **26 December 10:12 pm PST**，1 回复 26 Dec 11:12 pm PST；'Is it enjoyable PvP against strangers?' OP **16 December 4:35:53 pm PST**，9 评论到 12-26；'holy crap…' OP 12-08，14 评论到 12-24；'AI DIFFICULTY' OP **6 November, 2026 @ 3:08:16 pm PST**，8 评论；负评页 10 条日期 12-16~12-27。正文写「posted December 24」「25 replies on December 28」「December 16 thread」「December 26」「December 21 negative review」「December 25 reply」「November AI DIFFICULTY thread」→ 与源一致（12-25/12-21 回复日期来自网页 `commentthread_comment_timestamp` title 属性）；负评 12-20/12-21 原文只写 `Posted: 20 December` / `21 December` 无年份 → 正文写「A December 21 negative review」未写年份 |
| 官方数据范围限定 | ✅ | 官方引文全部来自 Steam News API 12-28 复核 + 公告页直抓（`Freeze Tanks no longer freeze` 等 10 条逐字命中）；正文只说「Patch notes and store page list no ranked mode / no skill-based matchmaking / no leaver penalty」= 对这几份源的否定性事实，未扩大到「官方永远不会有」；`Ranked mode` 写 `Not mentioned ... [Unconfirmed] — none found as of 2026-12-28`、`as of December 28, 2026` |
| 内部一致性 | ✅ | 与 `december-21-update-patch-notes`（12-22）一致：Rage 不可格挡、MKG 1 cell + 1 秒、Orga 削弱、Kiryu Hover 伤害提升、Gigan 8 frames、Destoroyah jump punch、`NOT looking at character balance at this time`、12-22 hotfix 仅 arrow keys；与 `online-multiplayer-guide`（12-16）一致：peer-to-peer / host advantage 与 cross-region 延迟；与 `beginner-guide` / `combat-mechanics-guide` 一致：抓投与格挡动词；无与原页矛盾 |
| 来源 | ✅ | 9 条 `sources` = Official 3（12-21 公告、12-22 hotfix、Steam 商店页 12-16 抓取并注明 12-28 未重抓）+ Community 5（4 个讨论帖 + 1 页英文负评）+ Editorial 1；全部 URL + 日期 + 核实文本 |
| 写作规格 | ✅ | title 59 字符（40–60）；description 150 字符（140–160）；md H1 = 1（线上渲染 H1 = 1）；首段 **47** 词（40–60，纯文本切词）；lint 口径 1 篇改动 0 ERROR / 0 WARN；正文 lint 字母词 **1,491**（800–1,500 内）；H2 8 / H3 0，无跳级 |
| 非文字元素 | ✅ | 原创 SVG `public/images/godzilla-online-pvp-balance-map.svg`（1200×720，英文，`<title>`/`<desc>`，0 CJK，xmllint 通过，6,370 bytes，线上 200 `image/svg+xml` 6,370 bytes；Chrome headless 渲染目检：两栏对照 + 三张争议卡 + 底部连接因素条，无溢出/重叠）+ 正文 1 张数据表（6 行含表头 = 5 数据行，线上 `<tr>` ×6）；未用竞品截图或 AI 假游戏画面 |
| 批量痕迹 | ✅ | 单篇新稿，非模板复制；无「同类只换名词」结构 |
| 内部链接与 related | ✅ | related 6 个（`online-multiplayer-guide` / `tier-list-guide` / `december-21-update-patch-notes` / `all-characters-guide` / `combat-mechanics-guide` / `faq-content`）均存在、块状数组（线上 related 区渲染出 7 个站内链接）；正文站内链接 8 处 / 7 个落点均存在（`beginner-guide`、`combat-mechanics-guide`、`online-multiplayer-guide` ×2、`all-characters-guide`、`tier-list-guide`、`december-21-update-patch-notes`、`faq-content`） |
| lint | ✅ | `node scripts/lint-guides.mjs godzillameleewiki --changed` → exit 0，`全部通过 ✅`（1 篇 = 新页）；`--json` → `{"files":1,"errors":[],"warns":[]}`；全站 `node scripts/lint-guides.mjs godzillameleewiki` → exit 0，0 ERROR / 15 WARN（15 条均为存量页缺 markdown H1，新页不在其中） |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs godzillameleewiki --live` → exit 0，`共 1 站，通过 1，失败 0`；新页线上 `id="container-..."` ×1 |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` → **exit 0**，`ERROR 0 / WARN 9`；WARN 分类：`S-CANONICAL-STATIC`×1、`L-CANONICAL`×4、`L-TITLE-LEN`×3、`L-DESC-LEN`×1 —— 全部存量，findings 中 `online-pvp` 相关 0 条；无结构层 ERROR（canonical 与长度按 2026-10-29 决定暂不处理）；随后再跑本地 `node scripts/seo-check.mjs --site godzillameleewiki`（不带 `--report`，不覆盖报告）→ exit 0，ERROR 0 / WARN 1，报告头仍为「模式：本地 + 线上，ERROR 0 / WARN 9」 |
| 线上验证 | ✅ | `dig +short @1.1.1.1 godzillameleewiki.vercel.app \| tail -1` → `216.198.79.131`；`curl --resolve godzillameleewiki.vercel.app:443:216.198.79.131 https://godzillameleewiki.vercel.app/guides/online-pvp-balance-guide` → **HTTP 200**，75,825 bytes；`<h1` 出现 **1** 次（H2 8、`<tr>` 6、table 1、SVG 引用 2）；`<title>` = `Godzilla Melee Remastered: Online PvP Balance & Rank Status · Godzilla: Destroy All Monsters Melee Remastered Wiki`；description 命中；正文含 `NOT looking at character balance`、`ranked mode` |
| sitemap | ✅ | 同 `--resolve` 抓 `/sitemap.xml` → HTTP 200，5,310 bytes，**30** 条 `<loc>`，`online-pvp-balance-guide` 命中 1 次 |
| 线上 SVG | ✅ | 同 `--resolve` 抓 `/images/godzilla-online-pvp-balance-map.svg` → HTTP 200，`image/svg+xml`，6,370 bytes |
| /guides 列表 | ✅ | 同 `--resolve` 抓 `/guides` → HTTP 200，`online-pvp-balance-guide` 命中 1 次；`/` → HTTP 200 |
| deploy-log | ✅ | `logs/deploy-log.jsonl` 末行 `{"ts":"2026-12-28T08:19:59+0800","site":"godzillameleewiki","commit":"591c289e","status":"ok","url":"https://godzillameleewiki.vercel.app"}`；新部署 `https://godzillameleewiki-7aygosct5-zhaoq0103s-projects.vercel.app` |

## 诚实标注

- 「有没有排位/段位」「有没有 SBMM」「有没有掉线惩罚」官方公告、商店页与玩家帖均无直接明文（玩家一句 `there's no sbmm`、`There's no penalty for quitting`，官方未提）→ 表格与 FAQ 写 `Not mentioned ... [Unconfirmed] — none found as of 2026-12-28` / `No official statement exists [Community]`，不写成「官方确认没有」。
- 「谁赖皮」（Destoroyah vs Mecha-King Ghidorah vs Kiryu）全部标 `[Community]`，双方观点并列、不站队；12-24 帖中关于对手作弊/延迟的个人指控写 `one player's impression ... does not prove anything` 并标 `[Unconfirmed]`；未点名任何玩家 ID。
- 「12-21 更新不是平衡补丁」= 官方原话 `NOT looking at character balance at this time` 的限定，正文同时列出该更新对角色招式的实际改动，避免变成「什么都没改」。
- 商店页 source date 已注明「12-16 accessed; 12-28 not re-fetched（store API 超时）」；商店页引文 「Face off against your friends in local co-op or new online multiplayer」 等取自 `online-multiplayer-guide` 的 12-16 抓取原文，未在 12-28 重新核对。
- SVG 图内文案（`"there's no sbmm"`、`"the meta-game revolves around grabbing your opponent"` 等）均与正文/来源逐字一致或为概括，不新增事实。
- 12-26 从 12-24 帖引用过该帖但本页是首次对「平衡/排位/SBMM」做综合；`online-multiplayer-guide` 既有的 12-08 帖 `online population` 段与本页不重复（本页只作背景引用）。

## 已知限制（不阻断）

- 讨论帖与评测为 Steam 社区内容（玩家自述），已在 sources 标 `Community`。
- Reddit 未取得（无 Reddit 来源）；Steam 商店 appdetails 12-28 超时，沿用 12-16 抓取；Steam 评测 API JSON 超时，改用社区评测网页（英文 mostrecent + negative 各 10 条）。
- 未重跑 `pnpm build`（本轮 quick 模式按派单做 infra 复检：lint / seo-check --live / ad-slots --live / 线上 200 / sitemap / SVG；部署脚本自身已做本地 build 门禁）。

## 未处理（按 2026-10-29 决定）

- canonical WARN（S-CANONICAL-STATIC×1、L-CANONICAL×4）、title/description 长度 WARN（L-TITLE-LEN×3、L-DESC-LEN×1）：不处理。
- 全站 lint 的 15 条存量 WARN（存量页缺 markdown H1）：本轮不处理，新页不在其中。
