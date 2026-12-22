# 旧站维护补页执行结果 2026-12-23（01:12 队列）

队列：`logs/maintenance/2026-12-23/queue.json`（102 条，12 站，PV(30d)>100 且 状态=加码/维持；GSC 窗口 2026-11-24 → 2026-12-21）

说明：102 行里大部分与前轮逐页复核结论一致（GSC 窗口滚动重复出现，已有专门小节/独立页），沿用前轮判定。首次复核中 4 行落成 **3 个页面级 add-section**（3 站）；其余 98 行写进 `logs/maintenance/2026-12-23/skips.json`。

## 已处理（3 个页面级事项，覆盖 4 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| voidbreakerwiki | void breaker corrupted mods（GSC 22 曝光，pos 4.05，score 29）/ void/breaker corrupted mods（GSC 17 曝光，pos 4.24，score 22） | add-section | `/guides/beginner-guide` | 新增 H2「VOID/BREAKER Corrupted Mods: The Risk-Reward Module Tier」：明确 corrupted 是游戏内 module 的 risk-reward 层（非社区 mod）；官方成就文本确认 GAME/BREAKER（Equip a corrupted module）与 [ACHIEVEMENT[]CORRUPT]（Have at least 3 corrupted modules equipped at once，Steam 全球解锁 5.1%）；官方命名 corrupted 模块只有 TheFloorIsLava（HARD RESET，2026-02-17：踩地受伤但提高整体武器伤害）、Invoker Nuke、360 No Scope（Chaos Terminal，2025-11-06 列表标注 Corrupted，效果官方不公开）；Dark Influence「Use 50 corruptors」确认 corruptor 系统；来源与掉率无官方文档 → [Unconfirmed]；FAQ 补一条；keywords 补 4 个，updated 2026-12-23；sources 补 5 条（Steam 成就列表官方、HARD RESET 公告、Chaos Terminal 更新、voidbreakerguide.wiki、cheatbook） | 7 行「Entry / What it is / Official text or community reports say / Source」表 |
| waterparksimulatorwiki | how long is a day in waterpark simulator（GSC 15 曝光，pos 7.73，score 18） | add-section | `/guides/faq` | Gameplay 节新增「How long is a day in Waterpark Simulator?」：官方未公布 real-time day length（不编数字）；写明 day 结构（Pre-Opening → Open Hours → ~6 PM 经典关门；1.0 night mode 可延后开放但员工工资更高）；官方 patch notes 以 game hours 计：1.0.43 起关闭前 30 分钟不再溺水、2026-08-13 起关闭前 1 小时不再生成新游客；keywords 补 2 个，updated 2026-12-23；sources 补 1.0.43 与 2026-08-13 官方 patch notes | 6 行「Day phase / When / What it means for you / Source」表 |
| dirttownwiki | dirt town more than 4 players（GSC 18 曝光，pos 6.50，score 22） | add-section | `/guides/multiplayer-guide`（+ faq 一句） | multiplayer-guide 新增 H3「Can More Than Four Players Join?」：明确答 online cap = 4，无更大 lobby / dedicated server / 模组记录，>4 组只能轮换；既有「The Crew Pay Multiplier」表补 1 行扩到 5 行；faq「How Many Players Can Play Co-op?」补一句；keywords 补 2 个，updated 2026-12-23 | 5 行「Players / Multiplier / Effective pay」（新增 5+ = Not documented 行）+ 新 H3 问答 |

## 跳过（其余 98 行已写进 `logs/maintenance/2026-12-23/skips.json`：已覆盖约 78 / 错配约 15 / 无可靠来源或指向不明 5）

- **voidbreakerwiki 19 行已跳过**：`void breaker greed test` 5 变体（39+16+16+15+12 曝光）为 **错配** — "Greed Test" 属于 Gamble With Your Friends 的 Floor 2 Crash challenge，VOID/BREAKER 官方商店描述、Steam 新闻、成就列表均无此词；mods / multiplayer / scream trigger 3 变体 / chaos fragments 2 变体 / trophy guide / tips 2 变体 / entity rifle / additional execution 均由既有专节覆盖；`how many rooms can be on one breaker` 无任何可靠来源给数量（不编）。
- **aincradwiki 13 行全部已覆盖**：max level（127 曝光）与 level cap → beginner-guide Max Level 节 + progression-guide Level Cap 节；mods（38 曝光）→ pc-mods-guide 独立页；3 条 multiplayer 变体 → multiplayer-coop-guide 专页；dual wield 2 变体 → builds-guide 节 + dual-wield-build；fastest way to level up → leveling-guide 节；dagger build → beginner-guide 节；multijoueur 为法语代词；`how many blood echoes to max level` 为 Bloodborne 错配。
- **sephiriawiki 16 行全部已覆盖**：planet build 家族（69 曝光 + autocomplete 变体）→ combo-system-guide「Planet builds」节；builds tier list / build preset / build code → builds-guide + inventory-side-bag-guide；best companion build → combo-system-guide Companion Combo + costume 页；hard mode rewards → 专节；guardian build → chapter-guide 节；highest dps → crossbow-build-guide；`sephiria builds korean` 指向不明。
- **dirttownwiki 8 行已覆盖**：dedicated server（105 曝光）→ faq 专节；max players（45 曝光）→ multiplayer-guide + faq；play with friends / valley map / sand beach / who made / first mission / ironstone / azurite 均有专节；`how to play dirty town in mobile` faq 已答无 mobile。
- **nivalisnightswiki 9 行已覆盖**：photo 3 变体 → photo-mode-snapshot-quest-guide 独立页（queue 目标页错误）；honeycomb → no-customers-venue-empty-guide Honeycomb 节；best second business → best-business-guide Expansion Paths；stealing → security-level-guide；buffet → Kitchen Buffet 存储表；retirement party → quest-marker 页专节；cyberpunk noodle shop → 对比专页。
- **sovereigntowerwiki 7 行**：characters tier list / knights ranked → tier-list 专页；其余 5 条为 Seven Knights / Tower Heroes / Ultimate Tower Defense / Soul Knight / 通用 tower defense 错配。
- **witchspirewiki 6 行**：elements 2 变体 → elements-mechanics-guide；base locations → hearth-upgrade-guide；character creation → 独立页；`build base near me` 噪音；`malphon best build` 为 Hades 错配。
- **spiritvalewiki 5 行**：scout 2 变体 + acolyte → class-leveling-guide 分节；fps boost → connection-server-guide 专节；`how to reset stats in skyrim` 为 Skyrim 错配。
- **waterparksimulatorwiki 3 行**：coop → co-op-multiplayer-guide 独立页；research points farm → research-tree-guide 专节；`chaos water park coupon code` 错配。
- **blinddescentwiki 5 行**：infection fungi location 无来源（hazards 页已有 infection clusters 节，无坐标/位置来源）；其余 4 条为现实/Descenders 错配。
- **neonabyss2wiki 4 行**：wonder room walkthrough → wonder-room 独立页；teddy bear room 2 行无可靠来源（仅单条 OPPO 论坛口述）；wonder room cat 指向不明。
- **grainrotwiki 1 行**：`how to fix wood that is rotting` 为现实木材腐烂错配。

## 验证证据

- `node scripts/lint-guides.mjs <site>`：3 站 0 ERROR（voidbreakerwiki 1 WARN：beginner-guide 3311 字超 1600 提示；waterparksimulatorwiki / dirttownwiki 全通过）
- `node scripts/check-site-residue.mjs <site>`：3 站无模板残留
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：3 站 exit 0、ERROR 0（voidbreaker 11 WARN / waterpark 52 WARN / dirttown 14 WARN，均为既有 canonical、词数、首段、内链等）
- `node scripts/check-ad-slots.mjs <site> --live`：3 站 exit 0（1/1 通过）
- `pnpm install && pnpm build`：3 站 build exit 0；构建产物 `beginner-guide.html` H1=1、含「VOID/BREAKER Corrupted Mods」×4 + TheFloorIsLava ×12；`faq.html` H1=1、含「How long is a day in Waterpark Simulator」×2 +「Visitors cannot drown」×2；`multiplayer-guide.html` H1=1、含「Can More Than Four Players Join」×4 +「Not documented — cap is four」×2
- 部署：3 站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh <site>` exit 0，写入 `logs/deploy-log.jsonl`（voidbreakerwiki 01:21:29 / waterparksimulatorwiki 01:22:22 / dirttownwiki 01:23:17）；脚本报 alias → 未知，下方线上复验确认
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - `https://voidbreakerwiki.vercel.app/guides/beginner-guide` HTTP 200、H1=1、命中「VOID/BREAKER Corrupted Mods」×4、「Have at least 3 corrupted modules equipped at once」×6；sitemap 含 beginner-guide
  - `https://waterparksimulatorwiki.vercel.app/guides/faq` HTTP 200、H1=1、命中「How long is a day in Waterpark Simulator」×2、「No new visitors spawn」×2；sitemap 含 /guides/faq
  - `https://dirttownwiki.vercel.app/guides/multiplayer-guide` HTTP 200、H1=1、命中「Can More Than Four Players Join」×4、「Not documented — cap is four」×2；sitemap 含 multiplayer-guide
- 本轮 3 处均为原页 add-section（无新增/删除 URL，无 301 需求）；非文字元素均为新的 ≥5 行结构化数据表（7 行 / 6 行 / 5 行），未新增图片文件。未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

102 条队列中 4 条由本次 3 个页面级事项覆盖；其余 98 条在 `logs/maintenance/2026-12-23/skips.json` 按行记录跳过理由（已覆盖 / 错配 / 无可靠来源或指向不明）。无因「素材不足」留待明天处理的条目——首次评估项均已给出判定。
