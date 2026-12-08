# 扩充记录 — shiftatmidnightwiki（2026-12-08）

> 任务编号：EXPAND-2026-12-08-shiftatmidnightwiki
> 站点：`shiftatmidnightwiki`（Shift At Midnight，合作恐怖/侦探）
> 结果：built（新增 1 页）

> **前情（需主 Agent 知悉）**：同日更早一轮（commit `831a788c`）对同一任务判过 **SKIP**（记「无真缺口」）。本轮由主 Agent 以「只做这一站，写 1 篇」重新派发，且本轮新检索到**更直接的玩家证据**（Steam General 讨论区「Last part dificulty」与「OPTION to Unlock in Settings」两帖明确把终点称为过难的 platforming 段），该问题在现有 75 篇中**只被一句话描述、没有被当作「太难/怎么过/失败是否惩罚」的问题来答**，故本轮判为可建并落地。**主 Agent 若认同早前 SKIP 的「宁缺毋滥」口径，请直接回退本页**（删 `content/guides/final-chase-too-hard-guide.md` + 重部署）；证据链见下方第 1 节。

## 1. 玩家反馈来源（URL + 抓取日期）

| 来源 | 层级 | URL | 抓取日期 | 关键内容 |
|------|------|-----|----------|----------|
| Steam 讨论区「Last part dificulty」 | Community | https://steamcommunity.com/app/3722330/discussions/0/567053171230399166/ | 2026-12-08 | 玩家 Rathskellar：「the last part of the game (no spoilers) with the platforming element is way too difficult」；回复 Jare Antair：「It can take a few tries」「You're not even punished for losing, not really」 |
| Steam 讨论区「OPTION to Unlock in Settings」 | Community | https://steamcommunity.com/app/3722330/discussions/0/567052848806947515/ | 2026-12-08 | 玩家称「Our group absolutely hated the colon expulsion platforming ending」——终点被玩家当作 platforming 段 |
| Steam 评测（toprated / recent, english） | Community | https://steamcommunity.com/app/3722330/reviews/?browsefilter=toprated&language=english | 2026-12-08 | 多条指出 finale 的 awkward character model、clipping through geometry、final-chase pacing 差 |
| 竞品评测聚合（GameBrain） | Community/Editorial | https://gamebrain.co/game/shift-at-midnight | 2026-12-08 | 稳定性 61 次、优化 48 次、刷取 21 次等为头部抱怨（均已有对应页覆盖）；finale 难度非头部，但为具体可见的卡点 |

GSC 缺口报告（`keyword-results/shiftatmidnight-gsc-gaps.md`，窗口 2026-11-09→12-06）结论：「该新建的页」0 条，说明无强搜索缺口；本次选题以**玩家反馈**为主，不依赖 GSC。

## 2. 所选问题

**「Shift At Midnight 最后一段（final chase）太难 / 被玩家称作 platforming 结尾 / 失败是否会毁掉结局」**——现有 75 篇只在 `story-walkthrough`、`boss-tactics`、`endings-guide` 里用一句话描述该序列（shoot→Dentist cutscene→run opposite→second cutscene），**没有任何一页把「最后一段太难/怎么过/失败是否有惩罚」当作问题来答**。Steam 讨论区当下正有 2 帖直接提到该问题，属真实、具体、未被独立意图覆盖的玩家卡点。

## 3. 新页

- slug：`final-chase-too-hard-guide`
- 文件：`shiftatmidnightwiki/content/guides/final-chase-too-hard-guide.md`
- title（59 字符）：`Shift At Midnight Final Chase: Why the Last Part Is So Hard`
- description（154 字符）：`Stuck on the Shift At Midnight final chase? Why the last part feels too hard, how to get through the ending run, and whether failing costs you the ending.`
- 字数：正文 wc -w 1498（含表格/标记），纯散文约 1,300 词；单 H1（模板由 title 渲染，正文无 `#`）
- related（块状数组）：endings-guide / story-walkthrough / boss-tactics / advanced-tactics / survival-strategies

## 4. 来源清单（页面 frontmatter `sources`）

- Official — Steam store page（app 3722330）：官方描述「up to 3 players」「randomly generated shifts」「doppelgangers」「board up, set traps, and hide」；URL 记录，2026-11-14 抓取，2026-12-08 复查（本机 DNS 超时，商店不可达，官方事实取自项目既有素材记录 `keyword-results/shiftatmidnightwiki-sources.md`）。
- Official — Steam `GetGlobalAchievementPercentagesForApp`（gameid 3722330）：确认 True Ending 15.7% / Empty Home 11.0% 等 10 个成就，支撑「结局由前期条件决定、非追逐段战斗结果」。
- Community — Steam「Last part dificulty」讨论帖（2026-12-08）。
- Community — Steam「OPTION to Unlock in Settings」讨论帖（2026-12-08）。
- Community — AllThings.How speedrun walkthrough（2026-12-08 抓取）：确认 Shift 13 三步（swarm→Dentist cutscene→reverse run→second cutscene→stranger kills Dentist）。
- Community — shiftatmidnightwiki.wiki shift-walkthrough（2026-12-08 抓取）：Shift 13 进本带 full boards/traps/sidearm、failure modes（panic-runner / trap-burn / rating-spiral）、最少 3 个 bear trap；「失败重启 Shift 13 + 永久降 rating」标为社区说法。
- Editorial — 本页的生存建议与「结局在追逐前已决定」的框架为上述来源的综合整理。

**事实处理**：谁杀死 Dentist（stranger vs Clyde）社区说法不一，正文回避该细节；「失败是否惩罚」两源冲突（一说不惩罚、一说降 rating），正文标 `[Unconfirmed]`，不写成事实。

## 5. 验证结果

| 项 | 命令 | 结果 |
|----|------|------|
| seo-check（本地） | `node scripts/seo-check.mjs --site shiftatmidnightwiki` | ✅ exit 0，ERROR 0 / WARN 73（均为存量页长度/字数等已知 WARN） |
| 广告位（render） | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | ✅ exit 0，通过 1/1 |
| seo-check（线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | ✅ exit 0，ERROR 0 / WARN 83；报告已写入 `logs/seo-fix-shiftatmidnightwiki.md` |
| QA quick | 虚构/一致性/残留/基建 | ✅ 通过：无虚构（实体名均来自来源）；$250+Clyde 结局口径与 `endings-guide` 一致；无他游模板残留；related/内链 slug 均存在；`[Community]`/`[Unconfirmed]` 标注齐 |
| 部署 | `NODE_OPTIONS=--require /tmp/vercel-dns-patch.cjs ./deploy-wiki-site.sh shiftatmidnightwiki` | ✅ 新部署 `https://shiftatmidnightwiki-5q293bqel-zhaoq0103s-projects.vercel.app`；首页 HTTP 200；dashboard 已注册 |
| 线上验证（新页） | `curl -s --resolve` 生产域 | ✅ HTTP 200；`<title>` 正确；H1 计数 1；内容标记命中 8 处 |
| sitemap | 生产域 `/sitemap.xml` | ✅ 84 条 URL，含 `final-chase-too-hard-guide` |

## 6. 备注 / 需主 Agent 或人工处理

- **部署过程用了 DNS 预加载绕过**：首轮 `deploy-wiki-site.sh` 因 `api.vercel.com` 本机解析到死 IP 报 `fetch failed`；按记忆 `vercel-cli-dns-preload` 用 `NODE_OPTIONS=--require /tmp/vercel-dns-patch.cjs`（钉 `api.vercel.com`→当前可用 IP）后部署成功。脚本内 `vercel inspect` 3 次取不到生产别名（显示「未知」），但生产域实际已服务新页（标题/H1/内容均核对），故 alias 实际正确。
- **扩充记录位置**：按项目 `CLAUDE.md`「`expand-*` 运行产物放 `logs/`、`.agent/` 只放规则」，本记录落在 `logs/`；任务原文写 `.agent/expand-…`，两者冲突时从项目规则。
- 未做 git commit/push（按任务 MUST NOT，由主 Agent 统一提交）。
- 未触碰 `lib/seo-config.ts`、`lib/adsterra-zones.ts`、广告代码，未写候选池/关键词报告。
