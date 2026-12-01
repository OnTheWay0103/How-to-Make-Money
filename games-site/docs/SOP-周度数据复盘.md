# SOP — 周度数据复盘（GA4 / GSC / Adsterra）

> 建立：2026-12-01。频率：**每周一次**，挂在周一 21:00 的复盘轮（美东周一上午轮）里执行。
> 目标：用同一套口径看「流量—曝光—点击—收入」，每周产出 1 份报告 + 1 张动作清单，避免凭感觉优化。

## 一、一条命令

```bash
node scripts/portfolio-report.mjs
```

- 默认窗口：GA4/Adsterra 近 30 天；GSC 最近 28 个完整日（结束日 = 今天 − 2 天，避开数据回填）
- 输出：
  - `logs/weekly-report-YYYY-MM-DD.md`（人读）
  - `logs/weekly-report-YYYY-MM-DD.json`（机器读，含逐站明细与查询明细）
- 可选：`--days 30`、`--gsc-days 28`、`--top 15`、`--out <path>`、`--quiet`
- 数据源：dashboard `/api/traffic`（GA4 汇总）、GSC Search Analytics、Adsterra Publisher API；D 档名单读 `logs/lifecycle-report.md`

**前置**：先跑 `node scripts/lifecycle-report.mjs --apply`（把 A/B/C/D 写回台账；D 档名单每周更新一次）。
若 dashboard/Adsterra 取不到数，脚本 exit 1 → 本轮记「不可判定」，MUST NOT 用估算值代替。

## 二、口径（MUST 固定，禁止混用）

| 指标 | 来源 | 公式 |
|---|---|---|
| PV / UV | GA4（dashboard） | 近 30 天 pageViews / users |
| GSC 曝光 / 点击 / CTR | GSC | clicks ÷ impressions（Search Analytics 口径） |
| 广告曝光 / 点击 / CTR | Adsterra | clicks ÷ impressions（Adsterra 口径） |
| 收入 | Adsterra | 近 30 天 revenue（USD） |
| RPM | 计算 | 收入 ÷ **GA4 PV** × 1000 |
| eCPM | 计算 | 收入 ÷ **Adsterra 曝光** × 1000 |

GSC 与 Adsterra 的「点击」不是同一件事，MUST NOT 相加；「低 CTR」永远要说明是哪一个口径。

## 三、每周执行步骤

1. `node scripts/lifecycle-report.mjs --apply`（更新 D 档名单）
2. `node scripts/portfolio-report.mjs`（生成周报；第 7 节 = 全站 GSC 28 天环比，第 8 节 = 内容更新页观察名单）
3. 发布到飞书（给本人手机看）：`lark-cli docs +create --doc-format markdown --title "游戏攻略站周报 <日期>" --content @logs/weekly-report-<日期>.md --as user`；把返回的 URL 记进本周周报与台账。
4. 读周报第 4 节「问题清单」与第 6 节「本周动作」，按下表处理
5. 处理完在本周周报末尾加一段「执行记录」（做了什么、没做什么、下周接续），commit
6. 若某个阈值连续 2 周触发，按第四节「升级」处理

## 四、问题 → 动作

| 触发 | 动作 | 护栏 |
|---|---|---|
| 有 PV 但零广告收入（PV≥20） | `check-ad-slots <site> --live`；zones 空 → 飞书人工表 → `sync-ledger-manual --apply` | PV<50 先当样本/AdBlock 波动，观察 1 周；MUST NOT 手改 zones |
| zones 未配齐 | 同上 | 同上 |
| GSC 属性缺失/未验证 | 建属性/本人在 GSC 点验证 → `gsc-submit-sitemaps.mjs` | 验证只能本人点（API 无 siteverification scope） |
| 低 CTR（曝光≥500，CTR<1%） | 用周报 5.1 的高曝光查询重写 title（≤60）/description（≤155）/首段直答；1 周后看 CTR | MUST NOT 靠删页/noindex 改 CTR |
| 排名 4–10 的品牌词（曝光≥200） | 补节 + 内链 + FAQ 结构冲前三 | 比新开站便宜；不降闸门 |
| 过去 90 天有 GSC 点击的 URL 现在 404/410 且无 301 | 在 `next.config.ts` 补 `statusCode: 301` 到最接近的现页，部署后 curl 验证 | URL 冻结：有曝光/点击的 URL MUST NOT 直接删除 |
| sitemap lastDownloaded >14 天 | `gsc-submit-sitemaps.mjs --max-age 0 --site <host>` | 提交是幂等的 |
| D 档（不再维护） | 停止扩词/外链/投入，台账标记；见 `docs/不再维护站点.md` | MUST NOT 删站、下架、改代码 |
| NativeBanner CPM >> SocialBar | 把流量导向攻略页（内链/补高意图攻略），不是加 SocialBar | 广告位只在 layout 挂一次 |
| 收入 Top5 占比 >50% | 对头部站做「防掉排名」周检（GSC 点击/核心词） | 不要用单站 CPM 给全组合做预算 |

**内容更新页观察**：周报第 8 节固定跟踪最近改过的页面（sephiria weapons/tier-list、spiritvale builds/cards、themound bestiary/weapons）。GSC 数据有 2–3 天延迟，更新当周可能还看不到变化；连续 4 周「未回升」→ 按观察/D 档处理，不再投入。

**升级**：同一问题连续 2 周没改善 → 写进下周周报的「升级」栏，主 Agent 决定是加内容、改结构还是停止投入；MUST NOT 用「下周再看」代替。

## 五、与现有轮次的关系

- 周一 21:00 复盘轮：先 `keyword-hit-rate.mjs --write`（词→页→PV），再 `portfolio-report.mjs`（组合面），最后 `lifecycle-report.mjs --apply`（分级）。
- 每日 04:00 / 21:00 轮：只处理增量（建站、扩充、GSC/广告回填），不做全组合分析。
- 周报不替代月报：月度台账仍按 `docs/STRATEGY-生命周期与止损.md` 出 A/B/C/D。

## 六、验收

- 周报文件存在且含：总览、广告位结构、问题清单、高机会查询、动作清单、**全站 GSC 28 天环比**、**内容更新页观察名单**、全站明细。
- 动作清单每一项都能落到一个命令或一个飞书人工项。
- 数据取不到时写「不可判定」，MUST NOT 填 0。
