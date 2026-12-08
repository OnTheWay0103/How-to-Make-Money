# 旧站维护补页执行结果 2026-12-08（第 2 轮）

队列：`logs/maintenance/2026-12-08/queue.json`（170 条，12 站，PV>100 且状态=加码/维持；生成于 14:18Z，与 `2026-12-08-r1` 的 157 条/12 站批次无重叠）

## 已处理（5 个页面级事项，去重后覆盖 32 条同义词行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| warhammersurvivorswiki | warhammer survivors tier list（312） | add-section（静态页） | `/tier-list` | 新增「Community Power Tiers (Launch Window)」：43 人 S/A/B/C 榜单、S 级 8 人逐条理由、榜单分歧说明、Sources | 8 行冠军表（Champion / Weapon / Why） |
| godzillameleewiki | what are the two largest cities in ...（278；另 10 条变体） | add-section | `/guides/stages-guide` | 新增 H2「What Are the Two Largest Cities…」：东京+大阪 vs 东京+旧金山两种口径、8 图总表、Yokohama 口径提醒 | 8 行关卡表（Stage / Setting / Map built around） |
| queensdomainwiki | queens domain top of tower of knowledge（147；另 4 条变体） | add-section | `/guides/tower-of-knowledge-walkthrough` | 新增 H2「The top of the Tower: Storm Gem and the rotating staircase」：路线、开关、Forbidden Archives Key、Raging Tempest 成就 | 6 行步骤表（Step / Where / What to do / Why） |
| warhammersurvivorswiki | warhammer survivors walkthrough（141） | new-page | `/guides/warhammer-survivors-stages-guide` | 新页：16 关全表、40K/AoS 两条解锁链、'Eavy Metal、Hobby Table、结局关、16 个秘密代码、未确认项 | 16 行关卡表 + 10 行 'Eavy Metal 表 |
| casualtiesunknownwiki | casualties unknown should i play paradise to unlock characters（89） | add-section | `/guides/characters-and-unlock-guide` | 新增 H2「Does playing on Paradise unlock characters?」：Paradise 是难度预设不是解锁条件；解锁靠用前一个角色通关 | 6 行预设表（Preset / What it changes / Effect on unlocks） |

## 跳过（9 条，详见 `skips.json`）

| 站点 | 关键词 | 分数 | 原因 |
|---|---|---:|---|
| godzillameleewiki | godzilla ... tier list | 231 | 已有完整 tier-list-guide，重复 |
| godzillameleewiki | how to use rage ... | 156 | combat-mechanics-guide 已有 H3 完整回答 |
| aincradwiki | echoes of aincrad max level | 91 | beginner-guide + progression-guide 已覆盖 |
| aincradwiki | can you dual wield ... | 70 | builds-guide 已有小节 + FAQ |
| casualtiesunknownwiki | casualties unknown character select | 89 | 角色页已覆盖，仅 Paradise 部分缺失（已补） |
| witchspirewiki | witchspire elements list | 45 | 有独立 elements-mechanics-guide |
| gonefishingwiki | gone fishing best starting perks | 45 | 已有 best-perks 页 |
| warhammersurvivorswiki | can you play warhammer solo | 40 | beginner-guide FAQ 已答 |
| phantomtowerwiki | phantom troupe / eternal sonata / naruto blazing tier list | 40 | 指向别的游戏，错配意图 |

## 验证证据

- `lint-guides.mjs`：4 站均 0 ERROR（godzilla 的 h1 与 queensdomain 的 length 为既有 WARN）
- `seo-check.mjs --live --report logs/seo-fix-<site>.md`：4 站 exit 0，ERROR 0
- `check-ad-slots.mjs --live`：4 站 exit 0
- 构建：4 站 `pnpm build` exit 0（casualties 需 `pnpm install --allow-build unrs-resolver`）
- 部署：4 站 `NODE_OPTIONS=--require /tmp/vercel-dns-patch.cjs ./deploy-wiki-site.sh` exit 0（本机 `api.vercel.com` 默认 IP 不可达，钉 76.76.21.9）
- 线上复验（`dig @1.1.1.1` + `curl --resolve`）：
  - godzilla `/guides/stages-guide` HTTP 200、H1=1、命中「two largest cities」
  - warhammer `/guides/warhammer-survivors-stages-guide` HTTP 200、H1=1、命中「Necropolis」；`/tier-list` HTTP 200、H1=1、命中「Community Power Tiers」
  - queensdomain `/guides/tower-of-knowledge-walkthrough` HTTP 200、H1=1、命中「Storm Gem」「Forbidden Archives Key」
  - casualties `/guides/characters-and-unlock-guide` HTTP 200、H1=1、命中「Paradise」「Unchipped」
  - warhammer sitemap 含新 slug `warhammer-survivors-stages-guide`（17 条 URL）
- 未新增/删除既有 URL，无 301 需求（唯一新 URL 为 warhammer stages 指南）

## 剩余队列

170 条未删行；本轮 5 个页面级事项去重覆盖 32 条同义词行，剩余 138 条。剩余中较明确的新意图包括武器/进化/faction tier list（warhammer）、neonabyss2、expeditionssamurai、bigwalk 等。

## 备注

- 队列把 tier list 任务的 targetPage 判成 `warhammer-survivors-bosses`（因静态 `/tier-list` 不在 `content/guides` 扫描范围，且「tier」命中了 Extremis tier）。实际规范页是 `/tier-list`，故直接增强该静态页，未改站点结构。
- SEO 报告按仓库规则写到 `logs/seo-fix-<site>.md`，未写 `.agent/`（`.agent/` 只放规则）。
