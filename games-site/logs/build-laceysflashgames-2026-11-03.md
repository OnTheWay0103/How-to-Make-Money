# BUILD-1103 建站报告 — Lacey's Flash Games Wiki

日期：2026-11-03
执行：建站协调员（new 模式） + QA quick
候选：#194 Lacey's Flash Games，评分 15（需求 3 / 竞争 4 / 内容 4 / 生命周期 4），见 `keyword-results/selection-2026-11-02.md` §3.11

## 1. 站点信息

| 项 | 值 |
|---|---|
| 站点目录 | `/Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site/laceysflashgameswiki` |
| 线上地址 | https://laceysflashgameswiki.vercel.app |
| 本次部署 | https://laceysflashgameswiki-4mjw9bisg-zhaoq0103s-projects.vercel.app |
| 游戏 | Lacey's Flash Games |
| Steam App ID | 3459340（Demo 为独立 App 3492230） |
| 开发商 | ghosttundra |
| 发行商 | Euroclipse / Brand New Groove |
| 发售日 | 2026-10-31（Steam 官方页） |
| 价格 | US$24.99，首发 15% 折扣约 US$21.24 至 2026-11-07 |
| 类型 | 心理恐怖 / 点击解谜 / 多结局，买断制，无内购 |
| 生成方式 | `node scripts/new-site.mjs` + `templates/wiki-base`，未复制任何在运营站 |
| 日报关键词 | 55 个有效词，锚定率 85.9%，攻略型意图 9/55 = 16.4% |

## 2. 页面与字数

6 篇首发攻略，全部 ≥1,200 词，合计 8,923 词（正文按空白分词，含表格文本）。

| 页面 | 文件 | 页型 | 词数 | title 长度 | description 长度 |
|---|---|---|---:|---:|---:|
| Codes & ARG | `content/guides/codes-and-arg-secrets.md` | Secrets & ARG | 1,463 | 49 | 157 |
| Beginner Guide | `content/guides/beginner-guide.md` | Beginner | 1,508 | 55 | 155 |
| Walkthrough & Endings | `content/guides/walkthrough-all-endings.md` | Walkthrough | 1,626 | 51 | 153 |
| Characters | `content/guides/characters-guide.md` | Characters | 1,625 | 58 | 157 |
| All Minigames | `content/guides/all-minigames-list.md` | Reference | 1,362 | 47 | 154 |
| FAQ | `content/guides/faq.md` | FAQ | 1,339 | 57 | 150 |
| **合计** | | | **8,923** | | |

另落地静态页：`/`、`/faq`、`/tier-list`、`/guides`、`/about`、`/contact`、`/privacy`、`/terms`。`/tier-list` 为站内原创优先级页（按剧情/隐藏内容排序，不是战力榜），用于承接 minigame 相关长尾。

## 3. 矩阵与素材

- 矩阵：`/Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site/keyword-results/laceysflashgames-matrix.md`
  - MECE 分组：A 入口与事实 / B 故事与角色 / C 11 个小游戏 / D 秘密与 ARG
  - P0 6 行、P1 7 行、P2 4 行；无 `gameplay` / `general` 空类
  - P0 覆盖率 100%（`keyword-coverage.mjs --check` exit 0）
  - P1 已落地 4/7（D+30 要求 ≥70%，当前 57%，剩余 petshop-hidden-ending / story-explained / patch-notes 留待扩词）
- 素材：`/Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site/keyword-results/laceysflashgames-sources.md`
  - 每页 ≥2 个独立来源、≥1 个官方来源
  - 官方：Steam 商店页 3459340、Demo 页 3492230、in-universe 站点 `laceygames.com.br`
  - 社区/编辑：ggames.com.br、Steam Community 帖、namu.wiki、Fandom、Speedrun、goood.games、Backloggd、SteamDB
  - 冲突已记录：发售日 10-27 vs 10-31（采用 Steam 官方 10-31）；评测 183/48% vs 386/64%（采用 2026-11-03 最新值）；美元/人民币价并存
  - 无法直连的来源已标「WebSearch 摘要，未全文抓取」，未伪装成全文核验

差异化口径：不与 312 页四语厚站 `laceysflashgames.wiki` 拼覆盖，主打 ARG/隐藏结局与中文用户问题；未经验证的内容标 `[Unconfirmed]` 或省略。

## 4. GA4 与看板

| 项 | 值 |
|---|---|
| GA4 propertyId | 562144586 |
| GA4 measurementId | G-TPS5ZGGW8Y |
| `lib/seo-config.ts` | 已由脚本写入 `G-TPS5ZGGW8Y` |
| 飞书「站点台账(人工)」 | 已补行并回填两个 GA4 列 |
| Dashboard 注册 | exit 0（`check-dashboard-registry.mjs --site laceysflashgameswiki`） |
| Dashboard 显示名 | `Lacey's Flash Games Wiki`（修正了自动化按单引号截断成 `Lacey` 的问题） |

GA4 属性由 `scripts/ga4-create-property.mjs` 自动创建，未人工建属性、未手改 GA4 ID。

## 5. 构建与检查

| 检查 | 命令 | 结果 |
|---|---|---|
| 安装 | `pnpm install` | 通过（有 `unrs-resolver` ignored-builds 警告，不影响） |
| 构建 | `pnpm build` | exit 0，19 个静态页面 |
| 攻略 lint | `node scripts/lint-guides.mjs laceysflashgameswiki` | 6 篇全部通过 |
| 模板残留 | `node scripts/check-site-residue.mjs laceysflashgameswiki` | 无残留，exit 0 |
| 本地 SEO | `node scripts/seo-check.mjs --site laceysflashgameswiki` | ERROR 0 / WARN 1，exit 0 |
| 线上 SEO | `node scripts/seo-check.mjs --site laceysflashgameswiki --live --report .agent/seo-fix-laceysflashgameswiki.md` | ERROR 0 / WARN 12，exit 0 |
| 部署 | `./deploy-wiki-site.sh laceysflashgameswiki` | exit 0，主域 HTTP 200 |
| 生产 alias | `vercel inspect laceysflashgameswiki.vercel.app` | 指向本次部署 `dpl_6nPSPb73HKPDbavHKLNbWjvSS4m3`，target=production，status=Ready |

部署前补充：`new-site.mjs` 不创建 Vercel 项目，新站首次部署前需执行
`vercel link --yes --project laceysflashgameswiki --scope team_Mwrd2QP7hPgKN6pawiY5tOCm`
生成 `.vercel/project.json`，否则 `deploy-wiki-site.sh` 会因缺少项目关联退出。项目 rootDirectory 保持为空。
| 看板注册 | `node scripts/check-dashboard-registry.mjs --site laceysflashgameswiki` | exit 0 |
| 关键词覆盖 | `node scripts/keyword-coverage.mjs --slug laceysflashgames --check` | P0 6/6 = 100%，exit 0 |
| 广告位 | `node scripts/check-ad-slots.mjs laceysflashgameswiki` | **exit 1，见第 7 节人工缺口** |

线上 SEO WARN 均为项目 2026-10-29 决定暂不处理的两类：静态页 canonical 缺失、静态页/攻略页 title 与 description 因布局追加站点名而超长。无 ERROR。

## 6. 线上复验

DNS 说明：本机对 `*.vercel.app` 有污染，使用 `dig @1.1.1.1` 取真实 IP 后 `curl --resolve` 复验。

| URL | HTTP | H1 数 |
|---|---:|---:|
| `/` | 200 | 1 |
| `/faq` | 200 | 1 |
| `/tier-list` | 200 | 1 |
| `/guides` | 200 | 1 |
| `/about` | 200 | 1 |
| `/contact` | 200 | 1 |
| `/privacy` | 200 | 1 |
| `/terms` | 200 | 1 |
| `/guides/codes-and-arg-secrets` | 200 | 1 |
| `/guides/beginner-guide` | 200 | 1 |
| `/guides/walkthrough-all-endings` | 200 | 1 |
| `/guides/characters-guide` | 200 | 1 |
| `/guides/all-minigames-list` | 200 | 1 |
| `/guides/faq` | 200 | 1 |
| `/sitemap.xml` | 200 | — |
| `/robots.txt` | 200 | — |
| `/google12f8715471cef7b7.html` | 200 | — |

Sitemap 共 14 条 URL，覆盖全部 6 篇攻略与 8 个静态页，无遗漏。

## 7. 人工缺口（不伪造、不绕过）

1. **Adsterra 两个广告位 ID 未填**（阻塞 `check-ad-slots` exit 0）
   - 现状：`global/SocialBar` 与 `guide/NativeBanner` 均无广告 ID，线上 HTML `container-` 数为 0。
   - 原因：广告位唯一入口是飞书「站点台账(人工)」两列，由 20:00 `sync-ledger-manual.mjs` 调 `adsterra-sync.mjs` 写入并部署。Agent 不得手改 `lib/adsterra-zones.ts`，也不得编造广告代码。
   - 处理：请人工在飞书人工表填入该站两个位的 Adsterra 代码；当日 20:00 回填脚本会自动写入并只部署有改动的站。填完后复跑 `node scripts/check-ad-slots.mjs laceysflashgameswiki --live`。
2. **GSC 提交**：验证文件已随模板生成且线上 200，但 GSC 后台「添加资源 + 提交 sitemap」需人工完成。
3. **站点图标**：`public/icon.png` 仍是模板占位图（512×512），需替换为该站图标后重新部署。
4. **P1 页面**：petshop-hidden-ending、story-explained、patch-notes 尚未写，D+30 前补到 P1 ≥70%。

## 8. QA quick 结论

- 模板残留：通过
- 内容抽样：6 篇中抽读 4 篇（codes、faq、beginner、characters，67%），事实与来源一致，社区内容有标注
- 写作规格：6 篇均 1 个 H1、首段直答、title 47–58、description 150–157、正文 ≥1,200 词
- 矩阵覆盖：P0 100%
- 来源：每页 ≥2 来源且 ≥1 官方
- 广告位：**1 个 🟡**（人工 ID 未填，非代码/渲染层缺陷；layout 层已正确挂载，填入 ID 即生效）
- 内容层 🔴：0
- 结论：**内容与结构 PASS；广告位待人工回填**

## 9. 改动文件（绝对路径）

新增：
- `/Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site/keyword-results/laceysflashgames-matrix.md`
- `/Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site/keyword-results/laceysflashgames-sources.md`
- `/Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site/laceysflashgameswiki/`（整站，含 6 篇攻略）
- `/Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site/.agent/build-laceysflashgames-2026-11-03.md`
- `/Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site/.agent/seo-fix-laceysflashgameswiki.md`（seo-check 生成）

修改：
- `/Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site/dashboard/lib/sites.ts`（GA4 脚本新增条目；显示名由 `Lacey` 修正为 `Lacey's Flash Games Wiki`）
- `/Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site/docs/agents/04-Profile-建站协调员.md`（部署规则补「新站首次部署前 vercel link」一条，规则闭环）
- `/Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site/.agent/ga4-ids.json`（GA4 脚本写入）
- `/Users/zhaoq0103/DEV/Personal/How-to-Make-Money/games-site/.agent/deploy-log.jsonl`、`.agent/ledger-sync-log.jsonl`（脚本日志）

生成站的 `lib/seo-config.ts` 仅由 GA4 脚本写入 measurementId；另因 `new-site.mjs` 把含撇号的站名代入单引号字符串导致 10 个 TS/TSX 文件语法错误，做了纯引号修复（单引号改双引号，未改任何值、未编造 ID）。`lib/adsterra-zones.ts` 未手改。

## 10. 未执行

- 未运行 `git commit` / `git push`（按任务要求交主 Agent 统一提交）。
- 未建第二个站。
- 未删页面、未加 noindex 规避检查。
