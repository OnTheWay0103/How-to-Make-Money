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
