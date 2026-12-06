# 建站 Brief：Starship Troopers Extermination Class Builds

> 来源：`runs/money-keywords-starship-troopers-2026-12-06/01-09`
> 日期：2026-12-06
> 结论：**条件押注 1 个（class builds）；条件不满足则 0 押注。**

## 1. 站点范围

- 游戏：Starship Troopers: Extermination（Offworld，2024-10-10，Steam appid 1268750）
- 域名：先用现有域名子目录或轻量新站；不急着买域名
- 一句话定位：当前版本的六职业 build 与配装规划
- 目标用户：合作射击玩家、回归玩家、想换职业的玩家
- 用户要完成的动作：选职业 → 看当前版本 build → 回游戏配装

## 2. 第一版页面（5 页）

| page_id | 类型 | 主词 | 优先级 | 必须有功能 |
|---|---|---|---|---|
| class-builds | hub | starship troopers extermination class builds | P0 | 六职业对比表 |
| guardian-build | 职业页 | ... guardian build | P0 | 配装表 |
| sniper-build | 职业页 | ... sniper build | P0 | 配装表 |
| medic-build | 职业页 | ... medic build | P0 | 配装表 |
| weapon-tier-list | 工具页 | ... weapon tier list | P1 | 当前版本 tier 表 |

**第一版不做**：engineer / ranger / demolisher 职业页、base building、bug weak spots。

## 3. 每页模板

- hub：六职业对比表 + 当前 patch + 链接到职业页
- 职业页：当前 patch / 武器 / perk / 团队角色 / 基地建造关系 / 来源
- 武器 tier：按当前版本分 S/A/B，写 patch 日期

## 4. 必须有功能（差别）

1. **build planner**：选职业 → 选武器/perk → 输出一套 build（可以先是简单表单 + 文本结果）。
2. 或 **六职业对比表**：DPS / 生存 / 团队价值 / 上手难度。

**没有第 1 或第 2 个，就不要做**：Steam 指南 + 新 wiki 已覆盖纯文字。

## 5. 差别要求

1. 当前版本（写 patch 日期），不是 2 年前的 Steam 指南。
2. per-class 页，不是一页六职业。
3. 可操作的工具/对比表。

## 6. 内容深度

- 每个职业页 800–1200 字 + 1 张配装表
- hub 600 字 + 对比表
- 必须有来源：官方 patch notes / Steam 指南 / 实测

## 7. 更新节奏

- 每个 patch 更新一次；至少一月一查
- 页面上写「Last updated / patch」

## 8. 变现

- 广告 + affiliate（游戏 key/硬件）
- 不放订阅；没有付费产品

## 9. 验收标准

- [ ] 5 页上线
- [ ] 每页 title/H1 含 primary query
- [ ] 每页含 query_group 的 2–3 个变体
- [ ] build planner 或对比表可用
- [ ] 内链无孤儿页
- [ ] 线上 200、sitemap 收录
- [ ] GSC 基线记录

## 10. 不做什么

- 不铺 6 个职业 + base + bugs + weapons 的 10 页大站
- 不做纯文字 Steam 指南复述
- 不买域名，先用现有资产验证
- 28 天单页曝光 <50 就停
