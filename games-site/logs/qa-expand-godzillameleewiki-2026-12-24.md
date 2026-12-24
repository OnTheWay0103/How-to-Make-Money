# QA (quick) — godzillameleewiki — 2026-12-24

## 范围

- 本轮变更：新增 1 篇 `content/guides/gigan-megalon-1v1-rumor-guide.md`；新增 1 个原创 SVG `public/images/godzilla-gigan-1v1-rumor-flow.svg`；未改任何既有页
- 线上：https://godzillameleewiki.vercel.app/guides/gigan-megalon-1v1-rumor-guide

## 结果

**QA: ✅ PASS（1/1）**

| 检查项 | 结果 | 证据 |
|---|---|---|
| Residue 扫描 | ✅ | `node scripts/check-site-residue.mjs godzillameleewiki` → `✓ godzillameleewiki 无模板残留`，exit 0；新 md / SVG 均 0 个 CJK 字符；无 `TODO/FIXME/lorem/TBD`；无他站游戏名/域名残留；未动既有页 |
| 虚构检测（具名实体/数值） | ✅ | 具名实体只有来源逐字支持的玩家名（Killerfrost45 / engineer gaming / Zockgunn / sydbarretlives / DeGugs）、Steam 指南作者（Player Perception / DEMIKS）、官方公告名与官方术语（G-Force Lab / Rumor / Research Project / DoppleGanger Research / Alien Investigations / Border「Atari Club」）；数值 12 / 6 each / 25,000 / 20,000 / 19 / 14 全部来自来源原文；未编造开发者引述、修复承诺或发布日期 |
| 引文核对 | ✅ | 正文引文对 2026-12-24 抓取的原始页面归一化/去标签后逐条命中：Steam 讨论 0/415058161127508259（12-22 帖，6 回复，标题「Win 1 v 1 matches with Gigan」与 OP「*Online is dead*」）、`Guía de desbloqueo de TODOS los Monstruos / All Monsters Unlock Requirements`（12-01，Orga 三行）、`100% гайд по достижениям`（11-19，12 раз / по 6 раз）、0/563675782653703957（12-08）、0/415057973179721934（12-20）、0/415058161127441508（12-21）、官方 12-21 公告与 12-22 hotfix、商店 appdetails；逐条脚本扫描 FOUND |
| 官方数据范围限定 | ✅ | 官方只写「Completion requirements for several rumors reduced.」「Unlock requirements for character rumors significantly reduced.」「Character unlock requirements list now scrolls」「Survival rumors now complete…」；**未**写逐条 Rumor 数值 → 正文与表格均标 `[Community]` / `[Unconfirmed]`，并写明「the notes did not publish per-rumor numbers」；12-22 hotfix 只改 arrow-key rebinding，正文写明「made no Rumor change」 |
| 内部一致性 | ✅ | 与 `unlock-all-monsters-guide`（Orga：Alien Investigations + Doppelganger Research + 八次 1v1）一致；新页明确两边拼写差异（Doppleganger vs Doppelganger）并把 12/6 数标为 pre-Dec-21 baseline；与 `december-21-update-patch-notes`（12-21 解锁变易）一致；与 `achievements-guide`（The Alien Double 是另一个成就）区分；与 `stages-guide`（Beyond the Boundary 不吃 1v1）一致，未冲突 |
| 来源 | ✅ | 10 条 frontmatter `sources` = Official 3 + Community 6 + Editorial 1；Community 6 条 = 4 条 Steam 讨论帖（0/415058161127508259、0/563675782653703957、0/415057973179721934、0/415058161127441508）+ 2 条 Steam 社区指南（3849345998、3842264288）；全部 URL + 日期 + 核实文本 |
| 写作规格 | ✅ | title 58 字符（40–60）；description 154 字符（140–160）；md H1 = 1（线上渲染 H1 = 1）；首段 56 词（40–60）；lint 口径 1,465 词（800–1,600，0 length WARN）；H2 9 / H3 0，无跳级 |
| 非文字元素 | ✅ | 原创 SVG 决策/流程图 `public/images/godzilla-gigan-1v1-rumor-flow.svg`（1200×560，英文标注，含 `<title>`/`<desc>`，0 CJK，xmllint 通过，线上 200 `image/svg+xml` 7,874 bytes，正文嵌入 + Figure 1 图注）；3 张表（4 行 / 5 行 / 7 行数据 + 表头，带来源标记）；未用竞品截图或 AI 假游戏画面 |
| 批量痕迹 | ✅ | 单篇新稿，非模板复制；无「同类只换名词」结构 |
| 内部链接与 related | ✅ | related 6 个（`unlock-all-monsters-guide` / `achievements-guide` / `december-21-update-patch-notes` / `beginner-guide` / `all-characters-guide` / `tier-list-guide`）均存在，块状数组；正文站内链接 9 处 / 6 个落点（unlock-all-monsters-guide ×3、december-21-update-patch-notes ×2、achievements-guide、beginner-guide、stages-guide、tier-list-guide）均存在 |
| 构建 | ✅ | `pnpm build` exit 0，`✓ Generating static pages (31/31)`，`/guides/gigan-megalon-1v1-rumor-guide` 已生成；构建产物 H1=1、H2=9、tables=3、`<tr>`=19、SVG 引用 2、ad container 1（`container-4aaf2e9fda99e4e5698f137acdc1702f`） |
| 部署 | ✅ | `NODE_OPTIONS=--require /tmp/vercel-dns-patch.cjs` 调用 `deploy-wiki-site.sh godzillameleewiki` exit 0（首次 Not authorized → whoami 刷新后自动重试成功）；新部署 `https://godzillameleewiki-ezgfcu81e-zhaoq0103s-projects.vercel.app`；alias 读取「未知」，按内容级验证确认；`logs/deploy-log.jsonl` 追加 1 行 `status:"ok"` |
| 线上验证 | ✅ | `dig @1.1.1.1 godzillameleewiki.vercel.app` → 216.198.79.131 / 64.29.17.131；`/guides/gigan-megalon-1v1-rumor-guide` HTTP 200（78,361 bytes）；title = `Godzilla Melee Remastered: Gigan & Megalon 1v1 Rumor Guide · Godzilla: Destroy All Monsters Melee Remastered Wiki`；description 命中；H1=1；H2=9；`<tr>`=19；SVG 引用 2；`Figure` ×2；正文含 `Win 12 1v1 fights as Megalon and Gigan`、`does not have to be online`；广告容器 1；`/images/godzilla-gigan-1v1-rumor-flow.svg` HTTP 200 `image/svg+xml` 7,874 bytes；sitemap 26 条含新 slug；`/guides` 列出新页；首页 200 |
| SEO 检查（本地） | ✅ | `node scripts/seo-check.mjs --site godzillameleewiki` → exit 0，ERROR 0 / WARN 1（S-CANONICAL-STATIC 存量） |
| SEO 检查（线上） | ✅ | `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` → exit 0，ERROR 0 / WARN 9（均存量：L-CANONICAL×4、L-TITLE-LEN×3、S-CANONICAL-STATIC×1、L-DESC-LEN×1；报告内无 `gigan-megalon` 条目）；无结构层 ERROR |
| 广告位（本地 / 线上） | ✅ | `node scripts/check-ad-slots.mjs godzillameleewiki` exit 0；`--live` exit 0，`共 1 站，通过 1，失败 0` |

## 诚实标注

- 12 次 1v1 / 每边 6 次来自 community 指南（Player Perception 12-01；DEMIKS 11-19），12-21 更新官方称「reduced」但未给逐条数字 → 正文全部标 `[Community]` / `[Unconfirmed]`，并提示「check the live text on your G-Force Lab screen first」。
- 「离线 / Custom 1v1 可以计入」来自 12-22 / 12-23 两条回复，标 `[Community]`；无人确认在线 1v1 计入 → 表格写为「nobody reported a confirmed online win toward it」。
- 「其它模式不加进度」是 OP 自述（`well i tried doing other modes and it never went up....im guessing its bugged`），只写为 OP 单帖报告，未写成事实。
- 「Destruction 模式最快」只来自一条回复（`Its best to run a destruction match...`），正文标 unconfirmed。
- 「Easy CPU」未被任何来源说 → 正文只写「Custom Battle 1v1」，不写难度建议。
- 「Doppleganger Research」拼写依来源；本站旧页用 Doppelganger，正文写明差异。
- 未引用任何玩家 ID 以外的个人信息；未把 12-21 公告的「unblockable」等它节内容混入本页。

## 已知限制（不阻断）

- 12-21/12-22 公告由 Steam News API 与公告页（`steamcommunity.com/games/4251460/announcements/detail/435323919973484259`、`.../1852363463753368`）抓取；`store.steampowered.com/news/app/4251460/view/435323919973484258` 本轮返回空，未采用。
- 本机 Reddit 403 不可达，无 Reddit 来源。
- `Steam Community Guide`（`sharedfiles/filedetails/?id=3849345998` 与 `id=3842264288`）为社区用户内容，已在 sources 标 `Community`。
- `logs/seo-fix-godzillameleewiki.md` 由检查脚本 `--report` 覆盖生成（ERROR 0 / WARN 9）。

## 未处理（按 2026-10-29 决定）

- canonical WARN、title/description 长度 WARN：不处理。
