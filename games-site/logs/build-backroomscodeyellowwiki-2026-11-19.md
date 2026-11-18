# BUILD-2026-11-19-backroomscodeyellow — 建站交付报告

> 任务编号：BUILD-2026-11-19-backroomscodeyellow
> 完成时间：2026-11-19（America/New_York）
> 派单来源：2026-11-19 04:00 扫描队列 #3（B 池在营 EA，D+54，498 评测，独立词 37 / 攻略型词 38，P_eff=1）
> 站点：`backroomscodeyellowwiki/` → https://backroomscodeyellowwiki.vercel.app
> 游戏：Backrooms: Code Yellow（Steam appid 4694270，GameMechanic，EA 2026-09-25，$9.99，Windows，1-6 人在线 co-op）

## 1. 交付物清单

| 交付物 | 路径 | 状态 |
|---|---|---|
| 站点目录 | `backroomscodeyellowwiki/` | ✅ |
| 页面矩阵 | `keyword-results/backroomscodeyellow-matrix.md` | ✅ P0 8 行 |
| 素材源 | `keyword-results/backroomscodeyellow-sources.md` | ✅ 每页 ≥2 源含 ≥1 官方 |
| SEO 修复清单（WARN 记录） | `logs/seo-fix-backroomscodeyellowwiki.md` | ✅ 由 seo-check 生成 |
| 本报告 | `logs/build-backroomscodeyellowwiki-2026-11-19.md` | ✅ |
| 关键词表（只读，未重采） | `keyword-results/backroomscodeyellow.md` | ✅ 未改动 |

## 2. 页面清单与词数

| # | slug | 页型 | 目标词 | 词数 | 内链数 |
|--:|---|---|---|---:|---:|
| 1 | beginner-guide | beginner | backrooms code yellow beginner guide | 1,872 | 5 |
| 2 | how-to-play-with-friends | beginner / multiplayer | backrooms code yellow multiplayer / how to play with friends | 1,541 | 3 |
| 3 | entities-and-stuns | boss-or-mechanic | backrooms code yellow entities / monsters | 1,494 | 3 |
| 4 | lost-employee-rescue | boss-or-mechanic | backrooms code yellow lost employee | 1,487 | 3 |
| 5 | tasks-and-funding | boss-or-mechanic | backrooms code yellow money / funding / tasks | 1,454 | 3 |
| 6 | items-and-tools | boss-or-mechanic | backrooms code yellow items / camera / med syringe | 1,593 | 4 |
| 7 | map-and-navigation | boss-or-mechanic | backrooms code yellow map / map size / levels | 1,421 | 3 |
| 8 | faq-guide | faq | backrooms code yellow release date / console / ps5 / xbox / crossplay / price / mods / steam deck / size / discord | 1,672 | 4 |
| | **合计** | | | **12,534** | |

- 页型分布：beginner 2 / boss-or-mechanic 5 / faq 1（≥3 类，达标）
- 单篇全部 ≥1,200 词（最低 1,421，最高 1,872）
- 路由页另填：`/faq`（10 条 Q&A）、`/tier-list`（5 层优先级 + Sources，非空占位）、首页 `FAQ_ITEMS`（6 条）
- title 44–55 字符（口径 40–60）、description 147–156（口径 140–160）、每页正文 1 个 H1、`related` 全部块状数组

## 3. 素材与事实口径

- **官方源**：Steam 商店页（含 Early Access Q&A）、Steam appdetails API、Steam 公告/补丁 #1–#18、官方 Discord 公告、2026-10-10 基地建设公告。全部记录 URL + 抓取日期 2026-11-19。
- **社区源**：竞站 `backrooms-code-yellow.wiki` 只作 `[Community]`，其 entities/levels 页无官方引用，未采信其命名与星级。
- **媒体源**：Steamyze 评测分析、Insert Coins 评测，均按 `[Editorial]` 标注。
- **未编造**：没有写实体名、楼层编号、M.E.G. 编号、伤害/血量/眩晕秒数、任务奖励金额、商店价格、地图尺寸。官方没公布的一律写 "not published" 或 `[Unconfirmed]`。
- **事实纠正**：清理了模板残留的 "bosses / boss strategies" 文案（about、guides metadata、首页 hero、quick link、metadata keywords）——本作没有 Boss，留着就是语义残留。

## 4. 门禁结果

| 门禁 | 命令 | 结果 |
|---|---|---|
| 模板残留 | `node scripts/check-site-residue.mjs backroomscodeyellowwiki` | ✅ exit 0，无残留 |
| guide lint | `node scripts/lint-guides.mjs backroomscodeyellowwiki` | ✅ 0 ERROR / 1 WARN（beginner-guide 正文 1,835 字符，超 800–1,600 建议区间，非阻断） |
| ESLint | `pnpm lint` | ✅ No issues found（修掉 tier-list 一处 unescaped apostrophe） |
| 本地 SEO | `node scripts/seo-check.mjs --site backroomscodeyellowwiki` | ✅ exit 0，ERROR 0 / WARN 1（仅静态页 canonical 已知缺口） |
| 构建 | `pnpm install && pnpm build` | ✅ exit 0，21 个静态页，8 篇攻略全部 SSG |
| 线上 SEO | `node scripts/seo-check.mjs --site backroomscodeyellowwiki --live --report logs/seo-fix-backroomscodeyellowwiki.md` | ✅ exit 0，ERROR 0 / WARN 10（title/desc 长度、canonical；按 2026-10-29 决定不处理） |
| 广告位（本地） | `node scripts/check-ad-slots.mjs backroomscodeyellowwiki` | ❌ 0 通过 / 1 失败：两个 zone 无广告 ID（预期人工缺口，见 §7） |
| 广告位（线上） | `node scripts/check-ad-slots.mjs backroomscodeyellowwiki --live` | ❌ 同上，预期人工缺口 |
| Dashboard 注册 | `node scripts/check-dashboard-registry.mjs --site backroomscodeyellowwiki` | ✅ exit 0 |
| 矩阵覆盖 | `node scripts/keyword-coverage.mjs --slug backroomscodeyellow --check` | ✅ exit 0，P0 8/8 = 100% |
| GSC 验证文件 | `curl .../google12f8715471cef7b7.html` | ✅ HTTP 200 |

## 5. 部署证据

- 部署命令：`./deploy-wiki-site.sh backroomscodeyellowwiki`（只部署一次）
- Vercel 新部署：`https://backroomscodeyellowwiki-2s362v0cv-zhaoq0103s-projects.vercel.app`
- 生产域名：`https://backroomscodeyellowwiki.vercel.app`
- `vercel inspect` 3 次未取到 alias（脚本已知间歇故障），已按 Profile 要求做**内容级验证**，不以退出码为准：

| 路径 | HTTP | H1 数 | 线上 title | 内容级 grep |
|---|--:|--:|---|---|
| `/` | 200 | 1 | Backrooms: Code Yellow Wiki | — |
| `/guides/beginner-guide` | 200 | 1 | Backrooms: Code Yellow Beginner Guide: Your First Shift | — |
| `/guides/entities-and-stuns` | 200 | 1 | Backrooms: Code Yellow Entities: Stuns and Survival | — |
| `/guides/tasks-and-funding` | 200 | 1 | Backrooms: Code Yellow Tasks and Funding Guide | — |
| `/faq` | 200 | 1 | Backrooms: Code Yellow FAQ: Buying and Platforms | — |
| `/tier-list` | 200 | 1 | Backrooms: Code Yellow Priority List: What to Secure First | — |
| `/guides/how-to-play-with-friends` | 200 | 1 | — | ✅ "The Patch #9 Invite Workflow" |
| `/guides/map-and-navigation` | 200 | 1 | — | ✅ "The Landmark Method" |
| `/guides/lost-employee-rescue` | 200 | 1 | — | ✅ "The Patch Trail Tells You What Breaks" |
| `/guides/items-and-tools` | 200 | 1 | — | ✅ "Tripod Camera: The Task Tool" |

## 6. GA4 与 Dashboard

- GA4 属性（`new-site.mjs` 自动创建）：`propertyId = 565117804`，`measurementId = G-3SPELMGGSS`
- 已写入 `backroomscodeyellowwiki/lib/seo-config.ts` 的 `googleAnalyticsId`
- 已注册 `dashboard/lib/sites.ts`，`check-dashboard-registry.mjs --site` exit 0
- 已回填飞书「站点台账(人工)2026-11」的 `站点` + GA4 两列
- 服务账号为 GA4 账号级编辑者，新属性自动继承读权限，无需逐属性授权

## 7. 人工缺口清单

| # | 缺口 | 谁做 | 说明 |
|--:|---|---|---|
| 1 | Adsterra 两个广告位（global / guide） | 人工 | 在飞书「站点台账(人工)」填两个 zone 代码；20:00 `sync-ledger-manual.mjs` 自动回填并部署。MUST NOT 手改 zones 文件或造 zone ID |
| 2 | GSC 属性与提交 | 人工 | `public/google12f8715471cef7b7.html` 已在线 200，但 GSC 属性是否已建需用 `node scripts/gsc-auth.mjs --status` 逐站对账；文件在位 ≠ 属性存在 |
| 3 | `public/icon.png` | 建站/后续 | 仍是模板图，非本作图标；不影响门禁，后续替换 |
| 4 | STATS-游戏站点统计.md / logs/build-history.json | 主 Agent 汇总 | 本 Agent 未改，避免与并行建站（mycopunk 等）冲突；站点已在 dashboard 注册 |
| 5 | 线上 WARN（title/desc 长度、canonical） | 不处理 | 按 2026-10-29 决定，canonical 与长度两项不阻塞、不返工 |

## 8. 改动文件列表

新增（全部为本站或本站交付物，未动其他站点）：

- `backroomscodeyellowwiki/`（整站，`node scripts/new-site.mjs` 生成）
- `backroomscodeyellowwiki/content/guides/*.md`（8 篇）
- `keyword-results/backroomscodeyellow-matrix.md`
- `keyword-results/backroomscodeyellow-sources.md`
- `logs/seo-fix-backroomscodeyellowwiki.md`（seo-check 生成）
- `logs/build-backroomscodeyellowwiki-2026-11-19.md`（本报告）

脚本自动改：

- `backroomscodeyellowwiki/lib/seo-config.ts`（GA4 ID，new-site 写入）
- `dashboard/lib/sites.ts`（站点注册，new-site 写入）
- `.agent/ga4-ids.json`（属性并入，new-site 写入）
- `logs/deploy-log.jsonl`（deploy 脚本追加）

未做：git commit / git push（按派单 MUST NOT）；未改其他站点、`lib/adsterra-zones.ts`、广告代码、`app/layout.tsx` 广告挂载。

## 9. 偏差与说明

1. **扫描简报的「攻略型词 38 / 独立词 37，占比 100%」**：词表实际大量是 release/console/ps5/xbox/crossplay/discord 信息词，页型分类被脚本统一标成 "1 Codes"。按派单要求，8 页攻略只写玩法词（beginner / multiplayer / entities / lost employee / tasks / items / map / FAQ），信息词全部收敛到 FAQ，未把信息词拆成 8 篇空页。
2. **Steam 商店 API 时通时断**：本次 `appdetails` 一次成功（HTTP 200）；Steam 新闻走 `api.steampowered.com` 的 `ISteamNews` 成功；新闻正文链接为 `steamstore-a.akamaihd.net/news/externalpost/...`（GET 200，可渲染）。Steam Community 讨论区在该 IP 上 HTTP 000，未使用。
3. **Steam 评测 API**：`appreviews` 端点 302 回商店页，未取到逐条评测；改用商店页官方行「50% of the 498 user reviews positive」+ Steamyze 的媒体分析（48% / 219 条），两者口径写清。
4. **评测数 498** 与派单一致；商店页标签 Mixed，已如实写入 FAQ 与 entities 页，不做正面化修饰。
5. **竞站差异化**：没有复刻其 guide/entities/levels/map 模板页；本站在「官方补丁可核验的机制 + 回程/联机/任务经济」上做深，并把竞站的实体名/关卡表标为无官方引用、不采信。
6. **元数据 keyword 清理**：部署后从 `lib/metadata.ts` 删掉了 `Backrooms: Code Yellow achievements`（本作无成就，appdetails `achievements=null`），并同步去掉模板残留的 boss 文案。源码已改，**未为这处再单独部署一次**（遵守「只部署一次」）；下一次台账回填触发部署时会带上。
