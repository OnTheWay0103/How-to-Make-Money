# 旧站维护补页执行结果 2026-12-30

队列：`logs/maintenance/2026-12-30/queue.json`（261 条 / 12 站；PV(30d) > 100 且 状态 ∈ 加码/维持；GSC 窗口 2026-12-01 → 2026-12-28；generatedAt 2026-12-29T17:12:34.526Z）

**本轮结论：改 2 个页面的 title/description（rewrite-title），0 个补节、0 个新页。** 261 条全部有判定：2 处理 + 259 跳过（213 沿用前轮 + 46 本轮首次评估）。

> 说明：本批 12 站含 9 站 12-28 批次（sephiria / queensdomain / monomoon / tearsofmetal / restory / laceysflashgames / bigwalk / stagetour / neonabyss2）。GSC 窗口 12-01→12-28 没滚动，weak-page 段又把这批页带出来了。其中 18 页 12-28 已改过 title（commit `571f3dd0` / `e7481c98`，`updated: 2026-12-28`），本轮**不重复改**（同一窗口内重改没有新信息）；只有 3 页 12-28 没动过，本轮处理其中 2 页，1 页缺节跳过。

## 已处理（2，均为 weak-page / rewrite-title）

| # | 站点 | GSC query | 曝光 | 排名 | 目标页 | 新 title（字符） | 线上 URL |
|---:|---|---:|---:|---:|---|---|---|
| 1 | stagetourwiki | stage tour max players | 286 | 9.65 | `multiplayer-crossplay` | STAGE TOUR Max Players: How Many Can Play? (Up to 4) (52) | https://stagetourwiki.vercel.app/guides/multiplayer-crossplay |
| 2 | neonabyss2wiki | neon abyss 2 update | 269 | 9.46 | `neon-abyss-2-1-0-update` | Neon Abyss 2 Update: 1.0 Launch Notes & October Hotfixes (56) | https://neonabyss2wiki.vercel.app/guides/neon-abyss-2-1-0-update |

- **STAGE TOUR max players** → 原标题「STAGE TOUR Multiplayer and Crossplay Explained」不含 max players；新 title 直接命中 query 主词，description 147 字符。正文已有 H2「Mode-by-Mode Player Support」（各模式玩家数表：Quickplay 1–4 / Karaoke 1–4 / Tour 1）+ H2「Quick Multiplayer FAQ」的「How many players can play STAGE TOUR locally?」。正文未改。
- **neon abyss 2 update** → 原标题「Neon Abyss 2 1.0 Update: Everything Added on October 8」含 “1.0 Update” 但 query 原词「neon abyss 2 update」不连续；新 title 以 query 原词开头，描述补 「October hotfixes」。正文整页即 1.0 launch + October hotfixes 内容。正文未改。
- 两页均 **rewrite-title 不要求非文字元素**（按 `docs/维护补页-Prompt.md` 4b / `docs/维护任务说明.md`；12-28、12-29 同口径）——页面已有数据表，未新增。
- `updated` 全部 2026-12-30；title ≤60、description 140–160；无站内 title 重复（已比对两站全部 guide 标题）。

## QA / 部署 / 线上验证

- `node scripts/lint-guides.mjs <site>`：2 站 **0 ERROR**（stagetour 1 WARN 字数超 1600、neonabyss2 11 WARN 无 markdown H1，均为改前既有）。
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：2 站 **ERROR 0**（stagetour WARN 11 / neonabyss2 WARN 11，均为改前既有口径项，与本次无关）。
- `node scripts/check-ad-slots.mjs <site> --live`：2 站通过（1/1）。
- `pnpm install && pnpm build`：2 站 exit 0；`.next/server/app/guides/<slug>.html` 的 `<title>` 已是新标题（2/2 核对）。
- 部署：`NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh ./deploy-wiki-site.sh <site>`，2 站 ok（deploy-log.jsonl 01:2x）。`vercel inspect` 取不到别名（已知），故用 dig@1.1.1.1 + `curl --resolve` 线上复验。
- 线上验证：2 个 URL 全部 HTTP 200、H1=1、`<title>` 与新值一致、sitemap.xml 含该 slug（2/2 全验）。

## 跳过（259 条）

写入 `logs/maintenance/2026-12-30/skips.json`（逐条 reason 有证据）。要点：

- **18 个 weak-page 已在 12-28 改过 → 不重改**（`updated: 2026-12-28`，commit `571f3dd0` / `e7481c98`）：queensdomain endings / bigwalk 2 players（e7481c98）+ monomoon faq、laceys faq、bigwalk beginner、queensdomain castle、restory cleaning、queensdomain shop key、sephiria artifacts、monomoon golden feathers、bigwalk how-long-to-beat、tearsofmetal boss、sephiria coop、tearsofmetal beginner、sephiria full-release、sephiria game-length、restory save-file、restory faq-content（571f3dd0）。GSC 窗口 12-01→12-28 未滚动，CTR 仍低是同一窗口的旧数据，重改无新信息。
- **1 个 weak-page 缺节 → 跳过**：`sephiria true damage`（sephiriawiki / patch-1-0-31-build-changes-guide）。队列 target 是 patch 页，但该页正文只有 1 行提到 True Damage（Midday Whetstone 的 stat 行「True Damage +1/1/2/2/2」），没有对应 H2/段落。真正讲 True Damage 的是 `stats-explained-guide`（H2「True Damage — flat damage that skips the armor check」），GSC 中该 query 的实际落地页也是 patch 页（24 曝光）。按 4b 不改 title；如要改应改 stats 页的 title 或另派任务。
- **1 个 weak-page 词序变体已覆盖**：`big walk how to play` → bigwalk beginner-guide title 已是「How to Play Big Walk: Beginner Guide & First Walk」（12-28 已改），不重改。
- **本轮首次评估的 add-section/new-page（27 条）**：
  - 已覆盖（19 条）：stagetour turn on/off guitar（controllers-compatibility H2「How to Turn a Guitar Controller On and Off in STAGE TOUR」×3 下拉）、neonabyss2 wonder room（wonder-room 页）、queensdomain silver skulls tracker / last skull / skull door / silver skull rewards / farm money、laceys magic potions ×2（all-minigames-list H3「11. Maisie's Magic Potions」）、tearsofmetal arena（healing-guide H2「Boss Arenas Have No Healing」）、monomoon 24 13 / 14 18（map-coordinates-guide / runes-translation-guide / golden-feathers-locations）、hopo notes（controllers-compatibility H3「HOPO notes and the strumming bug」）、wonder room cat（wonder-room H2「5. Tino…」）、restory after midnight（cleaning-guide H2「Night Grinding」）、join big walk mid game（join-code-guide）、big walk holster（inventory-carrying-guide）、big walk how to play（词序变体）。
  - 撞名噪声 / 无来源（8 条）：stagetour fortnite concerts ×2 / hamilton stage show / lefty ×3、restory restore your island（另一款游戏）、big walk friend pass（站内无来源，join-code-guide 讲的是 join code/session password 不是 friend pass）。
- **沿用前轮判定 213 条**：12-28 / 12-29 skips 已有判定的（GSC 窗口滚动重复出现）。

## 剩余队列

261 条：2 处理（rewrite-title）+ 259 跳过（213 沿用前轮 + 46 本轮首次评估）；**0 条未判定**。

下轮优先：weak-page 段 18 个 12-28 已改页——等 GSC 窗口滚动（12-29 之后的数据）后若仍判弱页再改；`sephiria true damage` 若要跟踪应改 stats-explained-guide 的 title（该页当前不在队列，建议下轮 queue 让 gsc-weak-pages 的 query→页映射能指向 stats 页）。
