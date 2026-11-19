# QA 报告 — 2026-11-20 04:00 轮

> 模式：quick ｜ 范围：本轮回补扩充 1 站（shiftatmidnightwiki）+ 新建 1 站（carnivalhuntwiki）
> 审核人：主 Agent（扩充按 quick 自查；新站按 quick + 独立子 Agent 写稿后主 Agent 复核）

## 结论

| 站点 | 结论 | 🔴 阻断 | 🟡 警告 |
|---|---|---:|---:|
| shiftatmidnightwiki | ✅ 通过 | 0 | 0（存量 WARN 不计） |
| carnivalhuntwiki | 🟡 警告通过（可发布） | 0 | 1 人工待办（广告位）+ 2 已知暂缓 WARN |

## shiftatmidnightwiki — `forest-limbs-stuck-guide`

- **构建**：`pnpm build` exit 0，68 页，新页出现在 prerender 列表。
- **lint**：`lint-guides.mjs shiftatmidnightwiki --changed` 0 ERROR；正文 1,601 词。
- **SEO**：`seo-check --site shiftatmidnightwiki --live` exit 0，ERROR 0 / WARN 87（全部存量长度/canonical，按 2026-10-29 暂不处理）。
- **广告位**：`check-ad-slots shiftatmidnightwiki --live` exit 0。
- **残留**：`check-site-residue` exit 0；人工 grep 其他站名 0 命中。
- **内链**：新页 8 个目标 slug 全部存在；`bug-fixes-stuck-items-softlocks` 已加互链。
- **虚构检测**：`no outline or popup saying E`、`Tyvm for the report...`、`We've had multiple reports...`、quarter/half 比例、6 袋/每袋 1 个、近战打碎肢体、装袋给钱，均能在对应 Steam 帖逐字命中；无编造数值、怪物名、补丁号。
- **日期核对**：Jake Kwalee 回复 = 2026-07-25 07:56 PST；hermionekw [developer] 回复 = 2026-09-17 03:41 PST（从帖子 HTML 逐条校验）。
- **线上**：`/guides/forest-limbs-stuck-guide` 200（alias 两个 IP），H1 = 1，title 正确，sitemap 含该 slug。
- **结论**：无 🔴、无 🟡。

## carnivalhuntwiki — 新建站（8 页）

### 基建

| 检查 | 结果 |
|---|---|
| `pnpm install` / `pnpm build` | exit 0，21 页（8 攻略 + 13 静态） |
| `check-dashboard-registry --site carnivalhuntwiki` | exit 0，已注册 |
| GA4 | 自动创建 `G-803RVT2F4W`（property 565262856），`lib/seo-config.ts` 已写入 |
| 飞书「站点台账(人工)2026-11」 | 自动补行（站点 + GA4 两列） |
| `check-site-residue` | exit 0，无模板残留 |
| `lint-guides carnivalhuntwiki` | 8/8 通过，0 ERROR |
| `seo-check --site carnivalhuntwiki --live` | **exit 0，ERROR 0 / WARN 12**（canonical 已知缺口 + 少量静态页长度，已把 FAQ/tier/guides 的 title/description 调到口径内） |
| `check-ad-slots --live` | ❌ 两位均无广告 ID —— **人工待办**，见下 |

### 内容审核

- **虚构检测**：所有数值/日期均能追到 Steam 商店 appdetails（2026-11-20 抓取）、Steam News 30 条公告或已抓取的 Steam 讨论区帖；未出现官方未公布的猎人伤害、冷却、通关时长、主机版本、1.0 日期。
- **标签体系**：全站 guides 合计 `[Official]` 262 处、`[Community]` 58 处、`[Editorial]` 60 处；推断句已改为 `[Editorial]`（如「16 GB 存储与模块化房间一致」）。
- **事实边界**：
  - 无兑换码：8 页与 FAQ 均写明「无 redeem-code 系统」，未建 codes 页；
  - 无 demo：写明「当前商店无独立 demo，2025 是 playtest」；
  - 主机：写明「未公布 PS5/Xbox/Switch」，不把 Cross-Platform Multiplayer 解读成主机跨平台；
  - 在线人数：统一写「Steam API 抓取时点 04:24 CST 2026-11-20 = 136，单点快照不是均值」。
- **一致性**：Ticketman 仅写为地图遭遇，不当可玩猎人；Sisters/Magician/Contortionist 的能力描述与补丁公告一致；各页互链完整（8 页全部可达）。
- **模板残留**：0 命中。
- **结论**：无 🔴；🟡 见下。

### 待人工处理（MUST，非 Agent 可代做）

- [ ] **Carnival Hunt 广告位**：飞书「站点台账(人工)2026-11」的 `carnivalhuntwiki` 行填入 Adsterra `global`（Social Bar）与 `guide`（Native Banner）两列代码；20:00 `sync-ledger-manual` 会写 `lib/adsterra-zones.ts` 并部署。Agent 不代填、不手改 zones。
- [ ] **GSC**：在 Search Console 建 `carnivalhuntwiki` 属性并提交 sitemap（验证文件已随模板部署：`public/google12f8715471cef7b7.html`）。
- [ ] **站点图标**：`public/icon.png` 仍是模板图。
- [ ] **首日观察**：上线后 D+1 跑 `check-new-sites.mjs`，确认 GA4 有 PV、广告位状态。

## 未做 / 跳过

- 未跑全量 deep QA（上次全量未超过 7 天）。
- 未写 codes 页（无兑换码证据）。
- 扩词、外链本轮未做（不在本轮必需项；外链名单以 `backlink-queue.mjs --write` 为准）。
