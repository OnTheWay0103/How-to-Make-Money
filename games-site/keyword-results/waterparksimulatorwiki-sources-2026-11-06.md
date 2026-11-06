# Waterpark Simulator — 素材表（2026-11-06 反馈驱动扩词）

> 对应页面：`waterparksimulatorwiki/content/guides/ticket-machine-entrance-queue-guide.md`
> 选题：入口吞吐瓶颈 —— 客人为什么排现金队、跳过自助售票机，以及第二个售票机的已知 bug。
> 采集方式：Steam 官方新闻 API（`ISteamNews/GetNewsForApp/v2`，`dig @1.1.1.1 api.steampowered.com` → `curl --resolve`）、Steam 官方商店页/appdetails、Steam 社区讨论（本机 DNS 污染 + 连接超时，只能经搜索索引读取摘要）、独立 fan wiki。Google Suggest 只作需求证据，不作事实来源。

## 玩家反馈证据（2026-11-06）

- Steam 讨论帖 **“All of my customer have cash instead of card”**（app 3293260）：
  - 玩家报告：即使有 2 台售票机，客人仍集中排人工现金柜台；现金队一长，客人直接掉头离开，而不是去用自助机。
  - 同一帖报告：第二台机器每天大约只有 5 名客人使用；客人数量卡在 85–87，够不到 100 人成就。
  - 玩家给出的绕过办法：把入口用高栅栏围住 + 发传单，让客人卡在原地并计入当天人数；有人报告 88 人 + 12 个传单客人 = 100。
  - 帖子日期未在搜索索引中暴露；访问日期 2026-11-06。Steam 社区域名从本机直连超时，内容经搜索索引摘要核对，未逐字抓取原帖。
- Steam 讨论帖 **“Feedback Ticket Machines”**（app 3293260）：
  - 玩家原话（经搜索索引）：*“when you have 2 ATMs, they will get bugged and they will get stuck on using it, so I would recommend not have the second ATM at the moment.”*
  - 与官方 0.2.32 补丁里“still working on a bug that affects the second ticket machine in some cases”相互印证。
  - 访问日期 2026-11-06；同样未能直连原帖。
- 聚合站 `videogamescritic.com` 的 405 篇 Steam 评测采样（2026-10-30 访问）把 `Bugs & crashes` 列为负面评测第一梯队（19%），与“入口排队/卡住”类投诉量级一致；该数据是聚合站自制统计，不是官方。

## 来源 1：A 官方 — UPDATE 0.2.32（售票机队列 + 第二台机器 bug）

- URL: https://store.steampowered.com/news/app/3293260/view/1809869180194995
- 发布日期：2025-09-09；访问日期：2026-11-06（HTTP 200）
- 原文：
  - `Ticket machines and ticket sellers now allow longer queues (still working on a bug that affects the second ticket machine in some cases)`
  - `We also made some improvements for the achievement hunters with more people queuing for the ticket machines and cleaning poop in pools, counting in more ways.`
- 用途：证明“入口排队容量”和“第二台售票机 bug”是官方承认过的问题，不是玩家臆测。

## 来源 2：A 官方 — UPDATE 0.2.35（售票机改进）

- URL: https://store.steampowered.com/news/app/3293260/view/1810503566417317
- 发布日期：2025-09-11；访问日期：2026-11-06（HTTP 200）
- 原文：
  - `Ticket machines have been improved and should work as planned now`
  - `Improvement in ticket vendors' performance.`
- 用途：官方声称售票机已修；玩家后续仍报告第二台机器异常，正文按“官方已修 / 社区仍有报告”并列呈现。

## 来源 3：A 官方 — UPDATE 0.2.74（取消售票员人数上限）

- URL: https://store.steampowered.com/news/app/3293260/view/1813674388943779
- 发布日期：2025-10-16；访问日期：2026-11-06（HTTP 200）
- 原文：`Removed the limit on hiring ticket sellers to 2 simultaneous ones`
- 用途：支持“多雇售票员、在开门前站好位”的建议有官方依据。

## 来源 4：A 官方 — UPDATE 0.2.86（在线售票研究）

- URL: https://store.steampowered.com/news/app/3293260/view/1814309641444901
- 发布日期：2025-10-23；访问日期：2026-11-06（HTTP 200）
- 原文：
  - `Online ticket research. Allows visitors to buy tickets before getting to the park (time to get that 100 visitors achievement)`
- 用途：官方把“在线售票研究”直接和 100 人成就挂钩，是本文最重要的一条官方依据。

## 来源 5：A 官方 — UPDATE 1.0.30（售票亭权限 + 入口玻璃）

- URL: https://store.steampowered.com/news/app/3293260/view/1839676055898488
- 发布日期：2026-08-04；访问日期：2026-11-06（HTTP 200）
- 原文：
  - `Improved the permissions system for the multiplayer host on their second computer in the ticket booth, allowing them to set the settings to all players (build, destroy, hire staff, open park)`
  - `First time in multiplayer, pop up to explain ticket booth PC settings`
  - `Improved texture on entrance glass`
- 用途：说明 1.0 后售票亭仍是多人模式的关键节点；本文不展开多人分工，只引用“售票亭 PC 设置”存在。

## 来源 6：A 官方 — 0.4 更新（沙盒/简单模式禁用成就）

- URL: https://store.steampowered.com/news/app/3293260/view/1832065502814385
- 发布日期：2026-05-08；访问日期：2026-11-06（HTTP 200）
- 原文：
  - `Sandbox Mode - ... (achievements are disabled in this mode)`
  - `Easy Mode - ... (achievements are disabled in this mode)`
- 用途：排除“为什么 100 人到了却不跳成就”的一个常见原因。

## 来源 7：A 官方 — Steam 商店页 / appdetails

- URL: https://store.steampowered.com/app/3293260/Waterpark_Simulator/
- 访问日期：2026-11-06（HTTP 200）
- 关键内容：`From selling tickets, serving food, saving drowning guests...`；发售日 `31 Jul, 2026`；开发商 CayPlay。
- 用途：确认“卖票”是官方列出的核心循环，以及游戏版本与发售信息。

## 来源 8：B 社区 — Steam 讨论 “All of my customer have cash instead of card”

- URL: https://steamcommunity.com/app/3293260/discussions/0/603040419439515590/
- 访问日期：2026-11-06（本机无法直连 steamcommunity.com，经搜索索引读取摘要；原帖日期未暴露）
- 关键内容：客人集中排人工现金柜台、第二台机器每天约 5 人使用、队伍过长客人离开、卡在 85–87 人、栅栏 + 传单绕过法。
- 标注：正文一律标 `[Community]`；未由官方确认的 AI 选队逻辑标 `[Unconfirmed]`。

## 来源 9：B 社区 — Steam 讨论 “Feedback Ticket Machines”

- URL: https://steamcommunity.com/app/3293260/discussions/0/603039786130910648/
- 访问日期：2026-11-06（同上，经搜索索引读取摘要）
- 关键内容：玩家原话不建议同时放两台 ATM，称第二台会卡住；与官方 0.2.32 的第二台机器 bug 说明一致。
- 标注：`[Community]`。

## 来源 10：C 第三方 — waterparksimulator.art《Ticket Machine: Unlock & Fix Guide》

- URL: https://waterparksimulator.art/guides/waterpark-simulator-ticket-machine/
- 访问日期：2026-11-06（HTTP 200）
- 关键内容：
  - `The Waterpark Simulator ticket machine is not a build-menu item.`
  - 位置：`outside the park, on the left of the entrance`
  - 解锁：办公室研究桌的 park 相关页签，花研究点购买售票机条目
  - `The manual counter and the automated machine work as two layers of the same entrance.`
  - 教程存档 bug：教程中存档退出会让研究桌失效；建议一次不存档打完教程（该页自述为社区报告，未获官方确认）
- 标注：`[Third-party]`；其中“教程存档 bug”与具体成本标 `[Unconfirmed]`，正文不写成官方机制。

## 来源 11：C 第三方 — waterparksimulator.wiki《Tickets and Cheaters Guide》

- URL: https://waterparksimulator.wiki/guides/tickets-and-cheaters/
- 访问日期：2026-11-06（HTTP 200；页面标注 Sep 2026）
- 关键内容：
  - `Every sale at the booth asks two questions: who is this guest, and do they need slide access?`
  - `During the first rush, sell tickets yourself.`
  - `Agents often cannot match your speed until the opening wave is trained.`
  - 付费入场以腕带显示；无腕带者为逃票客
- 标注：`[Third-party]`。只用于“开门首波自己卖票、售票员需要训练”这类操作建议，不用于数值。

## 标注原则

- 官方补丁原文（0.2.32 / 0.2.35 / 0.2.74 / 0.2.86 / 1.0.30 / 0.4）：`[Official]`。
- Steam 讨论帖里的玩家行为观察与百分比：`[Community]`。
- 自助机/柜台的具体分工、第二台机器当前是否仍 bug、客人 AI 为何偏向现金队：官方未逐条说明 → 正文标 `[Unconfirmed]`，不写成确定机制。
- 第三方 fan wiki 只用于位置与解锁路径这类可交叉核对的操作信息：`[Third-party]`。
