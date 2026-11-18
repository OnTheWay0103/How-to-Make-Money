# QA 报告 — 2026-11-18 21:00 轮

> 模式：quick ｜ 范围：本轮新建两站（breathedge2wiki、footballlifesimulatorwiki）
> 审核人：主管 Agent（独立于建站子 Agent）

## 1. 构建与合规门禁

| 检查 | breathedge2wiki | footballlifesimulatorwiki |
|---|---|---|
| `pnpm build` | 0（21 页面） | 0 |
| 静态检查（title/desc/H1/related） | 0 | 0 |
| `seo-check --site`（本地） | 0 | 0 |
| `seo-check --site --live --report` | 0（ERROR 0 / WARN 12） | 0（ERROR 0 / WARN 12） |
| 线上关键路径（`/` `/guides` `/faq` `/tier-list` `/sitemap.xml`） | 全 200 | 全 200 |
| GitHub / dashboard 注册 | 0 | 0 |
| `check-ad-slots --live` | **1（FAIL）** | **1（FAIL）** |

SEO WARN 全部是 canonical 与 title/description 长度两项，按 2026-10-29 决定不处理。

## 2. 内容审查

- **模板残留**：两站 grep `SpiritVale / Witchspire / mistfall / aincrad / The Mound / Killer Bean / Breathedge / Football Life` 交叉扫描，0 命中。
- **虚构检测**：
  - 两站均无多人/联机虚构；football 站明确写「single-player only」，breathedge 站 FAQ 正面回答无 co-op。
  - 无来源的数值/名称统一标 unconfirmed：
    - Breathedge 2：Boss 清单（Suggest `boss` 后缀 0 条）不建页；codes 页改写为「门锁与密码，截至 2026-11-18 无官方密码」；Roadmap 标注为官方承诺而非已上线内容。
    - Football Life Simulator：29 个成就只写公开可见的 26 个，3 个隐藏成就如实说明未公开；属性/工资/车辆数值全部标 unconfirmed。
  - tier-list 两站都用「编辑型优先级 + 官方依据」，未编造角色/武器强度榜。
- **来源**：两站 `keyword-results/{slug}-sources.md` 均满足每页 ≥2 独立来源且 ≥1 官方；football 站的 Steam 商店正文本机不可达，已如实标注「摘录/交叉确认」，未伪装直读。

**内容结论：PASS**（无 🔴 阻断、无 🟡 需返工项）。

## 3. 阻断项 / 待人工

- 🔴 **广告位为空（两站，非 Agent 可修）**：`lib/adsterra-zones.ts` 由 `adsterra-sync.mjs` 生成，规则禁止手改，代码侧渲染层已就绪（layout 挂 global + PageBanner，GuideLayout 内联 guide）。
  → 人工在飞书「站点台账(人工)2026-11」填两列广告位代码，20:00 `sync-ledger-manual` 自动注入并部署，之后重跑 `check-ad-slots.mjs <site> --live`。
- ⚠️ GSC：验证文件已在线（`/google12f8715471cef7b7.html` 200），需在 GSC 确认属性并提交 sitemap。

## 4. 其它

- 1666amsterdamwiki（04:00 轮建站）的「看板线上未生效」缺口本轮已修：清空 dashboard 项目 rootDirectory → 重新部署 → `/api/traffic` 现含该站，`check-new-sites --site 1666amsterdamwiki` exit 0。
- 两站 GA4 由 `new-site.mjs` 自建：breathedge2wiki `G-3GEDD6ZYH1`（property 565037739）、footballlifesimulatorwiki `G-YT371BGHRJ`（property 565012802），dashboard 已注册并线上可见。
