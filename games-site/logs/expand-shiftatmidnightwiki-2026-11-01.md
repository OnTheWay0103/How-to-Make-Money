# EXPAND-2026-11-01-B — shiftatmidnightwiki

## 结论

- 状态：✅ 完成（写作 + 构建 + 部署 + 线上验证）
- 新页 slug：`pets-guide`
- 标题：Shift At Midnight Pets Guide: What Pets Do & Which to Pick（58 字符）
- description：159 字符
- 正文：1,490 词（任务口径 800–1500），1 个 H1，首段 59 词，站内链接 5 条
- 线上：https://shiftatmidnightwiki.vercel.app/guides/pets-guide → HTTP 200

## 选题（玩家问题）

**「Shift At Midnight 的宠物到底干什么用？四个怎么选、要花多少钱、会不会死？」**

三条路径收敛到同一个缺口：

1. **搜索需求（Google Suggest，2026-11-01，hl=en&gl=us，裸词）**：
   `shift at midnight pets` 下拉出 `pets what do they do` / `pet abilities` / `pet options` /
   `pet differences` / `all pets` / `pet surgery` / `pet bills` / `pet dies` / `pet names`；
   `shift at midnight what` 下 `what do the pets do`；`shift at midnight can` 下 `can your pet die`。
   十余个变体指向同一簇意图，不是单一长尾。
2. **站内空白**：37 篇里没有宠物页。`characters-guide` 只有一行「你开局收养的伙伴」，
   `money-guide` / `endings-guide` 只处理 $250 手术与结局，`endless-mode-guide` 未提宠物购买。
   没有任何一篇回答「解锁后它做什么」。
3. **玩家反馈（Reddit，经 PullPush 档案 API 读取）**：玩家把宠物医疗线当成主要痛点——
   「I can't ever scrap enough together to save my pet in the end」（2026-08-17，solo 流程全做对，
   Night 13 只有 $230）、「How can I reach the true ending? I never have enough money…
   pay for the surgery」（2026-08-23）、「If you are having trouble getting enough money for
   your pet… accept every sale and not shoot the doppelgangers」（2026-08-11）。

**查重结论**：与 `money-guide`（怎么攒 $250）、`endings-guide`（结局分支）意图不同——
本篇答的是「宠物系统本身」：四个选项、解锁条件、实际作用、Endless 里的形态。

## 素材源（≥2 独立 + ≥1 官方）

| # | Tier | 来源 | URL | 日期 |
|---|---|---|---|---|
| 1 | Official | Steam 公告「I added PETS to Shift At Midnight!」——四个选项（cat / husky / puppy / goose）、前三班次内付药费、成功解锁「best perk in the game」、宠物巡店并清理顾客（及其尸体）留下的部分脏污 | https://steamcommunity.com/games/3722330/announcements/detail/1836506165580910 | 2026-07-08 |
| 2 | Official | Steam 公告「30 NEW CUSTOMERS + MORE」——`You can now purchase your pet for the store in ENDLESS MODE`；同补丁 `Removed quota, personal funds, and pet info from the End Of Day Report in ENDLESS MODE` | https://steamcommunity.com/games/3722330/announcements/detail/1842212951313679 | 2026-09-01 |
| 3 | Official | Steam 公告「15 CUSTOMERS + BUG FIXES」——`Equalized product prices so getting true ending is less RNG` | https://steamcommunity.com/games/3722330/announcements/detail/1841579228665914 | 2026-08-20 |
| 4 | Community | shiftatmidnight.wiki 宠物页（四选项、无能力差异、$20/$40 账单说法） | https://shiftatmidnight.wiki/guide/pets/ | 2026-11-01 抓取 |
| 5 | Community | Reddit「I can't ever scrap enough together to save my pet in the end」 | https://www.reddit.com/r/ShiftAtMidnight/comments/1vqdl56/i_cant_ever_scrap_enough_together_to_save_my_pet/ | 2026-08-17 |
| 6 | Community | Reddit「How can I reach the true ending? I never have enough money…」 | https://www.reddit.com/r/ShiftAtMidnight/comments/1vw4rdq/how_can_i_reach_the_true_ending_i_never_have/ | 2026-08-23 |
| 7 | Community | Reddit「If you are having trouble getting enough money for your pet…」 | https://www.reddit.com/r/ShiftAtMidnight/comments/1vlxlqx/if_you_are_having_trouble_getting_enough_money/ | 2026-08-11 |
| 8 | Editorial | 宠物「不做什么」清单、账号分离流程、三班次清单 | 本站 | 2026-11-01 |

采集说明：

- `store.steampowered.com` 仍按 DNS 污染流程处理（`dig @1.1.1.1` 取 IP + `curl --resolve`），
  商店页 200 抓到（appdetails / RSS / ISteamNews API 均可用）。
- `store.steampowered.com/appreviews` 仍 302 到商店首页（本机 IP 对该端点封锁）；
  `steamcommunity.com` 直连 000；`www.reddit.com` 403 → 改用 PullPush 档案 API 读取原帖
  （permalink 均指向真实帖子）。
- 竞对页给出的 **$20 首诊 / $40 复诊** 只有单一来源，官方无、第二独立源无 → 本篇不当作事实，
  正文明确写出「只出现在一处，不予复述」，并列进 unconfirmed 表。

## 内容自检

| 项 | 值 |
|---|---|
| title | 58 字符（40–60） |
| description | 159 字符（140–160） |
| H1 | 1 |
| 首段 | 59 词（40–60） |
| 正文 | 1,490 词（800–1500，项目口径 ≥1200） |
| 站内链接 | 5 条：shop-rating-cleaning-guide / beginner-guide / money-guide / endings-guide / endless-mode-guide |
| 标注体系 | [Official] / [Community] / [Editorial] / [Unconfirmed] 与站内既有页一致 |

同步修正（内容层，1 处事实错误 + 1 条内链）：

- `characters-guide.md`：宠物选项由「cat, dog, or goose」改为「cat, husky, puppy, or goose」，
  依据官方 2026-07-08 公告（原写法少了 puppy、把 husky 归成泛称 dog）。
- `endings-guide.md`：宠物线小节点加内链指向 `/guides/pets-guide`。

## QA quick

- **虚构检查**：全部名词性事实（四个动物、三班次窗口、清理行为、Endless 购买）均能在官方公告原文找到；
  $250 手术与 Shift 3 药费沿用站内既有社区口径；竞对的 $20/$40 未采用。
  未新增任何 Boss/武器/数值；未声称宠物能识破分身或参战（明确写「不能」）。
- **一致性**：与 `money-guide`（个人现金 vs 店铺现金）、`endings-guide`（True / Grave Decision /
  Empty Home）口径一致；修改 `characters-guide` 的物种列表后全站无「cat, dog」残留。
- **残留**：`check-site-residue.mjs` exit 0，无他站游戏名。
- **诚实标注**：缺窗口后果、中途死亡、改名换宠、co-op 多宠物、Endless 售价均标 [Unconfirmed]。
- **AI 套话**：无 "In the world of" / "Whether you're a" 类句式。

## 检查与部署结果

| 命令 | exit | 结果 |
|---|---|---|
| `node scripts/lint-guides.mjs shiftatmidnightwiki` | 0 | 0 ERROR / 24 WARN（WARN 全为存量页「无 markdown H1」，新页不在列表） |
| `pnpm install && pnpm build` | 0 | 51/51 静态页生成，`/guides/pets-guide` 出现在路由表 |
| `node scripts/check-site-residue.mjs shiftatmidnightwiki` | 0 | 无模板残留 |
| `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | 0 | 1 站通过 |
| `node scripts/seo-check.mjs --site shiftatmidnightwiki` | 0 | ERROR 0 / WARN 86 |
| `./deploy-wiki-site.sh shiftatmidnightwiki` | 0 | 新部署 `shiftatmidnightwiki-3345blpxn-…`，脚本报 HTTP 200 |
| `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report .agent/seo-fix-shiftatmidnightwiki.md` | 0 | ERROR 0 / WARN 97（全为存量 title/description 长度、canonical、词数、内链项） |
| `node scripts/check-ad-slots.mjs shiftatmidnightwiki --live` | 0 | 1 站通过 |

部署小插曲：第一次跑 `deploy-wiki-site.sh` 时 `vercel deploy` 返回
`{"status":"error","reason":"deploy_failed","message":"Not authorized"}`（exit 1，已记入
`deploy-log.jsonl` 的 fail 行）。`vercel whoami` 正常（ontheway0103），直接 `vercel deploy --prod --yes`
一次即成功；随后重跑 `deploy-wiki-site.sh` 也成功（`deploy-log.jsonl` 末行为 ok）。
判断为该次调用的临时鉴权抖动，非项目配置问题；无 lib/ 或 .vercel/project.json 改动。

## 线上验证

- `dig @1.1.1.1 shiftatmidnightwiki.vercel.app` → 216.198.79.3，`curl --resolve`
  `/guides/pets-guide` → **HTTP 200，69,170 bytes**
- 线上 HTML：`<h1>` 1 个；title 正确；description 159 字符；
  `rel="canonical"` = `https://shiftatmidnightwiki.vercel.app/guides/pets-guide`；
  `container-` 广告容器 2 个（global + guide）；正文含官方引文 "best perk in the game"
- 站内入口：`/guides` 列表页含本页链接；`/guides/endings-guide` 正文与 related 均指向本页
- `/sitemap.xml`（加查询串绕边缘缓存）含 `pets-guide` 1 条

## 文件清单

- 新增：`shiftatmidnightwiki/content/guides/pets-guide.md`
- 修改：`shiftatmidnightwiki/content/guides/characters-guide.md`（宠物物种列表改官方口径）
- 修改：`shiftatmidnightwiki/content/guides/endings-guide.md`（宠物线加内链）
- 新增：`.agent/expand-shiftatmidnightwiki-2026-11-01.md`（本报告）
- 生成：`.agent/seo-fix-shiftatmidnightwiki.md`（seo-check 报告）
- 追加：`.agent/deploy-log.jsonl`（deploy 脚本自动写入 fail + ok 两行）
- 未改：`lib/seo-config.ts`、`lib/adsterra-zones.ts`、`.agent/expand-daily.json`、其他站点
- 未 commit、未 push

## 遗留问题（预存在，本轮未动）

1. `patch-notes-history.md` 仍称「6-player lobby 未被官方确认」，与官方 2026-07-23
   「6 PLAYER LOBBIES + FIXES」冲突；`faq-content.md` 与 `multiplayer-faq-guide` 的跨平台口径也仍不一致。
2. 站内 20 篇正文低于 1,200 词、29 篇 title 超 60 字符（存量 WARN，2026-10-29 决定暂不处理）。
3. 本机无法直读 Steam 评测 API 与 steamcommunity 原帖，玩家侧证据只能走 Reddit 档案 API
   与搜索引擎摘要；若要逐字引用评论需换网络环境。
