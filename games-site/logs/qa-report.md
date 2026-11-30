## QA Report — 2026-11-29

### 执行摘要
- 模式: quick
- 范围: 1 站扩充（shiftatmidnightwiki）+ 2 站新建（nekoparasekaiconnectwiki / mainsequencewiki）
- 结果: ✅ PASS（0 阻断）

### 1) shiftatmidnightwiki — 扩充
| 页面 | 页型 | 词数 | 来源 |
|---|---|---:|---|
| `traps-disappearing-guide` | 核心机制/Bug | 1,499 | Official 3 / Community 5 / Editorial 1 |

- 选题：陷阱**永久消失**（拾取/搬运/储藏室陷阱消失、商店不再出售、Demented 无陷阱遭遇被一组玩家称为软锁）。旧 63 篇只覆盖陷阱类型/放置、Night 8 拾取 bug、联机物品不同步，未覆盖本条。
- QA 详情见 `logs/qa-expand-shiftatmidnightwiki-2026-11-29.md`：0 🔴 / 1 🟡（单条 12 Nov 零回复报告，已在文中标注为个别玩家陈述）。
- 上轮遗留 🟡 跨页不一致已修：`coop-strategy-guide.md` 改为引用 `character-customization-guide`（commit `71bafcf3`）。
- SEO live / 广告位 / 部署 / 线上 200 均通过。

### 2) nekoparasekaiconnectwiki — 新建
| 页面 | 词数 | 来源 |
|---|---:|---|
| beginner-guide | 1,598 | 3 Official + 1 Press + 1 Editorial |
| codes | 1,261 | 2 Official + 2 Press + 1 Community + 1 Editorial |
| characters | 1,242 | 3 Official + 1 Press + 1 Community + 1 Editorial |
| team-building | 1,369 | 3 Official + 1 Community + 1 Editorial |
| accessories-comm-mode | 1,234 | 3 Official + 1 Press + 1 Community + 1 Editorial |
| platforms-faq | 1,304 | 3 Official + 2 Press + 1 Editorial |

- 合计 8,008 词；`/faq` 12 条已验证问答；`/tier-list` 为 5 档推进优先级（非角色强度榜）。
- 主 Agent 复核：6 篇 title 40–60 / description 140–160 / H1=1 / related 块状数组，0 问题；7 处 `[Unconfirmed]`；无跨站残留。
- 未建 reroll 页：采词报告 0 条 reroll 查询，且无可验证的客户端流程，避免编造需求与机制。
- build / lint / residue / seo local+live exit 0；线上 / /faq /tier-list 200，sitemap 14。

### 3) mainsequencewiki — 新建
| 页面 | 词数 |
|---|---:|
| beginner-guide | 1,498 |
| research-guide | 1,281 |
| conveyor-throughput-factory-ratios | 1,414 |
| co-op-multiplayer | 1,202 |
| ship-building | 1,340 |
| station-building | 1,352 |
| faq-controls-performance | 1,069 |

- 合计 9,156 词；`/faq` 12 条已验证问答；`/tier-list` 为 5 档推进优先级并注明「不排名什么」。
- 未编造产能比：页面教玩家自测，未照搬 Factorio/Satisfactory 数值；repair / 空间站搬迁标 `[Unconfirmed]`（13 处）。
- 主 Agent 复核：7 篇格式 0 问题；无跨站残留；residue exit 0。
- build / lint / residue / seo local+live exit 0；线上 / /faq /tier-list 200，sitemap 15。

### 待人工处理
- [ ] nekoparasekaiconnectwiki：飞书「站点台账(人工)2026-11」填两个 Adsterra 广告位代码（GA4 已自动写入 G-LRG7PMLPWD）
- [ ] mainsequencewiki：同上（GA4 G-E02G0H351X）
- [ ] 两站 GSC：用 `node scripts/gsc-auth.mjs --status` 核对属性是否存在（验证文件已在位）
- `check-ad-slots` 在两站 exit 1 仅因 zones 为空（人工未填），渲染层挂载正确

### 结论
PASS。1 篇扩充 + 13 篇新建，来源 ≥2 独立且含官方，无编造；SEO / 构建 / 部署 / 线上 200 全部通过。

## QA Report — 2026-12-01

### 执行摘要
- 模式: quick
- 范围: 1 站扩充（shiftatmidnightwiki，1 篇）
- 结果: ✅ PASS（0 🔴 / 0 🟡）

### shiftatmidnightwiki — 扩充
| 页面 | 页型 | 词数 | 来源 |
|---|---|---:|---|
| `night-wont-end-after-entity-guide` | Bug / Soft-lock | 1,494 | Official 2 / Community 3 / Editorial 1 |

- 选题：Endless/后日谈「猎杀结束、实体全死后夜晚不结束」软锁。Steam Bug 区多帖（2026-09-06 Night 19、2026-10-17 巴士离店不结算），其中 Night 19 帖有开发者回复「Thanks for reporting I have logged this」（2026-09-17）。
- 未覆盖复核：现有 67 篇里 `bug-fixes-stuck-items-softlocks` 只写「最终实体不再掉血」、`night-10-bucket-stuck-guide` 只写森林取桶、`endless-mode-guide` 的 Known Issues 只写联机与平衡，均未覆盖本条。
- 事实：正文玩家原话均来自可打开的 Steam 帖子并带链接；官方侧仅「开发者已记录」+「截至 2026-12-01 无修复公告」，未宣称已修复；恢复步骤全部标 [Editorial]/[Community]，另有 3 处 `[Unconfirmed]`。
- 格式：title 56 / description 152 / H1=1 / related 块状数组 / 首段 55 词 / 正文 1,494 词。
- 基建：build exit 0（新路由已生成）；seo-check local exit 0（ERROR 0），live exit 0（ERROR 0 / WARN 87，均为存量）；check-ad-slots exit 0，`--live` exit 0；线上 `GET /guides/night-wont-end-after-entity-guide` 200，H1=1，sitemap 含该 URL。
- 存量问题（非本轮引入，未处理）：`pnpm lint` exit 1，24 个 `react/no-unescaped-entities` 全部在 `app/about|contact|privacy|terms`，早于本轮；按「不动其他范围」未改。

### 结论
PASS。1 篇反馈驱动扩充，来源 ≥2 独立且含官方，无编造、无硬写；SEO / 构建 / 部署 / 线上 200 全部通过。

## QA Report — 2026-12-01（underkeepwiki 新建）

### 执行摘要
- 模式: quick
- 范围: 1 站 8 篇 guide + `/faq` / `/tier-list` 两个路由页
- 结果: ✅ PASS（0 🔴 / 0 🟡 内容问题；基建有 2 项待人工补齐，见下）

### 页面与规格
| 页面 | 页型 | 词数 | 来源（Official/其他） |
|---|---|---:|---|
| underkeep-beginner-guide | beginner | 1,652 | 2 / 2 |
| underkeep-classes-guide | boss-or-mechanic | 2,040 | 3 / 2 |
| underkeep-best-party | boss-or-mechanic | 1,658 | 2 / 3 |
| underkeep-builds-guide | boss-or-mechanic | 2,090 | 2 / 2 |
| underkeep-best-weapons | tier-list（装备优先级） | 1,548 | 2 / 2 |
| underkeep-boss-guide | boss-or-mechanic | 1,749 | 2 / 2 |
| underkeep-maps-guide | boss-or-mechanic | 1,536 | 3 / 2 |
| underkeep-faq | faq | 1,317 | 4 / 1 |

- 合计 13,590 词；全部 title 40–60、description 140–160、H1=1、related 块状数组、每页 ≥3 条站内攻略链接。
- `/tier-list` 填了 S/A/B/C 四档七职业（口径 patch 1.0.6，注明"社区分级、非官方"）；`/faq` 填了 8 条买前问答（官方来源，社区估算已标注）。

### 事实核验（quick）
- 官方骨架：Steam appdetails（发售 2026-11-05、Windows、单机、7 语言、32 成就、$22.95/¥89.95、DLC $4.99、Demo appid 4346510、1764 评测 Very Positive）、开发者官网、Steam 新闻流 10 条公告（1.0.4 / 1.0.5 / 1.0.6、发售日、区域扩展、小地图备注）、Steam Deck 接口（Playable）。
- 社区内容（职业/种族/技能/Boss 数值/区域）逐条标注 Community，来源为 VoidEngineer《Player's Guide》（patch 1.0.6）、mrbunnyban《In-depth Class Guide》（patch 1.0.6）、dj《Area Maps》；与官方补丁可交叉的项目（Paladin +1 WIS、Stoneborn +4 STR、Ranger DEX×9、Cloak of Shadows 改名、Respec）已对齐。
- 撞名剔除：报告里 WoW Delves（delve tier 8 / sturdy chest / wow underkeep）、FFXIV、DQ6、Undertale（toriel/undyne）词均未建页，矩阵里写明剔除理由。
- 未编造：无码（买断制，`--no-codes`）；不确定项标 Community 或写明"非官方口径"；无中文标记泄漏（仅模板注释含中文）。

### 基建检查
| 项 | 结果 | 证据 |
|---|---|---|
| build | ✅ | `pnpm build` exit 0，21 条路由，8 篇 guide 全部 SSG |
| lint | ✅ | `lint-guides` 0 ERROR / 2 WARN（两篇 >1,600 词，建议区间上限，不阻断） |
| residue | ✅ | `check-site-residue` exit 0，无 `{{UPPER_SNAKE}}`、无他站游戏名 |
| seo local | ✅ | exit 0，ERROR 0 / WARN 1（静态页 canonical 已知缺口） |
| seo live | ✅ | exit 0，ERROR 0 / WARN 9（canonical ×4、静态页 title/desc 长度 ×4、S-CANONICAL-STATIC） |
| 部署 | ✅ | `deploy-wiki-site.sh` exit 0；线上 /、/faq、/tier-list、8 篇 guide 均 HTTP 200、H1=1 |
| sitemap | ✅ | 16 条 URL（8 静态 + 8 guide） |
| 广告位 | ❌ P1 | `check-ad-slots` 静态与 `--live` 均 exit 1：两个 zone 无广告 ID（人工未填飞书） |
| GA4 | ✅ | G-X5PZ576W5S / property 566352050，seo-config 已写，dashboard 注册 exit 0 |
| GSC | ❌ P1 | 验证文件在位，但 `gsc-auth --status` 对账无该属性；飞书 GSC 列空 |

### 发现清单

| # | 严重度 | 站点 | 位置 | 问题类型 | 描述 | 建议操作 |
|---|---|---|---|---|---|---|
| 1 | 🟡 P1 | underkeepwiki | lib/adsterra-zones.ts | 配置缺口 | 两个 Adsterra zone 为空，广告位不渲染（渲染层挂载正确） | 人工在飞书「站点台账(人工)2026-12」填 global/guide 两列，20:00 回填后重部署 |
| 2 | 🟡 P1 | underkeepwiki | GSC | 配置缺口 | 属性未建（验证文件在，属性不存在） | 主 Agent 按 SOP 建属性并提交 sitemap |
| 3 | 🟢 P2 | underkeepwiki | app/guides/page.tsx | 模板文案 | 静态 /guides description 122 字符（WARN） | 模板级问题，未单站改 |

### 结论
PASS（内容）。8 篇新建，来源 ≥2 独立且含官方，无编造、无跨站残留；build / lint / residue / seo local+live / 部署 / 线上 200 全部通过。广告位与 GSC 属待人工补齐的基建项，已记 `logs/qa-issues-2026-12-01.json`。
