# 扩充记录 — sephiriawiki（2026-12-30）

> 任务编号：EXPAND-2026-12-30-sephiriawiki
> 站点：`sephiriawiki`（Sephiria，TEAM HORAY；host: sephiriawiki.vercel.app，Steam appid 2436940）
> 结果：built（新增 1 页 `defense-evasion-toughness-guide`）
> Gate：`node scripts/expansion-targets.mjs --verify sephiriawiki` → exit 0（`PV30=1238 状态=加码`）

## 1. 选题依据（complaint-driven）

2026-12-30 抓取：Steam 讨论区 General 列表第 1–5 页（`fp=1..5`，各 15 帖）、Bug Reports 列表第 1–3 页（`fp=1..3`，各 15 帖），逐帖抓取以下主题帖全文：`Toughness Stat`、`Is Defense useless?`、`bro why is dodge chance even capped`、`Some costumes being alot weaker than others`、`I need help with the game's progression`、`Got stuck in the border of a bookcase`、`I keep getting "cannot open during combat"`；Steam News API（`ISteamNews/GetNewsForApp/v2`，appid 2436940，count=200 → 114 条全量，2024-06-10 → 2026-12-04）；Steam 评测列表 `reviews/`（mostrecent / toprated，各 10 条）。Reddit 仍 403 不可达；`sephiria.grandwiki.com` 有 Cloudflare 质询（403）不可读，改用 `sephiriabuilds.xyz` 与 `roguebase.gg` 两个可读第三方源。

| 面 | 层级 | URL | 抓取日期 | 关键内容 |
|---|---|---|---|---|
| Steam 讨论 — `Is Defense useless?`（General，1 条长回复） | Community | https://steamcommunity.com/app/2436940/discussions/0/562546398187323678/ | OP 2026-11-01；12-30 抓取 | 「Defense is probably the 2nd best stat in the game when looking at them on their own」「about 50% DR at 80 defense, and at about 140 defense you get to around 75% DR... till you hit 400 defense that gets you 99.99% DR, though realistically 80 is where you want to aim to be at in most runs」；Vital Touch 要「At Most 50 defense」 |
| Steam 讨论 — `bro why is dodge chance even capped`（General，5 条回复） | Community | https://steamcommunity.com/app/2436940/discussions/0/562546073917497668/ | OP 2026-10-31；12-30 抓取 | 「Evasion is capped at 100 evasion or i think it was 76.42% dodge chance, Defense is Not capped at all」「the defense soft cap is around 80 to hit 50% DR... 90% DR at 300 defnse」「you can still farily easily take 3 hits in a row and jsut die on higher HM levels」「you would lose less runs going for Defense at 50% then going for 50% evasion」「100% dodge would literally just garentee a win no matter what and since it's soft capped there is still a reason to take dodge items」 |
| Steam 讨论 — `Toughness Stat`（General，4 条回复） | Community | https://steamcommunity.com/app/2436940/discussions/0/562546818251196892/ | OP 2026-11-07；12-30 抓取 | 「There's... defense.」；「a stat in Dungreed that unlike defense that is a % reduction of damage taken, Toughness would reduce all damage taken by a Flat amount」，现在是「a leftover stat in the menu that is not used today (there are NO sources of it in the current game)」；回复自称「i might be misremembering」 |
| Steam 讨论 — `Some costumes being alot weaker than others`（General，15 条回复） | Community | https://steamcommunity.com/app/2436940/discussions/0/592940297913283824/ | OP 2026-09-03；12-30 抓取 | 「Just getting to 80 defense cuts all incoming damage in half... evasion does scale better initially the difference starts getting smaller at around 40 evasion」「Evasion also caps at 100 points for a total of about 76% dodge chance」「Defense... can scale Infinitely, though it takes like 300+ defense to get over 90% DR」「Defense becomes increasingly valuable the higher you go in difficulty tiers. Just stacking 10 Guardian with a way to reliably restore health will trivialize most runs」「I have cleared ALL hard difficulties using exactly the armored mouse costume」；Armored Bunny 的「loss in HP is easily countered by HP shrines」 |
| Steam 讨论 — `I need help with the game's progression`（General，15 条回复） | Community | https://steamcommunity.com/app/2436940/discussions/0/591813437999413365/ | OP 2026-08-23；12-30 抓取 | 「Shadow is generally better then defense because it has higher percent per point」；长回复「at lets say 75% dodge chance i'd say it's worse for harder things then jsut 50% Damage Reduction (DR) as you have a 1/4 chance to take full damage」「Evasion takes 25 talent points... this hits 101 for me」「Defense takes 20 Talent points in Endure, Armored Bunny Costume and just 6 Guardian items to already cap out the Needed Defense」「at HM60 the enemy damage boost already means that there isn't much point in defense, so Evasion is better there」 |
| Sephiria Builds（fan site）— `Formless Dance` build（1.0.30） | Community | https://sephiriabuilds.xyz/builds/formless-dance | 12-30 抓取 | 「Across 500 recorded enemy attacks with displayed evasion values exceeding 100 points, the observed dodge rate plateaued at 76.2% ± 0.8%」「Actual Dodge Chance = min(0.76, 1 - 1 / (1 + 0.03 × Displayed Evasion))」；「Displayed evasion up to 80 scales almost linearly」，100 以上「dead stat weight」 |
| RogueBase（fan wiki）— `Toughness` stat entry | Community | https://roguebase.gg/sephiria/statuses/toughness | build 1.0 checked 2026-07-31；12-30 抓取 | 「The damage received from enemies is reduced by a fixed amount.」；无任何 item/character 作为来源 |
| Steam 公告 — `1.1.3 Update` | Official | https://store.steampowered.com/news/app/2436940/view/1849192144187088 | 2026-11-13；12-30 News API | 「(1% increased charge rate per Evasion, up to 33%)」「When Green Gi successfully Evasion, activate it in three directions.」 |
| Steam 公告 — `1.0.31 Update` | Official | https://store.steampowered.com/news/app/2436940/view/1843481262692576 | 2026-09-10；12-30 News API | 「If Defense is 50 or lower, restores an additional 0/1/1/2/2/3 HP」（Vital Touch）；「10 + 120% of Defense as Chaos damage」「Damage increases by 1% for every 2 Defense」「Chance increases by 1% for every 1 Evasion」「Fixed an issue where it was also consumed when other evasion effects activated.」 |
| Steam 公告 — `0.12.0 Update` | Official | https://store.steampowered.com/news/app/2436940/view/1832700592786134 | 2026-05-13；12-30 News API | 「Adjusted Defense values. (2/5/10 → 1/2/3)」「Evasion increases Grimoire Damage per 5/4/3/2/1」 |
| Steam 公告 — `1.0 Update` | Official | https://store.steampowered.com/news/app/2436940/view/1839676055887303 | 2026-07-31；12-30 News API | 服装 / Hard Mode 属性行点名两属性：「Defense -8」「Evasion -15」「Up to level 3 (Defense up to +6)」；Hard Mode「extends up to level 60」 |
| Steam 公告 — `1.1.5 Update` | Official | https://store.steampowered.com/news/app/2436940/view/1851095567577006 | 2026-12-04；12-30 News API | 当前最新构建；全文无 Defense / Evasion / Toughness 改动（grep 三个词均为 False） |

**所选问题**：**「Sephiria 的防御三属性到底怎么选：Defense vs Evasion 的曲线与上限、Toughness 是什么、什么时候该走闪避」**。7 个独立 Steam 讨论帖（≥5）+ 2 个第三方 fan 源 + 5 条官方公告；题目具体（属性机制问答，非泛泛攻略）；站内 53 篇全站 grep `toughness` 0 命中，`Ignore Evasion` 0 命中，`evasion` 仅出现在 `costume-stats-and-character-unlocks-guide` / `artifacts-guide`（~60% dodge i-frames 一句）/ `katana-build-guide` / `patch-1-0-31-build-changes-guide` 的零星句子里，`stats-explained-guide` 只讲 Defense Penetration / True Damage / Chaos / Luck，没有 Defense vs Evasion vs Toughness 的对比页。

**同轮其它候选的取舍**（未写，留作后续轮）：
- `I keep getting "cannot open during combat" when blocking/attacking?`（12-26，2 回复）——根因是左摇杆按下绑定了菜单，已被 `controls-settings-guide` / `controller-casting-keybind-fix-guide` 覆盖方向，证据只 1 帖。
- `Got stuck in the border of a bookcase`（10-19→10-31，7 回复）、`Stuck On the Table after the 3rd boss`（20 回复）、`Getting stuck on objects`——`stuck-soft-lock-recovery-guide` 与 `mid-run-save-guide` 已覆盖，且官方 1.1.x 已加 beta 修复。
- `Destiny Progression 99%`（11-14，3 回复）——12-29 报告已列，单帖证据薄。
- `Hard runs and story`（11-15，2 回复）、`Endless Mode`（11-27，2 回复）——建议/提问帖，非可写玩法题。
- `Please revert the Barnacle crossbow`（12-15，0 回复）——单帖平衡投诉。
- `Disconnect during multiplayer` / `Online co-op: stuck on spinning demon miniboss`——`multiplayer-connection-fix-guide` / `coop-freeze-recovery-guide` 已有。

**查重**（站内 53 篇）：
- `stats-explained-guide` 讲 Defense Penetration（敌方护甲穿透）与 True Damage，不是「我方 Defense/Evasion 曲线」；两页分工：本页讲防守属性怎么选，stats 页讲进攻穿透。
- `artifacts-guide` 只一句「crit rate and dodge i-frames are community-reported to soft-cap around 60%」——与本页 76% cap 口径不同（那是 i-frame，不是 Evasion），本页未与之冲突，正文不提。
- `costume-stats-and-character-unlocks-guide` 列服装的 ±Defense / ±Evasion 数值，不提曲线与上限；本页引用 Armored Bunny +10 Defense / −15 Max HP 并互链。
- **结论：新页 `defense-evasion-toughness-guide`，与 stats-explained（穿透）/ artifacts（物品）/ builds（流派）/ costumes（服装）分工；未改既有页。**

## 2. 新页规格

- 文件：`sephiriawiki/content/guides/defense-evasion-toughness-guide.md`
- title（54 字符）：`Sephiria Defense vs Evasion: Caps, Toughness Explained`
- description（146 字符）：`Sephiria Defense vs Evasion: what the caps and curves are, why Defense beats dodge in most runs, and what the unused Toughness stat actually does.`
- 字数：lint 口径字母词 **1,580**（800–1,600 内，0 length WARN）；首段 **59 词**（40–60）。
- H1：正文 1 个 markdown `#`；线上渲染 H1 = 1；H2 8 个（The short answer / Defense: the percentage cut… / Evasion: a fast start… / Why the discussion favours Defense… / Toughness: listed in the menu… / The Defense and Evasion changes in recent patches / When Evasion is the better pick / Common questions），无跳级。
- 非文字元素：原创 SVG `public/images/defense-evasion-toughness-guide-flow.svg`（900×580，英文，`<title>`/`<desc>`，0 CJK，xmllint OK，6,561 bytes）+ 2 张数据表（「The short answer」表头 1 + 3 数据行；「The Defense and Evasion changes in recent patches」表头 1 + 5 数据行；渲染 `<tr>` 合计 10）；无竞品截图、无 AI 假游戏画面。
- related（块状数组，5 个均存在）：`stats-explained-guide` / `artifacts-guide` / `builds-guide` / `costume-stats-and-character-unlocks-guide` / `patch-1-0-31-build-changes-guide`
- 正文站内链接：3 个落点（`artifacts-guide`、`builds-guide`、`stats-explained-guide`，均存在；P-INTERNAL WARN 已消除）
- 未改任何既有页（本轮无 related 回填）

## 3. 来源清单（frontmatter `sources` 12 条 = Official 5 + Community 6 + Editorial 1）

- **Official ×5**：`1.1.3 Update`（2026-11-13）、`1.0.31 Update`（2026-09-10）、`0.12.0 Update`（2026-05-13）、`1.0 Update`（2026-07-31）、`1.1.5 Update`（2026-12-04）。
- **Community ×6**：`Is Defense useless?`（2026-11-01 帖）、`bro why is dodge chance even capped`（2026-10-31 帖）、`Toughness Stat`（2026-11-07 帖）、`Some costumes being alot weaker than others`（2026-09-03 帖）、`I need help with the game's progression`（2026-08-23 帖）、`Sephiria Builds Formless Dance`（1.0.30）、`RogueBase Toughness`（build 1.0）——按来源条目数 6 条 Community 源。
- **Editorial ×1**：三属性对比图 + 检查顺序 + 官方改动表综合。
- **引文核对**：正文 30 段完整引号片段对 12-30 抓取原件（News API JSON / 讨论 HTML html.unescape 后 / Builds 页 / RogueBase 页）归一化后逐条命中；`Damage increases by 1% for every 2 Evasion` 为 1.0.31 公告原文（在 Beast Marks Sword 'Hou' 的 Before 段内），已核对；1.0.31 的 `for every 1 Evasion` 同段核对通过；`Now the current build reference 1.1.5 无 Defense/Evasion/Toughness 改动` 已对全文 grep 确认。未点名玩家 ID；所有数值标为 community-reported approximation 非开发方公式。

## 4. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| lint（改动页） | `node scripts/lint-guides.mjs sephiriawiki --changed` | ✅ exit 0，新页 0 ERROR / 0 WARN（2 篇本次改动全部通过） |
| 模板残留 | `node scripts/check-site-residue.mjs sephiriawiki` | ✅ `✓ sephiriawiki 无模板残留`，exit 0 |
| seo-check（本地） | `node scripts/seo-check.mjs --site sephiriawiki --json` | ✅ exit 0，ERROR 0 / WARN 92（均存量，新页 0 条） |
| 构建 | `cd sephiriawiki && pnpm build` | ✅ exit 0（67/67 static pages，`/guides/defense-evasion-toughness-guide` 已生成；产物 H1=1、H2=9、tables=2、tr=10、SVG 引用 2、可见广告容器 2） |
| 部署（第 1 次，旧文案） | `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh sephiriawiki` | ✅ exit 0；`https://sephiriawiki-3x8lznpei-zhaoq0103s-projects.vercel.app`（`dpl_AuAjHpiWHrRmGGRomsf7bj86yA61`，Ready）；首次 `Not authorized` → 脚本 whoami 刷新重试成功；`logs/deploy-log.jsonl` 追加 1 行 `status:"ok"`（21:07:47） |
| 部署（第 2 次，补内链后终版） | 同上 | ✅ exit 0；`https://sephiriawiki-h77k76u5l-zhaoq0103s-projects.vercel.app`（`dpl_7KgpHU9rjuoms4zxfTaGTdCwokm2`，Ready）；`vercel inspect sephiriawiki.vercel.app` 手工确认 alias 指向本部署；`logs/deploy-log.jsonl` 追加 1 行 `status:"ok"`（21:10:37） |
| seo-check（线上） | `node scripts/seo-check.mjs --site sephiriawiki --live --report logs/seo-fix-sephiriawiki.md` | ✅ exit 0，ERROR 0 / WARN 103（均存量；报告中 `defense-evasion` 0 条）；无结构层 ERROR |
| 广告位（线上） | `node scripts/check-ad-slots.mjs sephiriawiki --live` | ✅ exit 0，`共 1 站，通过 1，失败 0` |
| 线上验证（新页） | `dig +short @1.1.1.1 sephiriawiki.vercel.app`（64.29.17.195）+ `curl --resolve ... /guides/defense-evasion-toughness-guide` | ✅ HTTP 200（82,712 bytes）；`<title>` = `Sephiria Defense vs Evasion: Caps, Toughness Explained · Sephiria Wiki`；H1=1；H2=9；tables=2；`<tr>`=10；SVG 引用 2；站内链接 5 个（artifacts-guide / builds-guide / costume-stats-and-character-unlocks-guide / patch-1-0-31-build-changes-guide / stats-explained-guide）；可见广告容器 2；新句「For the item side」命中 |
| 线上验证（SVG） | `curl --resolve ... /images/defense-evasion-toughness-guide-flow.svg` | ✅ HTTP 200，`image/svg+xml`，6,561 bytes（与本地字节一致） |
| sitemap | 生产域 `/sitemap.xml` | ✅ HTTP 200，62 条 `<loc>`（= 54 篇 + 静态页），含 `/guides/defense-evasion-toughness-guide` 1 次 |
| `/guides` 列表 | 生产域 `/guides` | ✅ HTTP 200，含 `defense-evasion-toughness-guide`；`/` → HTTP 200 |

## 5. QA（quick，按 `.claude/skills/quality-assurance.md`）

- **虚构检测**：正文点名游戏名词（Defense / Evasion / Toughness / Vital Touch / Armored Bunny / Guardian / Endure / Ingenuity / Swiftness / Shadow / Broken Sapphire / Shimmering Eye / Green Gi / Hard Mode 60）均在 12-30 抓取的 Steam 帖或官方公告里出现；无「PvP/联机/DLC」类虚构；所有数值标注为玩家实测近似值。
- **模板残留**：`check-site-residue` exit 0；正文扫描无其他游戏名。
- **内部一致性**：与 `stats-explained-guide`（讲 Defense Penetration / True Damage）不冲突；与 `artifacts-guide` 的「~60% dodge i-frames」为不同概念（i-frame vs Evasion 字样），正文未引用该句，避免误读。
- **诚实标注**：正文对每条数值标 `[Community]`，官方只引用公告原文并注明「No official formula appears in any Steam announcement read for this page」；HM60 例外标为单一玩家说法；Toughness 帖的「might be misremembering」在 `sources` 原文保留。
- **结论：QA PASS（1 页，0 阻断，0 警告）**。

## 6. 备注 / 需主 Agent 或人工处理

- **待主 Agent 提交**（本轮未 git add / commit / push）：`sephiriawiki/content/guides/defense-evasion-toughness-guide.md`（新）、`sephiriawiki/public/images/defense-evasion-toughness-guide-flow.svg`（新，建议 `git add -f`，public/ 规则）、`logs/expand-sephiriawiki-2026-12-30.md`、`logs/seo-fix-sephiriawiki.md`（脚本 `--report` 覆盖生成）、`logs/deploy-log.jsonl`（部署脚本自动追加 2 行：21:07:47 / 21:10:37）。
- **未发现结构层 ERROR**。
- **网络限制**：Reddit 403 不可达，无 Reddit 来源；`sephiria.grandwiki.com` Cloudflare 质询 403 不可读，未引用；`sephiriabuilds.xyz` 与 `roguebase.gg` 可读已引用。
- **数据口径提示**：Defense 曲线（80→50% / 140→75% / 300+→90% / 400→99.99%）为 Steam 玩家实测转述，不是开发方公式；Evasion cap 76.42%（帖）/ 76.2%±0.8%（Builds 实测）三处接近一致，正文两条都写并标 approx；Toughness「无来源」来自单帖回答 + RogueBase 无来源条目两处印证，未当作官方结论；「1.1.5 无这些属性改动」为 News API 全文 grep 确认。
- **未触碰**：其他站点、`lib/`、广告组件、`keyword-results/*`、`CANDIDATE-POOL.md`、`logs/expand-daily.json`、`STATS-游戏站点统计.md`、`build-history.json`、`logs/qa-report.md`、`logs/pending-deploys.md`；未改任何既有攻略页；未 git add / commit / push。
