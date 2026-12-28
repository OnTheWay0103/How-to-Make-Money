# 游戏攻略站矩阵 V3 · Money Keywords

> 定位：用「生财有术 Money Keywords」找词方法重做一版游戏攻略流量站，与 V1（`games-site/`）、V2（`games-sites-v2/`）对比测试。
> 原则：先找词、后建站；没有证据不买域名、不动手。

## 当前状态（2026-11-25）

**Money Keywords 已独立跑完 4 轮**，每轮都按 skill 的 01–09 文件落盘、通过 gate5/gate9 检查。四轮结论一致：**不要按老办法再开新站。**

| 轮次 | 方向 | 结论 | 报告 |
|---|---|---|---|
| 第 1 轮 | 2026 年 10–11 月新发售 Steam 游戏（新游戏 wiki） | **0 押注，明确劝退**。同名 `.wiki` 域名发售 1–5 天内被抢注（Dice Hoarder 5 天 3 个域名）；Astro 模板几天铺出大量页面；AI 摘要直答；付费上限只有广告 | `runs/money-keywords-游戏攻略-2026-11-21/09-报告.md` |
| 第 2 轮 | 游戏工具/数据库（calculator/database/map） | **0 押注**。需求真实，但赢家靠数据护城河：Probonk 解析 `.bak` 存档、Untapped 真实 pick 率、tbhindex live prices；静态计算器/数据库难赢 | `runs/money-keywords-游戏工具-2026-11-21/09-报告.md` |
| 第 3 轮 | V1 自己的 GSC 缺口（已有曝光/排名、无对应页面） | **0 个新站押注，但产出 6 个现有站补页动作**。最大缺口 `moonlight peaks casino`（2,982 曝光）是误搜陷阱（游戏无赌场）；最快见效的是 `gogo town layout ideas`（排名 3.2、CTR 10.7%） | `runs/money-keywords-GSC缺口-2026-11-21/09-报告.md` |
| 第 4 轮 | 2026-11-13～11-24 新游攻略词 | **查询级 13 条归组后，5 个游戏只有 1 个站级候选：`just volleyball`（3 页 MVP：best settings / controls / codes）**；其余 4 个游戏不做。13 条不是 13 个站，也不是 5 个站 | `runs/money-keywords-新游攻略词-2026-11-25/09-报告.md` |

## 最终建议（V3 的差异不在「再建一批站」）

**停止新开同名游戏 wiki / 静态工具站，把力气放在 V1 现有站的 GSC 缺口补页上。** 现有页已经排在前 10（3.2–7.2），只差一个页面/小节；补页确定性远高于新域名。

优先级：

1. **P0** `gotownwiki`：✅ 已扩写「Go-Go Town layout ideas」（starter crossroads / production belt / tourist quarter 三套模板 + zone-by-zone + 检查清单；SEO ERROR 0）。
2. **P1** `nivalisnightswiki`：⛔ 未写。Thaddeus Retirement 任务页缺可核实来源（Steam 指南 429、wiki.gg 403），按双源规则不编；等本人提供步骤截图/攻略原文。
3. **P1** `moonlightpeakswiki`：✅ 已优化 `potions-guide` 的 Lucky Dust 小节（别名、H2 收 query、FAQ；SEO ERROR 0）。
4. **P1** `sephiriawiki`：✅ 已优化 `builds-guide`（Sephira 拼写别名、Quick Build Picks、Build FAQ；SEO ERROR 0）。
5. **P2** `waterparksimulatorwiki`：游戏专用 layout designer/planner 交互工具页（标题必须写游戏名，避免被当成现实设计）——未做。
6. **不做**：`moonlight peaks casino` 假页、`the mound interactive map`（竞品已有 809 markers）、新域名。
7. **第 4 轮新词**：`just volleyball` 是唯一站级小试候选（1 个站 3 页 MVP：best settings / controls / codes；100–999/月估算）；不是单页，也不是 5 个站。清单见 `新词清单-2026-11-25.md`。

4 周后重新拉这 4 个站的 GSC，比较曝光/点击/CTR/排名；生效判据＝对应查询从缺口清单消失、点击上升。

## 目录

```
game-sites-money-keywords/
├── README.md
├── CLAUDE.md
├── tools/cdp.py                      # Chrome DevTools Protocol 小工具（读谷歌前20/趋势页）
├── .venv/                            # Python 依赖（websocket-client）
└── runs/
    ├── money-keywords-游戏攻略-2026-11-21/     # 第 1 轮：新游戏 wiki
    ├── money-keywords-游戏工具-2026-11-21/     # 第 2 轮：游戏工具/数据库
    └── money-keywords-GSC缺口-2026-11-21/      # 第 3 轮：V1 GSC 缺口
```

每个运行目录含 `01-词根.tsv` → `09-报告.md`，以及可排序筛选的 `08-候选词全表.html`。

## 怎么复跑一轮

1. 浏览器一律用 ego lite（egolite），**禁止启动/接管 Google Chrome**（本人 2026-11-24 硬性规则；旧「调试 Chrome + 9222」方案已于 2026-11-25 弃用）：
   ```bash
   ego-browser skill          # 先读用法指南
   ego-browser nodejs <<'EOF'
   const task = await taskSpace("serp-check");
   const page = task.page("p1");
   await page.goto("https://www.google.com/search?q=test&num=20");
   console.log(await page.title());
   EOF
   ```
   - egolite 复用真实浏览器登录态，谷歌搜索结果不会被换成跳转链接（旧 Chrome 调试实例未登录谷歌导致三轮踩坑的问题，换 egolite 后即消失）。
   - 原 `tools/cdp.py` 已加弃用守卫，执行即报错并指路 ego-browser；页面侧脚本（`google_top20.js`、`trends_table.js`）改经 `page.evaluate()` 执行。
2. 确认 Money Keywords Skill 可用：`~/.claude/skills/money-keywords/`。
3. 查量通道：先跑 `python3 ~/.claude/skills/money-keywords/scripts/dfs.py status`。当前为 `none`，三轮均走纯免费路线；如需月量与 CPC，需本人开 DataForSEO/Glasser。
4. 新建运行目录 `runs/money-keywords-<方向>-<日期>/`，按 01→09 落盘；进第 5 步前跑 `check_step.py gate5 --free`，进第 9 步前跑 `gate9 --free`。
5. 用 `ego-browser nodejs` + `page.goto/evaluate/snapshot` 操作浏览器（替代原 `tools/cdp.py nav/eval/text`）；`google_top20.js`、`trends_table.js` 从 skill 的 `scripts/` 取。

## 关键限制（2026-11-21 实测）

- 调试 Chrome 未登录谷歌：`google_top20.js` 报告部分链接被换成跳转，域名/标题可读，路径不全。
- Ahrefs 免费关键词生成器提交后未返回结果（页面要求登录）；月搜索量、CPC、难度全部「未知」。
- Google Trends 第 1 轮可读，第 2/3 轮页面未渲染出逐期读数表（tables=0）；不估绝对量。
- GSC 数据窗口截至 2026-11-02；GSC 曝光不是月搜索量。

## AITDK 扩展（2026-12-28 安装，ego-lite 内）

- AITDK SEO Extension 3.2.0 已装进 ego-lite（「Load unpacked」方式，**解包目录在 `~/.local/share/ego-extensions/aitdk`**，不放 /tmp，重启不丢）。
- 它是 **sidePanel 扩展**：网页里能确认它注入了 `plasmo-csui#aitdk-sidebar`，但数据要**点工具栏的 AITDK 图标打开侧栏**才渲染（CDP 点不到）。
- 另一个已有的 **SiteData - Traffic Checker/Ads Transparency/SEO analyzer**（DR/traffic/keywords/AdSense reverse lookup）也在 ego-lite 里——查竞争对手流量可优先看它。
- Ahrefs 免费关键词工具仍不出数（要登录）；本人尚未申请 Ahrefs 账号。

## 与 V1/V2 的关系

- V1：62 站 / 1243 篇（截至 2026-11-09），Vercel + GA4 + GSC；本人评估「成果不显著」。
- V2：Next.js + Cloudflare Workers，模板化建站；本人评估「目前也不是很有成效」。
- V3：本目录。三轮证据说明：新游戏 wiki 已被模板化流水线占满；游戏工具已被数据护城河产品占满；**V3 的差异化应放在「用 V1 已有 GSC 数据补页/补工具」**，而不是继续堆站点数量。
