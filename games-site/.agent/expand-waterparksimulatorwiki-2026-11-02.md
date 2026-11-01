# EXPAND-2026-11-02-B — waterparksimulatorwiki

- 状态：**成功**
- 站点：`waterparksimulatorwiki`（Waterpark Simulator）
- 新页 slug：`repair-breakdown-golden-hammer-guide`
- 标题：Waterpark Simulator Repair: Breakdowns & Golden Hammer
- 文件：`waterparksimulatorwiki/content/guides/repair-breakdown-golden-hammer-guide.md`
- 线上：https://waterparksimulatorwiki.vercel.app/guides/repair-breakdown-golden-hammer-guide

## 1. 所选玩家问题

**「东西坏了怎么修、为什么修完还是 Out of Order、维护工为什么站着不动、Golden Hammer 在哪、Royal Hammer 值不值得买？」**

三条件依据：

1. **高频且有搜索证据**：2026-11-02 用 `node scripts/harvest-keywords.mjs --game "Waterpark Simulator" --slug waterparksimulatorwiki --genre "water park management sim" --seeds "repair,breakdown,broken,maintenance,hammer,durability,golden hammer,fix"`（hl=en&gl=us）采到 126 个有效词，其中直接相关 35 个，包括 `repair buildings`、`repair pool`、`repair worker`、`maintenance staff`、`maintenance worker`、`what does maintenance do`、`golden hammer`、`golden hammer beach`、`golden sledge hammer`、`what does golden hammer do`、`100k hammer`、`royal hammer`、`what does royal hammer do`、`sledge hammer`、`lost hammer`、`ps5 broken`。搜索建议只作需求证据，不作事实来源。
2. **具体**：不是「怎么做维修」的大类，而是三个可核对的具体故障：breakdown 如何解除、pool 修完后为什么还要 plug、维护工为什么在 90% 耐久时不动。
3. **站内未覆盖**：现有 24 篇中，`controls-guide` 只写「hammer 可修、按住左键」，`research-tree-guide` 只写 hammer 升级在研究树，`staff-management-guide` 只写 handyman 会修，`achievements-guide` 只写 500 次维修/5 秒内维修成就，`endgame-guide` / `seasonal-events-guide` 只顺带提 breakdown。没有任何一篇讲：breakdown 状态定义、hammer 与 plug 的两步关系、维护工触发阈值、Golden Hammer 位置与刷新机制、Royal Hammer 的实际功能。已对 `repair|breakdown|maintenance|durabilit|golden hammer|plug` 全站 grep 确认无同主题页，且与昨日 `halloween-event-candy-guide` 零重叠。

## 2. 玩家反馈采集（真实来源 + 抓取方式）

官方补丁公告通过 Steam News API 直取（`api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3293260`），并用 `dig @1.1.1.1 store.steampowered.com` + `curl --resolve` 复核商店页。Steam Community 讨论区与 Reddit 本机仍不可达（DNS 污染到 Meta/Akamai 错误 IP），相关串只能通过搜索引擎索引读取，已在来源条目中注明。

| 来源 | URL | 日期 | 关键内容 |
|---|---|---|---|
| Steam 官方 1.0 发售公告 | https://store.steampowered.com/news/app/3293260/view/1839676055888453 | 2026-07-31 | Breakdown 定义：部分设施会彻底坏掉，修好前一直 out of order；Royal Hammer「No extra function beyond a regular hammer」 |
| Steam 官方 2026-08-13 公告 | https://store.steampowered.com/news/app/3293260/view/1840944183777953 | 2026-08-13 | 「Golden hammer now fixes anything in one hit」；「New message indicating the pool needs to be repaired before using the plug when it hits 0%」；修复空池跳水受伤 |
| Steam 官方 1.0.43 | https://store.steampowered.com/news/app/3293260/view/1840310314343176 | 2026-08-06 | 「Golden hammer is now more powerful than regular hammer」；新增 Saboteur 访客，会拿大锤拔掉泳池塞子 |
| Steam 官方 2026-08-21 公告 | https://store.steampowered.com/news/app/3293260/view/1841579228669287 | 2026-08-21 | 「Golden Sledgehammer can now be found in the beach map too」 |
| Steam 官方 1.0.48 | https://store.steampowered.com/news/app/3293260/view/1840310314345774 | 2026-08-07 | 「Hammering no longer heard everywhere」；Easy/Sandbox 员工不会辞职 |
| Steam 官方 1.0.91 | https://store.steampowered.com/news/app/3293260/view/1843481262696049 | 2026-09-11 | 多人模式可禁止非房主操作 pool plug |
| Steam 官方 1.0.119 | https://store.steampowered.com/news/app/3293260/view/1847286114037207 | 2026-10-23 | 员工不再卡住/瞬移；UI 正确显示员工在做什么 |
| Steam 官方 0.4.21 | https://store.steampowered.com/news/app/3293260/view/1833334318566037 | 2026-05-20 | 修复部分模式 durability/cleanliness 数值不下降的问题，确认设施有耐久值 |
| Steam 商店页 | https://store.steampowered.com/app/3293260/Waterpark_Simulator/ | 2026-11-02 抓取 | 英文评测 10,165 条，96% 好评；近 30 天 478 条，97% 好评；1.0 发售 2026-07-31，CayPlay 自研自发 |
| Steam 讨论区「Staff」 | https://steamcommunity.com/app/3293260/discussions/0/603040419439383247 | 2026-11-02 经搜索索引读取 | 玩家称 staff「just walk around aimlessly」；回复称维修/清洁工要等设施过阈值才动手，~90% 耐久或 ~85% 清洁度时不动 |
| Steam 讨论区「Hella fun game but OMG the INJURIES!」 | https://steamcommunity.com/app/3293260/discussions/0/603041053825635327 | 2026-11-02 经搜索索引读取 | 受伤频发，高阶池/滑道能降低受伤，部分 4–5 星滑道有 bug |
| 第三方 wiki：Breakdown and Repairs | https://waterparksimulator.wiki/guides/breakdown-repairs/ | 2026-08-04 更新 | Breakdown 是硬停机；hammer 修 cracked pools/broken segments/flagged facilities；修完 refill plug；修好仍离线就 save/reload；明确拒绝编造维修时长与故障率 |
| 第三方：Golden Hammer & Royal Hammer | https://waterparksimulator.art/guides/waterpark-simulator-golden-hammer/ | 2026-09-16 核验 | 城市公园橡皮鸭堆可取；一击维修；退出游戏重置；城市地块全扩建后可能拿不到；Royal Hammer $100,000 纯外观 |
| 第三方：Staff Guide | https://www.whisperofthehouse.com/waterpark-simulator/staff-guide | 2026-08-01 更新 | 多设施可同时坏时再加 Maintenance；员工会休息、会走路；晚班招聘可能次日才出现；慢是布局问题 |
| 第三方：Tools | https://waterparksimulatorgame.wiki/guides/tools/ | 2026-11-02 抓取 | Royal Hammer 与普通 hammer 同功能；Golden Hammer 一击维修、退出重置、全扩建后可能拿不到；sledgehammer 是拆除工具不是维修工具 |

**采集限制（如实记录）**：`steamcommunity.com` 与 `reddit.com` 本机仍被 DNS 污染/直连拒绝，`r.jina.ai` 代理也 ECONNRESET。Steam 讨论串只能读到搜索索引摘要，**没有逐字引用玩家原话**；正文中所有玩家侧陈述均标 `[Community]`，阈值百分比明确写成「player observation」。未编造任何玩家引文。

## 3. 事实分级与不可核验项

- `[Official]`：Breakdown 定义（out of order until fixed）；pool 0% 必须先修再 plug；空池跳水会受伤；Golden Hammer 一击维修、比普通 hammer 强、Beach 图有 Golden Sledgehammer；Saboteur 会拔塞子；1.0.91 多人 plug 权限；1.0.119 员工卡住/瞬移修复与 UI 状态；设施有 durability 数值；Royal Hammer 无额外功能；商店页评测数。
- `[Community]`：维护工 ~90% 耐久 / ~85% 清洁度才动手（玩家观察）；城市公园橡皮鸭堆位置；Golden Hammer 退出重置；全扩建城市地块后拿不到；员工维修不计入个人维修成就；龙卷风/黑帮袭击造成设备损坏。
- `[Third-party]`：breakdown 随园区扩张而聚集；修好仍离线先 save/reload；维护工迟到岗/休息/移动速度；hammer 与 plug 的具体操作顺序。
- `[Unconfirmed]`（文中 1 处）：主机版 Golden Hammer 是否可拿——至少一条 Xbox 报告称找不到鸭堆。
- **未编造数值**：全文只出现官方原文的 0%、1.0.43/1.0.91/1.0.119/0.4.21 等版本号、商店页 10,165/96%/478/97%、社区来源的 $100,000 与 ~90%/~85%（均标来源层级）。没有写「每 X 分钟坏一次」「维修耗时 Y 秒」这类故障率/时长。
- **缺席断言处理**：没有写「游戏没有关闭 breakdown 的开关」，只写「本指南查阅的官方补丁公告未列出该开关」，并按 `[Unconfirmed]` 处理 Sandbox 是否禁用 breakdown。

## 4. 规格自检

| 项目 | 结果 |
|---|---|
| 正文词数 | **1,469**（口径 1,200–1,500；lint 通过） |
| title | 54 字符（40–60） |
| description | 157 字符（140–160） |
| H1 | 1 个（源码与线上均为 1） |
| 首段 | 54 词（40–60） |
| 站内链接 | 14 条，去重 10 个 slug，全部存在 |
| related | 块状数组 5 条：staff-management / research-tree / achievements / money-making / co-op-multiplayer，全部存在 |
| 重复 | 站内 title/description 无重复（seo-check ERROR 0） |
| 页面类型 | FAQ 式故障排查 + 机制参考，非「Complete Guide to X」 |

## 5. 命令与 exit code

| 命令 | Exit | 结果 |
|---|---:|---|
| `node scripts/expansion-targets.mjs --verify waterparksimulatorwiki` | 0 | PV30=1032，状态=加码，在可扩清单内 |
| `node scripts/harvest-keywords.mjs --game "Waterpark Simulator" ... --json /tmp/wp-repair-keywords.json` | 0 | 原始 173 / 去重 135 / 有效 126 / 锚定率 93.3% / 失败 0 |
| `node scripts/lint-guides.mjs waterparksimulatorwiki` | 0 | 25 篇全部通过（新页 1,469 词） |
| `node scripts/seo-check.mjs --site waterparksimulatorwiki --live --report .agent/seo-fix-waterparksimulatorwiki.md`（部署前） | 0 | ERROR 0 / WARN 57 |
| `node scripts/check-ad-slots.mjs waterparksimulatorwiki` | 0 | 通过 1 / 失败 0 |
| `node scripts/check-site-residue.mjs waterparksimulatorwiki` | 0 | 无模板残留 |
| `./deploy-wiki-site.sh waterparksimulatorwiki` | 0（日志 `status:"ok"`） | 新部署 `waterparksimulatorwiki-jhw7k4t2l`，alias HTTP 200 |
| `node scripts/check-ad-slots.mjs waterparksimulatorwiki --live` | 0 | 通过 1 / 失败 0 |
| `node scripts/seo-check.mjs --site waterparksimulatorwiki --live --report .agent/seo-fix-waterparksimulatorwiki.md`（部署后） | 0 | ERROR 0 / WARN 57（全为存量） |

## 6. QA quick 结论

- **虚构检测**：✅ 通过。breakdown 定义、pool 0% 先修再 plug、Golden Hammer 一击/Beach 位置、Saboteur、多人 plug 权限、1.0.119 员工修复均出自官方公告原文；$100,000、鸭堆位置、退出重置、维护工阈值均标 `[Community]`/`[Third-party]`，未写成官方事实；未出现自造维修时长、故障率、维修费用。
- **模板残留**：✅ `check-site-residue.mjs` exit 0。
- **内部一致性**：✅ 与 `controls-guide`（hammer 按住左键）、`research-tree-guide`（hammer 升级在 Maintenance 分支）、`staff-management-guide`（handyman 修设施）、`achievements-guide`（手动维修计数）方向一致；与 `chlorine-dirty-pool-water-guide` 明确分工（脏水 vs 硬停机），并在正文互相指引。
- **诚实标注**：✅ 1 处 `[Unconfirmed]`；玩家阈值写成「player observation」；缺席类断言写成「查阅的官方公告未列出」，未写成「不存在」。
- **结论：PASS**（无 🔴；无 🟡 遗留）。

## 7. 部署与线上验证

- 部署时间：2026-11-02 04:11（+0800）
- 新部署：`https://waterparksimulatorwiki-jhw7k4t2l-zhaoq0103s-projects.vercel.app`
- 生产 alias：`https://waterparksimulatorwiki.vercel.app`
- 线上验证（`dig @1.1.1.1` 取 216.198.79.131 + `curl --resolve`）：
  - `/guides/repair-breakdown-golden-hammer-guide` → **HTTP 200**（74,830 B）
  - `<h1>` 数量 = **1**
  - 广告容器 `container-` = **2**（global + guide）
  - `<title>` = `Waterpark Simulator Repair: Breakdowns &amp; Golden Hammer · Waterpark Simulator Wiki`
  - canonical = 自身 URL
  - `/sitemap.xml` 含该 slug（1 条）
  - 正文关键句线上可检索：`Golden Hammer repairs anything in one hit` ×2、`pool must be repaired before the plug` ×2、`Saboteur` ×3

## 8. 遗留问题 / 说明

1. **Steam Community / Reddit 仍不可达**：本机 DNS 把 `steamcommunity.com` 解析到 Meta IP，`reddit.com` 直连被拒，`r.jina.ai` 代理 ECONNRESET。玩家侧证据只能取搜索索引摘要，未能引用逐字原话；若网络恢复可补 2–3 条 Steam 评测/讨论原文。
2. **维护工阈值（~90% 耐久 / ~85% 清洁度）为玩家观察**：官方公告未公布阈值表，正文已标 `[Community]` 并写明不是官方数值。
3. **Golden Hammer 城市位置与重置机制为第三方口径**：官方只确认「一击维修」「Beach 图也有一把」；鸭堆位置、退出重置、全扩建后拿不到均标 `[Third-party]`。
4. **主机版 Golden Hammer 为 `[Unconfirmed]`**：仅一条 Xbox 报告称找不到鸭堆，无官方补丁说明。
5. **搜索引擎索引滞后**：WebSearch 一度显示「1.0.120 无官方公告」，直连 Steam News API 后确认 1.0.120 于 2026-10-28 发布（`posttime` 1793226935）。本轮以官方 API 为准。
6. **存量 57 条 WARN 未处理**：description 长度、词数、title 长度、静态页 canonical 等按 2026-10-29 决定不动；新页未新增 WARN。
7. 未 commit / 未 push（按指令）。未改 `lib/seo-config.ts`、`lib/adsterra-zones.ts`，未改其他站点目录，未手动复制 `AdsterraSlot`。
8. **仓库有其他 Agent 的并发改动**（nivalis / shiftatmidnight / sulfur 等）：本报告只覆盖 waterparksimulatorwiki，未触碰上述文件。

## 9. 本轮文件清单

- 新增：`waterparksimulatorwiki/content/guides/repair-breakdown-golden-hammer-guide.md`
- 新增：`.agent/expand-waterparksimulatorwiki-2026-11-02.md`（本文件）
- 脚本生成/更新：`.agent/seo-fix-waterparksimulatorwiki.md`（seo-check 报告）
- 脚本生成/更新：`.agent/deploy-log.jsonl`（部署记录，共享文件）
