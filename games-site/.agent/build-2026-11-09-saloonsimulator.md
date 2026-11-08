# BUILD 2026-11-09 — saloonsimulatorwiki

> 类型：手动补建轮（用户授权提前采词）
> 起因：2026-11-07 21:00 / 11-08 04:00 / 11-08 21:00 三轮定时轮连续中断，连续三晚没有新站
> 结论：新建 `saloonsimulatorwiki`（候选 #318 Saloon Simulator），8 篇攻略 + 静态 FAQ + 升级优先级页，首版 10,612 词

---

## 1. 为什么前三轮没有建站（根因链）

| 轮次 | 日志 | 错误 | 结果 |
|---|---|---|---|
| 2026-11-07 21:00 | `~/Library/Logs/auto-build-site/2026-11-07_210005.log` | DeepSeek `API Error: 402 Insufficient Balance`（21:00 起两次） | 21:15 收尾闸发现 `shiftatmidnightwiki/content/guides/bug-fixes-stuck-items-softlocks.md` 已部署未提交 → `Exit code: 1` |
| 2026-11-08 04:00 | `2026-11-08_040005.log` | `402` 于 04:00:16 | 同一未提交文件使收尾闸继续失败 |
| 2026-11-08 21:00 | `2026-11-08_210001.log` | `API Error: 550 status code (no body)` 于 21:00:10 | 21:03:19 同一原因失败 |

修复：`shiftatmidnightwiki` 那篇 1,480 词的稿子 lint 0 ERROR 后提交（`dcafedf`），工作区恢复干净，后续轮次不再被收尾闸卡住。

结论：**不是流水线 bug**，是 API 余额/网关错误 + 一篇「已部署未提交」的内容让每轮收尾都报失败。这两件事都已处理。

## 2. 候选供给为什么是空的

- #318–#342 全部 `需采集`，原排期 2026-11-12/13 起
- #169 Queen's Domain 已改 `放弃`（竞争 `P=4.5`）
- #309 Funnel Runners / #311 I Know a Guy 为 `观察`，需求 2 硬否决，2026-11-13 复采再判
- #199 Spirit Crossing（发售 2026-11-16）、#201 Main Sequence（2026-11-12）未发售
- #93 Ratatan 建站前闸门未过（近期好评率 39% < 50%）→ 写 `放弃`

用户在当时的选择：**从 #318–#325 里提前采一个，达标就建**。选 #318 Saloon Simulator（1.0 2026-11-06，D+3，热度真实）。

## 3. 采词与评分（#318）

- 采词：`node scripts/harvest-keywords.mjs --game "Saloon Simulator" --slug saloonsimulator --genre sim --write`（2026-11-09）
- 结果：原始 167 / 去重 103 / **有效 59** / 独立 59 / 噪声 42.7% / 锚定率 57.3% / 失败 0
- 页型分布：How-to 10、Guide/Beginner 5、Info/FAQ 20、Other 24 → **攻略型 25.4% < 30% → 需求封顶 3**
- 竞争：6 条 SERP `P = 0.0`（见 `selection-2026-11-07.md` §2.1）
- 内容：≥20 可写独立页（雇工/房租/酒水/菜单/声望/私章/赌桌/火车/马车/序章/成就/更新史等），官方来源 = Steam 商店页 + 2025-11-03 → 2026-11-08 共 20 条官方公告
- 生命周期：1.0 D+3，902 条 88% Very Positive，11-08 已发首日 hotfix

**四维 = 需求 3 / 竞争 5 / 内容 4 / 生命周期 5 = 17 → 可建**（无硬否决）

风险记录：商店页近 30 天 Mixed 34 条 / 52%（1.0 发布窗口、样本小），记入 D+30 观察，不作否决。

## 4. 建站

```bash
node scripts/new-site.mjs --slug saloonsimulator --name "Saloon Simulator" \
  --developer "Glivi Games S.A." --publisher "RockGame S.A." \
  --release-date 2026-11-06 --steam-id 1876930 \
  --domain saloonsimulatorwiki.vercel.app \
  --description "Unofficial Saloon Simulator wiki — beginner tips, money making, staff and room management, reputation, moonshine and patch notes for the western saloon sim." \
  --no-codes
```

- GA4：自动建属性 `563261688`，measurementId `G-9Q3V58SVYV`，写入 `lib/seo-config.ts` + `dashboard/lib/sites.ts`
- 飞书「站点台账(人工)2026-11」：自动补 `saloonsimulatorwiki` 行（站点 + GA4 两列）
- `node scripts/check-dashboard-registry.mjs --site saloonsimulatorwiki` → exit 0
- 模板文案清理：`app/page.tsx` / `app/about/page.tsx` / `app/guides/page.tsx` / `lib/metadata.ts` 里与「boss / tier list」相关的模板句改成酒馆经营口径（游戏无 Boss、无 codes）

## 5. 内容（首版 8 篇 + 2 个静态页）

| 页面 | 词数 | 主题 |
|---|---:|---|
| `beginner-guide` | 1,428 | 每日循环、先花哪笔钱、雇工顺序 |
| `money-guide` | 1,270 | 收入渠道、定价杠杆、工资与 Locke 周债 |
| `employees-guide` | 1,404 | 四岗位、招/训/付薪、工资经济学 |
| `rooms-guide` | 1,338 | 客房出租、声望/章节两道门槛、翻新 |
| `reputation-guide` | 1,272 | 声望作用、上菜+睡觉、卡声望排查 |
| `bar-and-drinks` | 1,319 | 酒水、冰块、菜单、情绪 |
| `chapter-progression` | 1,276 | 章节推进、卡关排查、序章独立 app |
| `update-history` | 1,305 | 2025-09 → 2026-11-08 全部补丁 |
| `/faq`（静态） | 10 问答 | 发售日/价格/平台/单人/Deck/序章/成就/语言 |
| `/tier-list`（静态） | 4 层 | 升级优先级（S/A/B/C），社区数字标 `[Community]` |

- 合计 10,612 词（口径 ≥8,000），单篇 ≥1,270（口径 ≥1,200）
- 每篇 ≥2 独立来源且 ≥1 官方；社区来源（Steam 指南 Moebius，原页已被下架，经镜像读取）只用于社区数值并标 `[Community]`
- 未写的页：`moonshine-guide`（官方只宣布过、没公布步骤）、`pickpocket-guide`（官方没写操作）、`achievements-guide`（Steam 成就接口 2026-11-09 返回 400，拿不到 39 个成就名）→ 全部记入矩阵 P1/P2

## 6. 门禁与部署

| 步骤 | 结果 |
|---|---|
| `pnpm install` + `pnpm build` | ✅ 21 个静态页，Compiled successfully |
| `lint-guides.mjs` | ✅ 8 篇全过 |
| `check-site-residue.mjs` | ✅ 无模板残留 |
| `seo-check.mjs --site` | ✅ ERROR 0 / WARN 1（S-CANONICAL-STATIC，已知缺口） |
| `vercel link --project saloonsimulatorwiki` | ✅ 新建项目 `zhaoq0103s-projects/saloonsimulatorwiki` |
| `./deploy-wiki-site.sh saloonsimulatorwiki` | ✅ 第 1 次 07:33:05，第 2 次 07:34:24（修 description 长度后重发） |
| `seo-check --live` | ✅ ERROR 0 / WARN 10（静态页 title 长度模板值、canonical 已知缺口） |

## 7. 线上验证（dig @1.1.1.1 + curl --resolve）

`saloonsimulatorwiki.vercel.app` → `216.198.79.67`

| 路径 | HTTP |
|---|---|
| `/` | 200 |
| `/faq` | 200 |
| `/tier-list` | 200 |
| `/guides` | 200 |
| `/guides/beginner-guide` | 200 |
| `/guides/update-history` | 200 |
| `/sitemap.xml` | 200（16 个 URL：8 攻略 + 8 静态） |
| `/robots.txt` | 200 |

## 8. Dashboard

`check-new-sites.mjs` 首查报「看板本地已注册但线上未生效」——Git webhook 自 2026-11-06 起失效（已在 `docs/人工任务清单.md`）。
按 [[dashboard-webhook-dead]] 兜底：`rsync` 到 `/tmp/dashdeploy/games-site/dashboard` → `vercel deploy --prod`（带 VERCEL_ORG_ID / VERCEL_PROJECT_ID）。
复验：`check-new-sites.mjs` 的 `看板线上` 列变为「有」。

## 9. D+0 体检（`node scripts/check-new-sites.mjs`）

| 站点 | 上线日 | 攻略 | 线上 | sitemap | H1 | GA4 | 广告位 | 看板 | 看板线上 | SEO |
|---|---|--:|--:|--:|--:|--:|---|---|---|---|
| saloonsimulatorwiki | 2026-11-09 | 8 | 200 | 16 | 1 | 有 | **缺** | 有 | 有 | 0 |

## 10. 待人工

1. **Adsterra 两个广告位代码** → 飞书「站点台账(人工)2026-11」对应行，填完 20:00 `sync-ledger-manual.mjs` 自动回填并部署
2. **GSC 属性**：`public/google*.html` 文件已在（模板内置），但属性是否真的建了，MUST 用 `node scripts/gsc-auth.mjs --status` 逐站对账确认，不能拿「文件在位」当依据
3. **`public/icon.png` 仍是模板图**，需要换成 Saloon Simulator 的图标
4. Dashboard Git webhook 仍未重连（影响所有后续新站自动上线看板，本次靠镜像兜底）

## 11. 规则闭环

- 已把「候选池行结论列 = `split('|')` 的 length-3 / awk `$(NF-2)`」的记忆沿用，写行前先打印 `cells.length` 和 `cells[12]` 核对
- 本轮无新增长期规则；三晚中断的根因是 API 余额与网关，不涉及流程改动
