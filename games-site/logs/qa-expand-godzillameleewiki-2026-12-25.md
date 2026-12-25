# QA (quick) — godzillameleewiki — 2026-12-25

## 范围

- 本轮变更：新增 1 篇 `content/guides/molten-pit-stage-guide.md`；新增 1 个原创 SVG `public/images/godzilla-molten-pit-recovery-flow.svg`；未改任何既有页
- 线上：https://godzillameleewiki.vercel.app/guides/molten-pit-stage-guide
- 构建报告：`logs/expand-godzillameleewiki-2026-12-25.md`

## 结果

**QA: ⚠️ PASS with warnings（1/1 页；0 🔴 阻断 / 1 🟡 警告-date·count 失实）**

> 页面内容本身可用、无虚构机制与编造引文；但**引文的日期与回复数对不上 Steam 线上原帖**（见下）。

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs godzillameleewiki` → `✓ godzillameleewiki 无模板残留`，exit 0；按 skill 2.2 的手写 grep（其他游戏名、The Mound 描述模板、SpiritVale Studio / NACON 出品）→ 0 命中；新 md / SVG 均 0 个 CJK 字符；无 `TODO/FIXME/lorem/TBD/placeholder` |
| 虚构检测（具名实体） | ✅ | 游戏特有名词：**Molten Pit**（仅玩家回帖给出，正文全程标 `[Community]`）、**Monster Island**（OP）、**Stage Cheese**（帖名）、`It's legit` / `first knockdown` / `Basketball` / `fly or drill` / `destructable wall` 均为原帖逐字；未编造 Boss/角色/武器名、未编造开发者回复或发布日期 |
| 引文逐字核对 | ✅ | 对本地抓取的 `https://steamcommunity.com/app/4251460/discussions/0/563675782653991985/`（HTTP 200，63,440 bytes）`html.unescape` + 去标签后逐条 FOUND：OP 全文（`So there is a stage mode for Monster Island … Online PvP`）、#1 `It's legit, game calls it "Molten Pit". It's honestly terrible, first round is determined by whoever gets the first knockdown.`、#2 `Can you not throw your opponent into the destructable wall to get out?`、#3 `Think of it like you get to play Basketball that match. If you get thrown first and you can't fly or drill out of there, stand on an edge that the opponent isn't waiting for you and fight your way out, or grab them back.`（原帖为 `can’t`，正文用 ASCII `can't`，属可接受归一化）；正文表格把 `destructable` 拼写为 `destructible`（纯拼写归一，非虚构） |
| 引文日期/回复数 | 🟡 | **与线上原帖不符**（详见下方「🟡 警告」）：guide 写「posted December 11」「A December 24 reply」，线上原帖是 **10 Dec @ 6:40pm**、共 **3 条评论**（`Showing 1 - 3 of 3 comments`，页脚 `Posts: 3`），#3（Basketball / fly or drill / grab）时间是 **23 Dec @ 7:39pm**，**没有 12-24 的回复**；#1（It's legit）是 **10 Dec @ 9:05pm**（原帖当天），#2（destructable wall）是 23 Dec @ 9:57am。**引文文本本身真实，只是日期与「December 24 reply」归属错误** |
| 官方数据范围限定 | ✅ | Steam News API（`ISteamNews/GetNewsForApp/v2?appid=4251460&feeds=steam_community_announcements`）复核：12-21 `First Major Update - Patch Notes for December 21, 2026`（gid 1852363748856）全文中 `lava/pit/stage/Monster Island/option/toggle/disable` 全部 0 次；12-22 `Hotfix - December 22, 2026`（gid 1852363463753368，53 字符）只有 `Fixed an issue with rebinding controls for arrow keys`。正文写「notes mention monsters stuck on buildings, building drops and key rebinding」→ 命中 patch notes 原文 *Fixed monsters getting stuck on buildings* / *Made certain that throwable buildings don't fail to drop collectible objects* ✅；store appdetails（2026-12-25）：Pipeworks Studios / Atari、Nov 3 2026、`12 Kaiju`、`8 locations, each with day and night variations` ✅，无 `Molten`/`lava`/`stage` ✅ |
| 官方「未提」的限定 | ✅ | 正文/表格只说「December 22 hotfix mention … say nothing about Molten Pit」= 对这几份源的否定性事实，未扩大到「官方永远没有」；「能不能关」写 `No setting is known to disable it as of December 25, 2026` 并标 `[Unconfirmed]` |
| 内部一致性 | ✅ | 与既有 `custom-battle-settings-guide`（12-25 04:10 版）一致：该页同样写「one poster asked whether it was a mod … It's legit」并写「selectable in Custom Battle and appears in online play」；本页未与 `stages-guide` 单调冲突；`unlock-all-monsters-guide` 等不涉及本主题。唯一不一致 = 新页 date 与 `custom-battle-settings-guide.md:149` 的「December 10」相左（既有页是对的） |
| 来源 | ✅ | 6 条 `sources` = Official 3（12-21 公告、12-22 hotfix、Steam 商店页）+ Community 2（'Stage Cheese' 讨论帖、社区指南 FAST RESEARCH POINTS 3833419930 作为「8 条社区指南均未提」取样）+ Editorial 1；全部 URL + 日期 + 核实文本 |
| 写作规格 | ✅ | title 60 字符（40–60）；description 155 字符（140–160）；md H1 = 1（线上渲染 H1 = 1）；首段 49 词（40–60）；lint 口径 2 篇改动 0 ERROR / 0 WARN；正文 prose 约 902 词、含表格全量约 1,241 词（800–1,500 内）；H2 8 / H3 0，无跳级 |
| 非文字元素 | ✅ | 原创 SVG `public/images/godzilla-molten-pit-recovery-flow.svg`（1200×620，英文，`<title>`/`<desc>`，0 CJK，xmllint 通过，8,821 bytes，线上 200 `image/svg+xml` 8,821 bytes）；正文 4 张数据表（合计 24 个 `<tr>`）；未用竞品截图或 AI 假游戏画面 |
| 批量痕迹 | ✅ | 单篇新稿，非模板复制；无「同类只换名词」结构 |
| 内部链接与 related | ✅ | related 6 个（`stages-guide` / `custom-battle-settings-guide` / `combat-mechanics-guide` / `online-multiplayer-guide` / `tier-list-guide` / `all-characters-guide`）均存在、块状数组；正文站内链接 7 处 / 6 个落点均存在 |
| lint | ✅ | `node scripts/lint-guides.mjs godzillameleewiki --changed` → exit 0，`全部通过 ✅`（2 篇 = 新页 + 既有 custom-battle-settings-guide）；`--json` → `{"files":2,"errors":[],"warns":[]}` |
| 广告位 | ✅ | `node scripts/check-ad-slots.mjs godzillameleewiki` → exit 0，`共 1 站，通过 1，失败 0` |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site godzillameleewiki --live --json` → **exit 0**，`summary: {"errors":0,"warns":9}`；WARN 分类：`S-CANONICAL-STATIC`×1、`L-CANONICAL`×4、`L-TITLE-LEN`×3、`L-DESC-LEN`×1 —— 全部存量，findings 中 `molten` 相关 0 条；无结构层 ERROR（canonical 与长度按 2026-10-29 决定暂不处理） |
| 线上验证 | ✅ | `dig +short @1.1.1.1 godzillameleewiki.vercel.app \| tail -1` → `216.198.79.67`；`curl --resolve godzillameleewiki.vercel.app:443:216.198.79.67 https://godzillameleewiki.vercel.app/guides/molten-pit-stage-guide` → **HTTP 200**，68,285 bytes；`<h1` 出现 **1** 次（H2 8、`<tr>` 24、SVG 引用 2）；`<title>` = `Godzilla Melee Remastered: Molten Pit Stage Fix and Counters · Godzilla: Destroy All Monsters Melee Remastered Wiki` |
| sitemap | ✅ | 同 `--resolve` 抓 `/sitemap.xml` → HTTP 200，4,922 bytes，28 条 `<loc>`，`molten-pit-stage-guide` 命中 1 次 |
| 线上 SVG | ✅ | 同 `--resolve` 抓 `/images/godzilla-molten-pit-recovery-flow.svg` → HTTP 200，`image/svg+xml`，8,821 bytes |

## 🟡 警告（1）

| # | 级别 | 文件:行 | 问题 | 证据 | 建议 |
|---|---|---|---|---|---|
| 1 | 🟡 | `godzillameleewiki/content/guides/molten-pit-stage-guide.md:28-29, 60, 76-80, 85, 103-106, 108, 140`；SVG `godzilla-molten-pit-recovery-flow.svg:72, 111` | 引文日期/回复数失实（引文文本本身真实） | 线上原帖 2026-12-25 两次抓取均显示 `Showing 1 - 3 of 3 comments`、`Date Posted: 10 Dec @ 6:40pm`、`Posts: 3`：#1 Kingjaffad **10 Dec @ 9:05pm**（`It's legit, game calls it "Molten Pit"…`）、#2 Death **23 Dec @ 9:57am**（destructable wall）、#3 DeGugs **23 Dec @ 7:39pm**（Basketball / fly or drill / grab）。页面写「posted December 11, 2026」→ 应为 **December 10, 2026**；写「A December 24 reply」「A December 24 repost」「Dec 24 reply」×4 → 应为 **December 23**；表格 `Dec 11 thread …` ×5 → **Dec 10**；FAQ `December 11 thread's reply` → **December 10**；SVG `Dec 23–24 thread replies` → **Dec 23**，`Sources: Steam threads, Dec 11–24` → **Dec 10–23**。既有 `custom-battle-settings-guide.md:149` 已正确写 December 10，两页因此互相矛盾 | Coordinator/Builder 改日期为 12-10 / 12-23（只改日期，不动引文文本）；SVG 两个日期字符串同步改；不需重新采源 |

> **已核实为真实、不属于本警告的**：引文文本（4 条全部逐字命中）、「No developer reply」（页面无 developer 标记）、「first reply settles it」（确是 #1）。

## 诚实标注

- Molten Pit 来自玩家回帖（`It's legit, game calls it "Molten Pit"`），官方公告（12-21 / 12-22 经 Steam News API 复核）与商店页均未提名 → 正文/表格全部标 `[Community]`。
- 「能不能关掉」「是否作为独立 stage 条目出现在 online 列表」「为什么双方都在坑里」官方无说法 → 标 `[Unconfirmed]`，并写 `as of December 25, 2026`。
- 「扔进可破坏墙」只来自一条回复（#2）→ 标 `[Unconfirmed]`；「fly or drill / 站边 / grab back」三条路线只来自 #3 → 标 `[Community]`。
- 「12-21 patch notes 与 12-22 hotfix 未提 Molten Pit」已对 Steam News API 原文核实（`lava/pit/stage/Monster Island/option/toggle/disable` 计数 0）→ `[Official]` 成立。
- 未引用任何玩家 ID 以外的个人信息。

## 已知限制（不阻断）

- 讨论帖为 Steam 社区内容（玩家自述），已在 sources 标 `Community`；社区指南 `3833419930` 同理。
- 本机对 `api.steampowered.com` 的默认 HTTPS/HTTP2 有一次超时 / HTTP2 framing 错误，换 `feeds=steam_community_announcements` 后成功；已成功复核 12-21 / 12-22 公告与 store appdetails。
- 未重跑 `pnpm build`（本轮 quick 模式按派单做 infra 复检：lint / seo-check --live / ad-slots / 线上 200 / sitemap / SVG）。

## 未处理（按 2026-10-29 决定）

- canonical WARN（S-CANONICAL-STATIC×1、L-CANONICAL×4）、title/description 长度 WARN（L-TITLE-LEN×3、L-DESC-LEN×1）：不处理。
