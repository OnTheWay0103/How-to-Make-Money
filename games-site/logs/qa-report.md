# QA 报告 — 2026-11-19 04:00 轮

> 模式：quick ｜ 范围：本轮新建两站（mycopunkwiki、backroomscodeyellowwiki）
> 审核人：独立 QA 子 Agent（与建站 Agent 隔离）

## 结论

| 站点 | 结论 | 🔴 阻断 | 🟡 警告 |
|---|---|---:|---:|
| mycopunkwiki | 🟡 警告通过（可发布） | 0 | 2 内容 + 1 人工待办 |
| backroomscodeyellowwiki | 🟡 警告通过（可发布） | 0 | 4（均轻微/已知暂缓） |

## mycopunkwiki

- 门禁：`pnpm build` exit 0（21 页）；`seo-check --live` exit 0（ERROR 0 / WARN 11，均为 canonical 与长度类，按 2026-10-29 暂不处理）；`check-site-residue` / `check-dashboard-registry` / `lint-guides` 全部 exit 0。
- 编造检查：对 Steam appdetails + 官方公告全量 100 篇 + PS Store 逐条核对，雇员名/武器/升级/任务/价格/平台/成就全部命中，无虚构实体或数值；社区能力名均标 `[Community]`。
- 已修内容问题：
  1. `progression-guide.md` 4 处把官方 **Boundary Incursion**（Oddity 升级）写成 “a second Incursion” → 已改为 “Boundary Incursion upgrade”，并同步 sources 说明（官方 1.9 notes 原文：*Added Boundary Incursion to each weapon's level 32 reward*）。
  2. `characters-guide.md` devlog 日期 2026-10-02 → **2026-09-11（Pigeons at Devlog 9/11/26）**，并补官方 URL。
- 复核：修改后 `lint-guides` 全部通过、`seo-check` 本地 exit 0，已重新部署并线上验证（`Boundary Incursion` ×4、`2026-09-11 Pigeons at Devlog`、无 “second Incursion”）。
- 人工待办：Adsterra 两个广告位（飞书人工台账）；GSC 属性核验/提交；`public/icon.png` 仍为模板图。

## backroomscodeyellowwiki

- 门禁：build exit 0（21 页）；`seo-check --live` exit 0（ERROR 0 / WARN 10，长度与 canonical）；`check-site-residue` exit 0；`lint-guides` 0 ERROR。
- 编造检查：实体名（Smiler/Hound/Faceling/Skin-Stealer/Wretch/Bone Thief）全站 0 命中——站点不写命名实体，竞站四类行为标 `[Community]`；资金机制、道具、联机、补丁号逐条对应官方补丁/商店页；`Patch #18`、`Patch #15 144 FPS` 经核实为真实官方更新。
- 已修内容问题：
  1. 三篇首段超 60 词（beginner 61 / how-to-play 62 / lost-employee 61）→ 分别删 1–2 词，现为 59 / 60 / 60。
  2. `beginner-guide.md` 的 Patch #15 事实补入官方 sources（Steam patch #15，2026-09-29）。
- 复核：修改后 `lint-guides` 0 ERROR，`seo-check` 本地 exit 0，已重新部署并线上验证（“Go in light”、“Patch #15” 均在新页面）。
- 已知非缺陷：`/faq` 与 `faq-guide.md` 主题重叠（STRATEGY 已知缺口，暂缓）；tier-list 为编辑优先级而非客观强度榜；广告位为空为待人工台账。

## 人工缺口（两站共同）

1. 飞书「站点台账(人工)2026-11」填 Adsterra `global` / `guide` 两列 → 20:00 `sync-ledger-manual` 自动注入并部署。
2. GSC 属性核验与 sitemap 提交（验证文件线上已 200）。
3. `public/icon.png` 仍是模板图，需替换为各自游戏图标。

---

# QA 报告 — 2026-11-19 21:00 轮（追加）

> 模式：quick ｜ 范围：shiftatmidnightwiki 扩充 1 篇（coop-items-disappearing-guide）

## 结论

| 站点 | 结论 | 🔴 阻断 | 🟡 警告 |
|---|---|---:|---:|
| shiftatmidnightwiki（扩充） | ✅ 通过（可发布） | 0 | 0 新增 |

## shiftatmidnightwiki

- 门禁：`pnpm build` exit 0（67 页，含新页）；`seo-check --live` exit 0（ERROR 0 / WARN 87，均为既有长度/canonical 项，按 2026-10-29 暂不处理）；`check-ad-slots --live` exit 0；`check-site-residue` exit 0；`lint-guides` 0 ERROR。
- 编造检查：页面无新造实体，仅使用官方商店名、Steam 公告、Steam 讨论区原帖。机制断言按 `[Official]` / `[Community]` / `[Editorial]` 分列；「官方公告 0 命中」为对 Steam News API 全量 36 条的核对结果。
- 一致性：与 `bug-fixes-stuck-items-softlocks`、`multiplayer-faq-guide`、`restocking-stuck-guide` 明确切开并互链，无意图重叠。
- 线上验证：200、H1=1、title 一致；sitemap 含该 slug；`/guides` 已收录；5 条内链目标均存在。
- 人工待办：无新增（广告位 / GSC 沿用飞书「站点台账(人工)」既有状态）。
