# GROUND BRANCH — 素材源清单（每页 ≥2 源，≥1 官方）

> 抓取日期：2026-11-12（全部为官方一手源；Steam 商店页经 `--resolve` 直连抓取，公告经 `ISteamNews/GetNewsForApp` 拉原文）

## 官方源（S）

| 编号 | 源 | URL | 类型 | 抓取日 | 备注 |
|---|---|---|---|---|---|
| S1 | Steam 商店页 | https://store.steampowered.com/app/16900/ | 官方（Valve 托管） | 2026-11-12 | 名称 GROUND BRANCH；开发 BlackFoot Studios / MicroProse Software；发行 MicroProse Software；1.0 发售 2026-07-16；Windows 单平台；¥90；类型 Action / Indie / Simulation |
| S2 | Build Update #064「V1.0 Now Available!」 | Steam 公告 2026-07-16 | 官方 | 2026-11-12 | 1.0 全量更新日志：Operations Prologue（Onyx Flame / Gilded Arrow）、护甲系统、门与破门、Extraction 模式、地图（Border / Outpost / Airbase 重制 / Hospital 重制 / Creek 改版）、AI 重写、月相参数、武器与配件、角色自定义 |
| S3 | 官方改装站 | https://wiki.groundbranch.com/ | 官方 | 2026-11-12 | `/modding`：Quick Create（非资产 mod）与 Mod Kit / SDK（资产 mod）；`/modding/non-asset-file-types`：文件类型表；`/modding/sdk/installing-modkit`：Mod Kit 仅通过 Epic 商店免费获取，当前仅支持武器 mod |
| S4 | 当前在线人数 API | https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=16900 | 官方 | 2026-11-12 | 仅用于量级，不写进正文断言 |
| S5 | Intel Report #034 | Steam 公告 2026-10-29 | 官方 | 2026-11-12 | V1.1.0 + Chapter 1 定于 11 月 12 日；Persian Gulf hotspot + 3 个任务（Tanker / Rig / Docks）；UV5 迁移（未来）；肩拍、AI 空闲动画、人质/HVT 行为 |
| S6 | Intel Report #033 | Steam 公告 2026-09-29 | 官方 | 2026-11-12 | Persian Gulf 三个任务的所在地图；民用 AI（警报面板）、HVT 捕获机制、友好 AI 延后到 Chapter 1 之后 |
| S7 | Build Update #065（Hotfix 1） | Steam 公告 2026-07-23 | 官方 | 2026-11-12 | 安装体积 100GB→39.4GB；DX12 启动项临时移除（`-dx12` 手动启用，可能崩溃）；新手柄配置；武器晃动上限下调约 30%；部位伤害调整 |
| S8 | Build Update #066（Hotfix 2） | Steam 公告 2026-07-30 | 官方 | 2026-11-12 | 对话音量滑杆（Settings › Audio）；AI 能听见同伴枪声；AI 转向速率按难度生效；软甲首击可被步枪穿透 |
| S9 | Build Update #067（Hotfix 2.5） | Steam 公告 2026-07-31 | 官方 | 2026-11-12 | VOIP 设置回滚、IR 激光/NVG 同步修复 |
| S10 | Build Update #068（Hotfix 3） | Steam 公告 2026-08-25 | 官方 | 2026-11-12 | AI 难度（Untrained→Veteran）重平衡；PIP Scope Resolution Scale 默认 0.5（Settings › Video › Advanced › Textures）；阴影质量分档；体积雾关闭 |

## 每页源覆盖

| 页 | slug | 源 | 官方达标 |
|---|---|---|---|
| 1 | groundbranch-mods | S3（主力）+ S2 | ✅ |
| 2 | groundbranch-game-modes | S2 + S6 + S5 | ✅ |
| 3 | groundbranch-settings-controls | S7 + S8 + S10 + S2 | ✅ |
| 4 | groundbranch-multiplayer-coop | S1 + S2 + S5 | ✅ |
| 5 | groundbranch-weapons | S2 + S1 + S3 | ✅ |
| 6 | groundbranch-maps | S2 + S6 | ✅ |
| 7 | groundbranch-beginner-guide | S2 + S1 + S10 | ✅ |
| 8 | groundbranch-release-faq | S1 + S2 + S5 | ✅ |

## 写作红线（本作特有）

1. **不写数值**：官方不公布武器伤害 / 后坐力 / TTK / 护甲耐久具体数。只写机制与官方公告原文提到的量（如护甲板重量 2.85kg / 侧板 1kg、M67 5m 内致命 / 15m 最大有效半径、RPK 40 发 / RPK-74 45 发、MK3 10 发）。
2. **不编 mod 名**：第三方 mod 名字与作者一个都不写；只写官方改装站写明的流程与文件类型。
3. **主机版**：官方未公布主机版，答案只能是「官方未公布」。
4. **CIA 语义**：`cia ground branch ...`（CIA 准军事部门）不是游戏，不进正文。
5. **V1.1.0 状态**：Intel Report #034 说 2026-11-12 发布；写作日当天以「官方排期为 11 月 12 日」表述，MUST NOT 断言已上线，除非另有公告。
6. **键位**：只有官方公告明确写过的才写（Shift = 跑、K = Command Menu）；其余写「以 Settings › Controls 当机版本为准」。
