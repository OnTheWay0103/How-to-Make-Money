# Build Record — gunsofeschatonwiki — 2026-12-15

- **任务编号**: BUILD-2026-12-15-gunsofeschatonwiki
- **材料版本**: 2026-12-15 21:00 轮 daily-scan 队列 #2（appid 3734220，C 池 D+7，597 评测，独立词 81 / 攻略型 17，P_eff=2）
- **游戏**: Guns of Eschaton（Eschatology Entertainment / 4Divinity，soulslike FPS，2026-12-07/08）
- **站点**: `gunsofeschatonwiki/` → https://gunsofeschatonwiki.vercel.app
- **主 Agent 已完成的前置**: `scripts/new-site.mjs` 已生成站点、GA4 已建（G-FDX2K084GM / property 570015970）、dashboard 已注册、飞书台账已补行（广告位两列为空）

## 1. 接单校验（三道闸 + 竞争两段）

| 项 | 值 | 证据 |
|---|---|---|
| 闸门 1 需求 | 独立词 81 ≥ 20；攻略型词 17 ≥ 15 | `keyword-results/gunsofeschaton.md` 报告头（2026-12-15，请求失败 0） |
| 闸门 2 竞争 | P_eff = 2 < 3（探测 1 + SERP Fextralife 官方 wiki hub + gunsofeschatongame.wiki 136 URL） | 任务材料（2026-12-15 21:00 daily-scan 队列 #2，`logs/daily-scan-2026-12-15.md` 行 29 复核） |
| 闸门 3 内容可写 | 8 页素材齐全，每页 ≥2 源含 ≥1 官方 | `keyword-results/gunsofeschaton-sources.md` |
| 生命周期 | 长期候选（绿灯：多人/合作/在线 PvP + DLC；人工补判 Build/职业/卡组深度=有；红灯无） | 任务材料 + `logs/daily-scan-2026-12-15.md` 生命周期信号节 |

未改 `keyword-results/gunsofeschaton.md`，未重采关键词，未写 `CANDIDATE-POOL.md`，未改 `.agent/`。

## 2. 先矩阵、再素材、再写作

- 页面矩阵：`keyword-results/gunsofeschaton-matrix.md`（8 篇 P0 + `/tier-list` / `/faq` 填实方案 + 未建页型 + 逐页词条依据 + 简报冲突）
  - 分组 A 发售与购买（2 页）：`release-date-platforms`、`price-editions-dlc`
  - 分组 B 试玩（1 页）：`demo-guide`
  - 分组 C 玩法与构筑（3 页）：`beginner-guide`、`weapons-bullets-guide`、`hounds-builds`
  - 分组 D 多人（1 页）：`coop-crossplay`
  - 分组 E 评测与口碑（1 页）：`review-roundup`
  - 词表覆盖：86 条有效词条中 84 条映射到 8 篇 P0；`gamescom` 与 `aetos` 未建页并标 [Unconfirmed]；`codes` 不做（买断制、无兑换码，`--no-codes` 生成）
- 素材源：`keyword-results/gunsofeschaton-sources.md`（O1–O8 官方 / E1–E3 编辑媒体 / B1–B4 社区；每页单节 ≥2 源含 ≥1 官方，逐条 URL + 抓取日期 2026-12-15；文末 18 条事实缺口清单）

## 3. 首批 8 篇（P0）词数与非文字元素

| slug | category | 词数 | title 字符 | desc 字符 | 首段词数 | 非文字元素（markdown 数据表，行数=数据行） | sources（O/C/E） |
|---|---|---:|---:|---:|---:|---|---|
| release-date-platforms | Release | 1,205 | 49 | 151 | 51 | 5 个表：5 / 4 / 6 / 6 / 9 行 | 4 Official / 0 Community / 0 Editorial |
| price-editions-dlc | Buying | 1,233 | 46 | 155 | 53 | 4 个表：4 / 8 / 2 / 3 行（含 8 行 Pay to Lose 表） | 4 Official / 0 / 0 |
| demo-guide | Demo | 1,280 | 50 | 160 | 48 | 3 个表：5 / 9 / 7 行 | 4 Official / 0 / 0 |
| beginner-guide | Beginner | 1,582 | 55 | 158 | 40 | 3 个表：7 / 5 / 3 行 | 3 Official / 1 Community / 0 |
| weapons-bullets-guide | Combat | 1,431 | 47 | 157 | 50 | 5 个表：7 / 8 / 6 / 5 / 3 行 | 4 Official / 1 Community / 0 |
| hounds-builds | Builds | 1,440 | 52 | 155 | 48 | 4 个表：6 / 6 / 7 / 5 行 | 2 Official / 1 Community / 1 Editorial |
| coop-crossplay | Multiplayer | 1,406 | 53 | 157 | 47 | 4 个表：7 / 7 / 8 / 6 行 | 4 Official / 0 / 0 |
| review-roundup | Reviews | 1,243 | 52 | 159 | 45 | 3 个表：7 / 4 / 6 行 | 2 Official / 1 Community / 2 Editorial |
| **合计** | | **10,820** | | | | 全部 ≥1 个 ≥5 行有列头数据表（禁止竞品截图 / AI 假图） | 每篇 ≥1 Official |

- 所有guide frontmatter `updated: 2026-12-15`、`date: 2026-12-15`、`version: 1.0`、`related` 块状数组、`sources` 含 Official/Community/Editorial 三层与 URL。
- 正文 1 个 markdown H1（`# 标题`），H2/H3 不跳级；内部链接每篇 3–7 条。
- 数字全部带来源或 [Unconfirmed]/[Community]；事实基准日 2026-12-15。

## 4. 模板路由与首页填实

| 文件 | 填实内容 |
|---|---|
| `app/faq/page.tsx` | metadata title `Guns of Eschaton FAQ: Release Date, Price and Platforms`、description 140+；`FAQ_ITEMS` 12 条（release date、platforms、price、Pay to Lose DLC、demo、co-op/crossplay、couch co-op、invasions、character creation、weapons/bullets、Game Pass/physical、scores/length）；FAQPage JSON-LD；底部来源 + 8 篇内链 |
| `app/tier-list/page.tsx` | metadata title `Guns of Eschaton Tier List: What to Learn First`、description；`PRIORITY_TIERS` 6 层（S Cherokee Codex & weak points；A Parry and dash；A- Manual reload and hammer；B Bullet choice / cylinder；B- Hounds' Camp / build layers / three sacramental paths；C PvP invasions），说明衡量什么（编辑学习优先级，非数值榜），含 System Comparison Table 与 Sources 段（Official + Community + Editorial，URL + checked 2026-12-15，≥2 独立来源含官方）；`S-PLACEHOLDER` 0 |
| `app/page.tsx` | `FAQ_ITEMS` 8 条（短答）+ FAQPage JSON-LD；`QUICK_LINKS` 改指 `beginner-guide` / `weapons-bullets-guide` / `/faq`；首页 Start Here 仍自动读最近 6 篇 guide（模板无 `FEATURED_GUIDES` 数组，未强改） |
| `content/home-content.md` | 新建：frontmatter title/description + 站点总览 + 8 篇链接 + 3 个 hotfix / demo 回归说明 |
| `lib/schema.ts` | 已核对：游戏名 Guns of Eschaton、Steam URL `https://store.steampowered.com/app/3734220/`、author Eschatology Entertainment、publisher 4Divinity、datePublished 2026-12-07、platform Steam/PC（new-site 已写对，未改） |
| `lib/seo-config.ts` | 已核对：name `Guns of Eschaton Wiki`、url `https://gunsofeschatonwiki.vercel.app`、googleAnalyticsId `G-FDX2K084GM`、googleAdsenseId '' |
| `components/Header.tsx` / `Footer.tsx` / 信任页 | 已核对站名/域名/开发商/发行商/邮箱正确；无 AdSense 注入；与参考站 stagetourwiki 同结构 |
| `lib/adsterra-zones.ts` | **未改**（按 MUST NOT；`global` / `guide` 仍空，等待飞书台账两列人工填写，20:00 自动回填） |

## 5. 事实核验与简报冲突（以官方源为准）

1. **DLC 数量**：简报写「DLC 2 个（Steam 页面有 DLC 记录）」。实测 Steam appdetails `dlc: [4876450, 5130460]`：4876450 是 **Guns of Eschaton - Pay to Lose DLC**（type dlc，$10.99，Dec 7 2026）；5130460 是 **Guns of Eschaton Demo**（type demo，免费，Oct 5 2026）。**实际 1 个付费 DLC + 1 个 Demo**；正文与 FAQ 明确澄清，不写「两个 DLC」。
2. **评测分数**：简报写 Metacritic 77 / OpenCritic 73。2026-12-15 直接读取 Metacritic 页面为 **PC 76（16 critic reviews）/ PS5 71（9 critic reviews）/ Xbox Series X Not yet scored（5 critic reviews）/ user 8.0（22 ratings）**；OpenCritic 未能直接读取，标 [Unconfirmed]。Steam 商店页 HTML 读取为 **Mostly Positive，73% of 597 reviews**。
3. **发售日**：Steam appdetails `release_date: Dec 7, 2026`；官方新闻稿（2026-10-15 / 12-08）、PS Store、Xbox Store = **December 8, 2026**（PC/PS5/Xbox Series X|S 同步）。正文并列两口径，不擅自只写一个。
4. **跨平台冲突**：Xbox Store 能力标签写 “Xbox cross-platform multiplayer and co-op”，但 Steam 官方公告 2026-12-08 / 12-10 / 12-14 三次明确 **no crossplay / same platform** → 正文以官方公告为准并标出冲突。
5. **PS5 在线人数**：PS Store 写 up to three online players；Xbox 写 online co-op 2-2 / online multiplayer 2-3；官方合作公告写 2 人 co-op → 正文写 2 人 co-op + 第 3 人可能是入侵者（[Unconfirmed]）。
6. **Hounds 六原型 / 支线 / 三条 path 名称**：官方只确认 Hounds 存在、three sacramental paths 数量、Character Customization 标签，未列名称；Creative Bloq 评测确认 "six Hounds"；六名/塔罗/武器/支线来自社区（GameTrek 2026-12-11、gunsofeschatongame.wiki、Into Indie Games）→ 全站标 Community / [Unconfirmed]。
7. **游戏引擎**：官方 devlog Part 1 写 "prototyping, testing, and implementation in Unreal Engine" → Unreal Engine [Official]。
8. **Steam Deck**：appdetails 与商店 HTML 无 Deck 字段/徽章 → [Unconfirmed]；社区称 Unsupported，仅标 Community。
9. **游戏时长**：官方商店未公布；第三方评测约 20–30 小时 → [Community/Unconfirmed]。

## 6. 验证命令与结果（均在 games-site 目录）

| 步骤 | 命令 | exit | 结论 |
|---|---|---:|---|
| 1 | `node scripts/check-site-residue.mjs gunsofeschatonwiki` | 0 | ✓ 无模板残留 |
| 2 | `node scripts/lint-guides.mjs gunsofeschatonwiki` | 0 | 8 篇全部通过（0 ERROR / 0 WARN；首次 1 WARN tbd 已改词） |
| 3 | `node scripts/seo-check.mjs --site gunsofeschatonwiki` | 0 | ERROR 0 / WARN 1（S-CANONICAL-STATIC 已知） |
| 4 | `node scripts/check-ad-slots.mjs gunsofeschatonwiki` | 1 | ❌ `zone global/SocialBar 无广告 ID` + `zone guide/NativeBanner 无广告 ID`（飞书人工台账两列为空；按 MUST NOT 未改 `lib/adsterra-zones.ts`；layout/PageAdBanner/GuideLayout 渲染层挂载正确） |
| 5 | `cd gunsofeschatonwiki && pnpm install && pnpm build` | 0 | install 1.1s；build ✓ Compiled successfully，21/21 static pages（8 guides + 8 static routes + 404 + robots + sitemap） |
| 6 | `vercel link --yes --project gunsofeschatonwiki`（带 DNS patch） | 0 | `.vercel/project.json`: projectName=gunsofeschatonwiki, projectId=prj_RCJ3ZapjrLxuX5bIZbJWqYimxvDm, orgId=team_Mwrd2QP7hPgKN6pawiY5tOCm；生成 `.env.local`（.gitignore 已忽略） |
| 7 | `./deploy-wiki-site.sh gunsofeschatonwiki`（带 DNS patch） | 0 | 第 0/0b/0d 步通过；首次部署 `https://gunsofeschatonwiki-r4y92ht1i-zhaoq0103s-projects.vercel.app`，后续修正文案两次重部署（末次 `https://gunsofeschatonwiki-lbo5ffaff-zhaoq0103s-projects.vercel.app`）；alias inspect 3 次取不到 → 已知现象，改做内容级验证；`logs/deploy-log.jsonl` 追加 3 条 ok 记录（22:17:03 / 22:18:55 / 22:20:46，均 `site: gunsofeschatonwiki`, `status: ok`, `url: https://gunsofeschatonwiki.vercel.app`） |
| 8 | `node scripts/seo-check.mjs --site gunsofeschatonwiki --live --report logs/seo-fix-gunsofeschatonwiki.md` | 0 | ERROR 0 / WARN 13（L-TITLE-LEN 5、L-CANONICAL 4、L-DESC-LEN 3、S-CANONICAL-STATIC 1；无 S-PLACEHOLDER）；报告已写 `logs/seo-fix-gunsofeschatonwiki.md` |
| 9 | `node scripts/check-ad-slots.mjs gunsofeschatonwiki --live` | 1 | 同步骤 4 静态失败（zone ID 空）；live 分支未执行 |
| 10 | `node scripts/check-dashboard-registry.mjs --site gunsofeschatonwiki` | 0 | ✓ 已在 dashboard 注册 |
| 11 | 线上逐页 curl 验证（dig @1.1.1.1 → IP → `curl --resolve`） | — | 8 篇全 HTTP 200 / H1=1 / title 正确；`/` `/faq` `/tier-list` 200 / H1=1；sitemap 16 条 `<loc>`、含全部 8 个 guide slug；robots 200；`google12f8715471cef7b7.html` 200；内容标记（beginner 新句、hounds Community 标注、coop 3.6% 数据）全部命中 |
| 12 | QA quick | — | `logs/qa-build-gunsofeschatonwiki-2026-12-15.md`：内容 ✅ PASS 8/8，无 🔴；1 项 🟡 待人工（广告位 zone ID）；SEO WARN 13 非阻断 |

线上验证 IP（2026-12-15，CDN 轮换）：`216.198.79.3` / `64.29.17.195` / `216.198.79.67`；末次全量复验用 `216.198.79.67`。

线上 8 篇结果：

| slug | HTTP | H1 | 渲染 title |
|---|---|---:|---|
| release-date-platforms | 200 | 1 | Guns of Eschaton Release Date and Platforms Guide · Guns of Eschaton Wiki |
| price-editions-dlc | 200 | 1 | Guns of Eschaton Price, Editions and DLC Guide · Guns of Eschaton Wiki |
| demo-guide | 200 | 1 | Guns of Eschaton Demo Guide: Length, Boss and Tips · Guns of Eschaton Wiki |
| beginner-guide | 200 | 1 | Guns of Eschaton Beginner Guide: Combat and First Hours · Guns of Eschaton Wiki |
| weapons-bullets-guide | 200 | 1 | Guns of Eschaton Weapons and Bullet Types Guide · Guns of Eschaton Wiki |
| hounds-builds | 200 | 1 | Guns of Eschaton Hounds, Builds and Characters Guide · Guns of Eschaton Wiki |
| coop-crossplay | 200 | 1 | Guns of Eschaton Co-op, Crossplay and Invasions Guide · Guns of Eschaton Wiki |
| review-roundup | 200 | 1 | Guns of Eschaton Review Roundup and Player Reception · Guns of Eschaton Wiki |

## 7. 配置与记录

- **GA4**: measurement ID `G-FDX2K084GM`，property ID `570015970`（`lib/seo-config.ts` 已写、dashboard 已注册）。
- **GSC 验证文件**: `public/google12f8715471cef7b7.html` 线上 200；sitemap 自动提交脚本每日定时轮处理。
- **Dashboard**: `check-dashboard-registry` exit 0。
- **广告位**: `lib/adsterra-zones.ts` 仍为空（`global` / `guide`）；飞书「站点台账(人工)2026-12」行存在（GA4 两列已填、GSC/广告位列为空）；`adsterra-sync.mjs` dry-run 报 0 行广告位代码，无注入可做。
- **未改共享台账/统计文件**: 因同轮并行 redball4wiki，未改 `STATS-游戏站点统计.md`、`logs/build-history.json`、`logs/qa-issues-2026-12-15.json`、未跑 `feishu-report --qa --apply`；也未改 `logs/deploy-log.jsonl`（脚本自动追加）。
- **规范**: 未 `git add/commit/push`；未改其他站点、`.agent/`、`CANDIDATE-POOL.md`、`keyword-results/gunsofeschaton.md`；未删页/加 noindex。

## 8. 遗留问题 / 待人工项

1. **广告位两列（人工）**：在飞书「站点台账(人工)2026-12」gunsofeschatonwiki.vercel.app 行填 `广告位1-SocialBar-code` 与 `广告位2-NativeBanner-code` → 20:00 `sync-ledger-manual` 回填 + 部署后跑 `node scripts/check-ad-slots.mjs gunsofeschatonwiki --live` 复验。回填前线上页面无广告容器（与模板空初始化一致）。
2. **台账成本三列 / 人工小时**：未回填（任务未要求、主 Agent 统一收口）。
3. **STATS / build-history / 飞书 QA 问题表**：未改（共享文件，避免与并行子 Agent 冲突），请主 Agent 统一收口。
4. **待官方/后续核实项**：三条 sacramental paths 名称、Hounds 官方名称、自由外观创建器、完整武器/Boss 列表与数值、Steam Deck 评级、流程时长、主机 Demo、区域定价、实体版、Gamescom 2026 → 已在各页标 [Unconfirmed]/[Community]，D+30 复盘时更新。
5. **品牌词 SEO WARN**：`/` `/guides` `/faq` `/tier-list` 的 title/desc 长度与静态页 canonical 属口径 WARN（2026-10-29 决定暂不处理）；`/faq` 渲染 title 79 字符（metadata 55 + 站名后缀）。
6. **D+30 补页计划**：按矩阵 P1 候选（独立 bosses 页、Steam Deck/performance 页、achievements、quests 扩页）视 GSC 搜索词决定。
