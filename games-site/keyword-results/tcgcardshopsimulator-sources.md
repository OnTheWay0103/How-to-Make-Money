# TCG Card Shop Simulator — 素材源与事实底稿

> 抓取日期：2026-11-12（全部事实均在该日重新抓取，不是记忆）
> AppID：3070070 ｜ 域名：`tcgcardshopsimulatorwiki.vercel.app`
> 规则：官方源优先于第三方；本文件没收进来的数字，写作时一律不写。

## 一、官方源（Steam，2026-11-12 抓取）

### S1. Steam 商店页 / appdetails
- URL：`https://store.steampowered.com/app/3070070/TCG_Card_Shop_Simulator/`
- 抓取接口：`https://store.steampowered.com/api/appdetails?appids=3070070&l=english&cc=us`
- 取到的事实：
  - 名称 **TCG Card Shop Simulator**；类型 `game`；非免费
  - 开发商 = 发行商 = **OPNeon Games**
  - 品类：**Simulation**
  - 发售日：**Sep 14, 2026**（`coming_soon: false`）
  - 价格：原价 **$19.99**，抓取时 **-15% → $16.99**
  - 平台：**Windows 仅**（mac: false / linux: false）
  - 分类：Single-player、Steam Achievements、Full controller support、Steam Trading Cards、Camera Comfort、Custom Volume Controls、Playable without Timed Input、DualShock 手柄支持等
  - `recommendations.total` = **48,608**
  - DLC：**无**（`dlc: null`）
  - 无 Metacritic 分（`metacritic: null`）
  - 商店正文五个卖点：Manage Your Shop / Card Collection / Host Game / Order Products / Expand Your Business
  - 截图 20 张、视频 4 个

### S2. Steam 官方公告 —「🃏TCG Card Shop Simulator 1.0 Update🃏」（2026-09-14）
- URL：`https://steamcommunity.com/app/3070070/allnews/`（正文接口 `ISteamNews/GetNewsForApp/v0002/?appid=3070070`）
- 取到的事实：
  - **2024-09-15** 上线 Early Access（比原计划早一个月）；三天内卖出 10 万份
  - 1.0 同时上线**全部主机平台**，移植由 **General Arcade** 完成
  - EA → 1.0 累计：可解锁售卖物品 **77 → 111**；家具类型 **21 → 43**；可收集卡牌 **2714 → 4436**；装饰 **273** 种；社区同人海报 **55** 张
  - **可玩 TCG（Tetramon）**：一局 **3–5 分钟**，对着坐在 play table 等位的单个 NPC 按 **鼠标右键 / 手柄右侧面键** 开打，店铺照常营业
  - **规则书**与**组卡**都在 **Workbench**；Workbench **店铺 7 级解锁**
  - 卡组 **50 张**；牌盒/桌垫按已解锁 license 选
  - 可复制卡组列表分享给别人
  - 可以**参加自己办的锦标赛**，名次靠前可拿走奖品
  - **Ascension** 扩展包 + **1452 张新卡**
  - 1.0 新增 **5 个 Steam 成就**
  - 模型/贴图优化、内存占用降低
- 同期补丁（同一公告尾部）：1.01 加右键跳过评级开卡动画；1.02 低等级打赢对决也有更高概率拿到 Ascension 卡包

### S3. Steam 官方公告 —「TCG Card Shop Simulator 1.0 Update FAQ」（2026-09-14）
- 取到的事实：
  - 存档 **从 0.70 起可直接续用**，不需要新开档
  - Tetramon **只能对 NPC 打**，**近期没有联机计划**
  - 路线图上 1.0 未包含的内容会在后续更新补
  - 1.0 之后仍会继续更新
  - 做过模型与内存优化
  - **主机与 Steam 之间没有跨平台存档**

### S4. Steam 官方公告 —「1.0 Release Date Announcement」（2026-08-15）
- 取到的事实：官方原话是 "launching in 1.0 on **September 15th**"
- ⚠️ 与 Steam 商店页的 **Sep 14, 2026** 存在一天差异（时区口径），站内两处都写清，不替官方圆场

### S5. Steam 官方公告 —「Ghostly Halloween Update 1.03」（2026-10-28）
- 取到的事实：
  - 新增 6 张 Ghost 卡，Ghost 卡总数 **24 张**
  - Tetramon / Destiny Bulk Box 合并为通用 **Bulk Box**，为后续扩展做准备
  - 新增 **OG Bulk Box (Omega Grade)**，基础价 **4000**，当散卡总价值超过 **$5,000** 时生成
  - 旧的 Tetramon / Destiny Bulk Box 仍在游戏内，但不再出现在价格 App，也不能再合成
  - Workbench 价格滑块上限提到 **$100**
  - 修 GPU 占用过高、TCG 卡牌卡住、画质设置失效、阴影闪烁等
  - 1.04/1.05：修展示柜贴图、雕像材质、散卡盒材质、价签拉伸、部分家具发黑

### S6. Steam 官方公告 —「Early access build 0.66 - Workers Skill Level, Bonus and More」（2026-01-06）
- 取到的事实：
  - 员工**技能等级**系统：重复做同一件事会涨技能，**每一级 +8% 操作速度**
  - 可以发**奖金（bonus）**，临时提升速度与士气
  - 新员工任务：**Restock Card**
  - 新增 **Card Storage Shelf**（员工补卡必须有它；也可设成私用不给员工拿）
  - Card Storage Shelf 与 Bulk Donation Box 支持 **Quick Fill**（仅未评级卡）
  - 新增 **Empty Box Storage**、**Tetramon Shelf**、**Corner Shelf**、**Box Shelf**
  - **店铺评分越高，play table 收费上限越高**
  - 下调 play table 的 XP 收益

### S7. Steam 官方公告 —「Early access build 0.65 - Workers Update and Bulk Donation Box」（2025-11-29）
- 取到的事实：
  - **Bulk Donation Box**：顾客会来拿里面的东西，**很可能会留下好评**
  - 员工新增任务：Refill Scent、Refill Pack Machine；新增**次要任务**（主任务做完自动去做次要任务）
  - 顾客坐进 play table 后立刻可以刷出新顾客
  - 评级选卡改为**鼠标右键**，左键是放大查看

### S8. Steam 官方公告 —「Early access build 0.62 - Scanner Order」（2025-10-21）
- 取到的事实：
  - 手机新增 **Scanner App**：扫仓库货架上的货直接补单
  - 仓库货架改成单面（空间更大）
  - 单次补单箱数上限 **100 → 500**
  - 场景内包裹箱上限 **2000**，超出部分先存起来

### S9. Steam 官方公告 —「Early access build 0.60 - Card Grading」（2025-08-23）
- 取到的事实：
  - 送评通过手机上的 **The Cardinal's Grading** App；一个包裹最多 **8 张**
  - 评级时间与价格取决于选的服务档位
  - 评级卡有专门相册（按 "Graded" 排序）；价格曲线可以按**具体分数**看市场价
  - **Pack Opener Machines** 在 MY DIY 购买，塞卡包进去自动开；不同机器容量与开包时间不同
  - 新增 **god pack** 概率
  - 新增 2 个 play table（黑/白）、2 个墙面卡牌展示柜
  - 天花板 7 种、地板 27 种、墙面 28 种材质
  - 顾客可买卖/交换评级卡；顾客交易时**可能指定要你相册里的某张卡**

### S10. Steam 官方公告 —「Early access build 0.70 - Tournament Update」（2026-03-19）
- 取到的事实：
  - MY DIY 新增 **Tournament Prize Shelf**
  - 手机新增 **Tournament** App：办赛规模 **8–32 人**
  - 可自选 **第 1 / 2 / 3 / 前 8** 的奖品
  - 按奖品价值自定**报名费**
  - 桌子要设**桌号**，参赛者才对得上
  - 比赛期间实时显示对局比分与数据；结束时获奖者会在奖品架前合影
  - 同版本新增手机 **Camera** App（照片存到 Gallery App）

## 二、社区源

- 2026-11-12 尝试读取的 Steam 社区指南（`?id=3802768054`、`3803491330`、`3344069965`、`3681431932`、`3591967746`、`3334915504`）全部返回 **HTTP 429**，正文未取到；Fandom `tcg-card-shop.fandom.com` 本机 DNS 被污染（解析到 Facebook IP），**同样没读到**。
- 结论：**本轮没有可引用的社区正文**。所有页面第二来源用**另一篇官方文档**（不同更新公告是彼此独立的文件），写作时不得出现「社区普遍认为」「玩家实测」这类没有读过原文的说法。
- Tetramon 具体对战规则（胜负条件、回合流程、奖品数）**只在游戏内 Workbench 规则书**里，站内**一律写 `不可判定`**，不得编造。

## 三、写作红线（本游戏特有）

1. **联机**：官方 FAQ 明说只有 NPC 对战、近期无联机计划。词表里 `multiplayer mod` 一大堆 —— 只能写「官方没有联机 + 社区有 mod，mod 未经官方确认，本页不背书具体 mod」。
2. **没有兑换码**：这是单机模拟游戏，`multiplayer codes` / `redeem code` 是无效需求，页内直接说明「本作没有 codes」。
3. **价格一律写抓取日价格**：$19.99 原价、抓取时 -15% 到 $16.99，并注明「2026-11-12 抓取，折扣会变」。
4. **发售日**：Steam 商店页 Sep 14, 2026；官方公告写 September 15th —— 两个都写，标注差异来源。
5. **不要编造**：店铺等级表、卡牌掉率、具体涨价倍率、员工工资数值、单卡价格，官方都没公布 → `不可判定`。
