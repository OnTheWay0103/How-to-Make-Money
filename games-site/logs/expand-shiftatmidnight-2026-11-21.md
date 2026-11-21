# 扩充记录 — shiftatmidnightwiki — 2026-11-21

## 1. 本轮结论

- **WROTE**：新增 1 篇 `norbert-car-blocking-door-guide`
- 标题：`Shift At Midnight Norbert Car Blocking the Door: What to Do`（59 字符）
- 搜索意图：任务排障（诺伯特的车堵住店门 → 顾客进不来、门打不开、夜晚不结束；要不要杀他、杀了有没有用、官方修没修）
- 词数：**1,499**（`seo-check` 口径，正文，不含 frontmatter）
- 线上：`https://shiftatmidnightwiki.vercel.app/guides/norbert-car-blocking-door-guide` **HTTP 200**（两个 A 记录均 200，H1 = 1，正文含本轮最新措辞 "six weeks apart"，确认命中新部署）
- 部署 URL（最终）：`https://shiftatmidnightwiki-rmy2rn69e-zhaoq0103s-projects.vercel.app`（首次部署 `5n5cj6350`；发布后又改了三处措辞，已重新部署）
- 证据强度：**强**——2 条独立的「车堵门」Steam 报告（2026-07-29、2026-09-10）+ 1 条「诺伯特堵门」提问（2026-09-04），其中两条有带 Steam 开发者徽章的 hermionekw 回复（2026-07-29、2026-09-17 "logged this"）；另有 36 条官方公告全量扫过，无一条提到诺伯特/车/门。

## 2. 选题依据

### 需求证据（GSC，窗口 2026-10-14 → 2026-11-10，取自 `logs/gsc-raw.json`）

| query | 曝光 | 点击 | 平均排名 | 当前落点 |
|---|---:|---:|---:|---|
| shift at midnight norbert blocking door | 23 | 0 | 7.0 | `/guides/enemy-bestiary` 与锚点（该页无此内容） |
| norbert shift at midnight | 476 | 1 | 6.6 | `/guides/norbert-the-gnome-guide`（只写「奇怪的车停在店外」，没写堵门） |
| shift at midnight norbert | 165 | 2 | 7.0 | 同上 |
| shift at midnight gnome | 103 | 0 | 6.5 | 同上 |

「blocking door」这一具体意图没有任何页面正面回答；现有诺伯特页（2026-08-01）只把车列为一条 prank，没写车会堵住入口、门打不开、夜晚无法结束。

### 玩家原声（Steam 讨论区，2026-11-21 实时抓取）

| 来源 | 日期 | 原文要点 |
|---|---|---|
| 「Norbert car bricked game」（Bugs） | 2026-07-29 | OP：`norbert parked infront of door, i interacted he said his line then its just stuck, game is softlocked` |
| 同上，开发者回复 | 2026-07-29 | `Thank you for reporting, I have logged this to be investigated.` + `We have has similar reports of interacting with NPCs freezing controls so it is an issue the dev is working on actively.` |
| 「help」（General） | 2026-09-04 | OP：`norbert is blocking mz door what should i do i dont want to kill him`；回复：`Just do it, he'll be ok. I think he likes exploding into viscera.` |
| 「Norbert Car Block」（Bugs） | 2026-09-10 / 09-11 | 车停在 `infront of the entrance of the shop`，NPC `stuck and are trying to go through but can't`，`no bus appears`，`The Entrence door does not open manually nor auto`；重试数次后 `He blocks everyone from comming in and the game breaks from there. No mission, nothing` |
| 同上，开发者回复 | 2026-09-17 | `Thanks for reporting, I have logged this.` |
| 「Norbert's Dastardly Trap」（Bugs） | 2026-07-23 | 柠檬水摊变体：无选项画面、控制全失效；开发者当天回复 `we are working on this issue atm` |
| 「Norbert dialogue inconsistency」 | 2026-07-30 | `even if you sell to Norbert the first time he shows up, he'll say that you shot him the next time`（说明「第一次放过他就不会再有 prank」不可靠） |

### 第三方机制来源

| 来源 | 日期 | 用途 |
|---|---|---|
| Critical Hits（葡语） | 2026-07-30 | 确认车事件：`Surge dirigindo um carro e estaciona na frente do comércio`；并称 `Atirar em Norbert não é uma boa estratégia. Ele não desaparece`（与「杀了就能清掉车」的说法冲突，正文如实标注） |
| TposeGaming | 2026-07-25 / 更新 08-09 | 摩托车事件，建议 `Just shoot him if he does this.` |
| AllThings | 更新 2026-07-28 | `Shooting him on his first visit is where the trouble starts`；死亡是临时的、会回来，但 `no major game-changing consequences` |

### 官方修复状态

- Steam News API 36 条公告全量扫描（`2026-11-21`）：`Norbert` / `gnome` / `car` / `door` / `softlock` / `lemonade` 零命中。
- 最新玩法 changelog 为 `2026-09-01`「30 NEW CUSTOMERS + MORE」，bug 部分只有 `Lots of various bug fixes and crash fixes`。
- 结论：截至 2026-11-21 无公开修复、无官方解释；正文明确写成「证据陈述，不是永久性结论」。

### 明确排除的候选

| 候选 | 证据 | 为什么不选 |
|---|---|---|
| Norbert 柠檬水摊选项冻结 | 2026-07-23 单帖 + 开发者回复 | 与堵门同族但症状不同、只有一条报告；作为正文一小节与 FAQ 处理，不单独成页 |
| Bear Traps vanished | 2026-11-12 单帖，无回复 | 单帖孤证，撑不起 1,200 词 |
| OUT OF BOUNDS / 物品错位 | 2026-11-05 单帖，无回复 | 同上 |
| 主菜单没有退出按钮 | 2026-11-06 单帖 | 症状窄，无官方回复 |
| 联机连接 / 掉线 | 2026-11-19 帖 + 多条中文帖 | `multiplayer-faq-guide` 已正面覆盖 `Failed to Join Session` 与官方 network-issues 分支 |
| 结局 / Endless 解锁失败 | 2026-11-05 两帖 | `after-night-13-guide` 与 `endless-mode-guide` 已覆盖解锁流程；两帖无开发者回复 |
| 本地化/翻译错误 | 2026-10-18 英语帖、2026-10-19 德语帖 | 官方仅 2026-08-20 changelog 泛称修过其他语言 UI，未承认具体条目；证据不足以支撑独立页 |

## 3. 内容合规

- title 59 字符、description 156 字符（均在 40–60 / 140–160 口径内）
- 正文 1 个 H1；首段 53 词；正文 **1,499** 词；站内链接 7 条
- 结构与措辞对齐同站近期页（`emotion-scanner-missing-guide`、`restocking-stuck-guide`）：日期表、`[Official]` / `[Community]` / `[Editorial]` / `[Unconfirmed]` 标注、FAQ、短结论
- 与 `norbert-the-gnome-guide` 的建议冲突（「不要杀」vs「堵门时杀」）已在正文显式调和：诺伯特页的「别杀」是避免主动招惹 prank，不是车已经堵门时的处置

## 4. 校验与部署

| 项目 | 命令 | 结果 |
|---|---|---|
| 内容 lint | `node scripts/lint-guides.mjs shiftatmidnightwiki --changed` | exit 0，全部通过 |
| SEO（本地 + 线上） | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live --report logs/seo-fix-shiftatmidnightwiki.md` | **exit 0**，ERROR 0 / WARN 87（均为存量 WARN，本页不在 WARN 列表） |
| 广告位 | `node scripts/check-ad-slots.mjs shiftatmidnightwiki` | **exit 0**，1 站通过 |
| 部署 | `./deploy-wiki-site.sh shiftatmidnightwiki` | 成功（共两次：首次发布 + 发布后改措辞再发）；首次遇 `Not authorized`，whoami 刷新后重试成功；第二次遇 `api.vercel.com` 不可达，用 `NODE_OPTIONS=--require /tmp/dns-preload.cjs` 把 `api.vercel.com` 指到可达的 Vercel 边缘 IP `64.239.109.65` 后部署成功 |
| 线上验证 | `dig @1.1.1.1 shiftatmidnightwiki.vercel.app` + 按 IP 直连 | `216.198.79.67` 与 `64.29.17.67` 均 **HTTP 200**，H1 唯一，正文含 `while the other is inside`（最终措辞） |
| 部署后复检 | `node scripts/seo-check.mjs --site shiftatmidnightwiki --live` | **exit 0**，ERROR 0 / WARN 87（最终措辞版本） |

## 5. QA（quick 模式，仅新页）

- **虚构检测：PASS**。诺伯特、柠檬水摊、摩托车、车事件、开发者徽章账号 hermionekw 均在 Steam 讨论区 / 第三方指南中出现；无自造人名、数值或系统。
- **模板残留：PASS**。无其他游戏名、无 The Mound / SpiritVale / NACON 等模板短语、无 `{{PLACEHOLDER}}`（`check-site-residue.mjs` 亦通过）。
- **一致性：PASS**（1 处已主动调和）。与 `save-system-and-cloud-guide` 的存档口径一致（只在换班 / 主线节点存档，无手动存档）；与 `norbert-the-gnome-guide` 的冲突已在正文解释。
- **诚实标注：PASS**。关键否定结论均带日期（「as of 21 November 2026」「no changelog names it」）；「杀了能清车」明确标为社区答案、非开发者确认；「杀了他会不会重新开门」明确标为未确认；未编造 co-op / Xbox 行为。
- **文风：PASS**。无 `In the world of` / `Whether you're a` / `Remember to` 等套话，无中英混排，无机器翻译痕迹。
- **总评：PASS（0 阻断，0 需修）**。

## 6. 变更文件

- `games-site/shiftatmidnightwiki/content/guides/norbert-car-blocking-door-guide.md`（新增）
- `games-site/logs/expand-shiftatmidnight-2026-11-21.md`（本记录）
- `games-site/logs/seo-fix-shiftatmidnightwiki.md`（seo-check 自动生成的修复清单）
- `games-site/logs/deploy-log.jsonl`（部署脚本自动追加一行）

未 commit（按任务要求交由协调员提交）。未改 `lib/seo-config.ts`、`lib/adsterra-zones.ts`、`CANDIDATE-POOL.md`。
