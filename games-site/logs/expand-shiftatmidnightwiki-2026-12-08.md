# Expansion — shiftatmidnightwiki (2026-12-08) — SKIP（无真缺口，0 篇）

- 站点：**Shift At Midnight Wiki** — `shiftatmidnightwiki/` — https://shiftatmidnightwiki.vercel.app
- 状态：`expansion-targets.mjs --verify shiftatmidnightwiki` = exit 0；PV30=1214，台账分级 `加码`；本轮名单内唯一 eligible 站。
- 结论：**SKIP — 未新建页、未改任何页面、未 build、未 deploy。** 依据 `宁缺毋滥`：站内已 75 篇攻略且饱和，诚实检索后未找到「高频 + 具体 + 未覆盖」的真实玩家问题。把一份「无码」「一次性 bug」页硬写上去只会稀释页型、和现有页抢同一意图。

## 为什么判「无真缺口」

### 1. 需求侧：GSC 缺口报告已判「该写 0 条」
`keyword-results/shiftatmidnight-gsc-gaps.md`（数据窗口 2026-11-08 → 2026-12-05，来自 GSC API 真实曝光，非估算）：
- 13 条候选里 **「该写」= 0**，全部是 `tv tropes` / `wikipedia` / `northernlion`（主播）/ `shift at midnight trainer`（修改器）/ 主播人名（misaki ono、imani green）/ 查名（gnome guy、net monk）/ `bubblzexe` 直播归属等 **观察/旁路词**，没有一条指向需要新页的搜索意图。
- 报告另列的「只缺小节」词（deer man、trey banks、frank park、richard mccree 等）都已由 `antler-men-forest-folk-guide` / `new-customers-guide` / `all-doppelgangers-list` 覆盖并在排名 —— 正确动作是补小节，而 12-07 轮已补过 Herbert 小节，本轮无新增高曝光落点。

### 2. 供给侧：Steam 讨论区高频题逐条对齐现有页（无遗漏）
抓取并扫描 Steam 社区（2026-12-08）：
- 总览 https://steamcommunity.com/app/3722330/discussions/0/ （General）
- **Bugs 子论坛 https://steamcommunity.com/app/3722330/discussions/1/ ——「Showing 1-15 of 296 active topics」，查了第 1–4 页（`?fp=2/3/4`）**
- Feedback 子论坛 https://steamcommunity.com/app/3722330/discussions/2/
- 新闻/补丁 https://steamcommunity.com/app/3722330/allnews/

高频 bug 标题 → 站内已覆盖的专页（逐条映射，全部命中，无真空）：

| Steam Bugs 高频标题（节选，原样） | 已覆盖页 |
|---|---|
| game crashes repeatedly / Dec 7 2026 Black Screen / Still crashing PC / Game crashing more after last update / Game shuts off my graphics card / Failed to load il2cpp | `pc-performance-guide` + `black-screen-stuck-kwalee-logo-guide` + `mid-game-crash-black-screen-guide` |
| CONNECTIVITY ISSUES / CRASH INTERNET HOSTING / We cant play together / Game Crashes in Multiplayer / SERVER ISSUES | `disconnected-from-host-guide` + `multiplayer-faq-guide` |
| Stuck Restocking Items / Stuck on restocking | `restocking-stuck-guide` |
| Bear Traps vanished | `traps-disappearing-guide` |
| Vanishing dropped items / Items vanish when picking them up / vanishing bug / Исчезают предметы | `coop-items-disappearing-guide` |
| Night 10 softlock / Can't go past night 10 | `night-10-bucket-stuck-guide` |
| Unable to finish day after killing entity | `night-wont-end-after-entity-guide` |
| Norbert Car Block | `norbert-car-blocking-door-guide` |
| Emotion scanner missing | `emotion-scanner-missing-guide` |
| Night 6 Forest limbs bug | `forest-limbs-stuck-guide` |
| computer/pause menu bug / Get stuck in the mene bug | `stuck-escape-menu-mouse-cursor-guide` |
| can't save | `save-system-and-cloud-guide` |
| endless mode not unlocked after beating story / unable to go past night 19 | `endless-mode-guide` + `after-night-13-guide` |
| 4:3 aspect ratio issues / Cannot rebind "T" key | `accessibility-options-guide`（正文含 4:3 与 T 键硬绑定小节） |

Feedback 子论坛高频主题也全部有页：Steam Deck / Unplayable on SteamDeck OLED → `controller-support-steam-deck-guide`；Where is the crossplay update → `multiplayer-faq-guide`；No Achievements? → `achievements-guide`；modding support → `mods-guide`；difficulty → `accessibility-options-guide`；story depth → `story-walkthrough`。

grep 佐证（站内已覆盖上述候选，非空想）：
- `grep -rliE "il2cpp|mono|failed to load"` → 命中 `mods-guide.md` / `character-customization-guide.md`
- `grep -rniE "aspect ratio|4:3|resolution|fullscreen"` → 命中 `accessibility-options-guide.md`（有「4:3 and CRT setups」专节 + FAQ「Does the game work at 4:3?」）
- `grep -rniE "rebind|keybind|Cannot rebind"` → 命中 `accessibility-options-guide.md`（有「Cannot rebind "T" key」来源 + 专节）

### 3. 剩余未覆盖项全是低频一次性个例，不适合成页
- `COW`（单串，牛无限刷）、`License plate bug`、`I am the wrong person`、`Infinity money`（刷钱漏洞）、`German Translations has issues`、`No exit button in the main menu` —— 均为 1 帖级、无搜索曝光、写页即 filler，且会和 crash/杂项页自相残杀。
- `keyword-results/shiftatmidnight.md` 的 **Codes（5）** 簇是 Google Suggest 噪声：`shift at midnight roblox code`（本作无 Roblox 版）/ `steam code` / `xbox code`；付费游戏无兑换码、GSC 无曝光 → 写「无码」页属明确 filler，跳过。

## 规格 / 验证
- 本轮 **无内容变更**，故无 title/description/word-count 可记；无 build、无 seo-check、无 ad-slots、无 deploy、无线上验证（均不适用）。
- 只写了两处记录：本文件 + `logs/expand-daily.json` 的 `skips` 数组追加一条 2026-12-08 记录（`sites` 数组未动，勿手改）。

## 改动文件
- `logs/expand-shiftatmidnightwiki-2026-12-08.md`（本文件，新增）
- `logs/expand-daily.json`（`skips[]` 追加 1 条；`sites[]` 未改）
- 未改任何 `shiftatmidnightwiki/` 下内容；未 git commit。

## 需人工决定
- 无阻断项。若后续官方上线 Q4 内容更新（当前 Steam News 最新 gameplay 更新仍是 2026-09-01「30 NEW CUSTOMERS + MORE」）或出现新的高曝光 GSC 缺口词，下一轮优先重评本站。
