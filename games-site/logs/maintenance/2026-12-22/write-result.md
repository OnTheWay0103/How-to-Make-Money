# 旧站维护补页执行结果 2026-12-22（01:12 队列）

队列：`logs/maintenance/2026-12-22/queue.json`（62 条，12 站，PV(30d)>100 且 状态=加码/维持；GSC 窗口 2026-11-23 → 2026-12-20）

说明：62 行中 37 行与 2026-12-15～12-20 各轮逐页复核/执行结论一致（已覆盖 / 错配 / 12-20 已处理，GSC 窗口滚动重复出现），沿用前轮判定；25 行为首次评估的站点或新词。首次评估里 3 个新进队列站点（carnivalhuntwiki / boosterpackheroeswiki / skillsandraidswiki）多为下拉词，其中 carnivalhuntwiki 的 3 条 killer 查询（含 GSC 缺口 `carnival hunt all killers`，31 曝光 / pos 4）有真实缺口；fallentearwiki 的 Purist Isle / Golem Ruins walkthrough 拿到 Steam 讨论帖来源；psychosleuthwiki `how many endings` 的标题在页但正文缺结局计数。三处落为 **3 个页面级事项（3 个 add-section，覆盖 7 条队列行）**；其余 55 行写进 `logs/maintenance/2026-12-22/skips.json`。

## 已处理（3 个页面级事项，覆盖 7 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| carnivalhuntwiki | carnival hunt all killers（GSC 31 曝光，pos 4，score 41）/ carnival hunt how many killers / carnival hunt killer guide（autocomplete，score 45） | add-section | `/guides/hunters-guide` | 新增 H2「How Many Killers Are There in Carnival Hunt? (All Killers)」：直接回答三个 confirmed playable hunters（Magician、Sisters、Contortionist），每场 5v1 一名 Carnival Monster；Magician/Sisters 随 EA 上线、Contortionist 2026-10-26 更新加入；Ticketman 为地图遭遇非可玩 hunter；官方未公布 roster 上限 / 无 roadmap / 无 1.0 日期；keywords 补 2 个（carnival hunt how many killers / carnival hunt all killers）；沿用现有官方 Steam 公告 + 社区 Steam 讨论 sources | 5 行问答表（Question / Short answer / Basis） |
| fallentearwiki | fallen tear the ascension purist isle walkthrough / fallen tear purist isle walkthrough / fallen tear golem ruins walkthrough（autocomplete，score 40） | add-section | `/guides/map-regions-guide` | 新增 H2「Purist Isle Walkthrough: How to Reach the Lower Isle and Solve the Riddle」：石桥无法从上方 Meteor Stomp，需 Idris guest bond（提示「loads of hands up on the wall」），Pwyll the scholar 带去 meditating monk 开启 Garden of Shadows（线索：tram station 的 Purist）；lower isle 水晶房需 Golden Scarab boss room（wheel room 右侧）的 light statue piece + 队伍带 lamp lighter 点灯开门；teleporter javelin 绕过法标明是玩家偶发非预期路线。新增 H2「Golem Ruins / Godspire Ruins Walkthrough: Statue Puzzle and Murkmaul Barrier」：门即谜题、三尊 push/pull 石像（参考 Golgard boss room 右侧相邻房间的中间雕像或排列）、大黄藤房间打角落树枝破黄屏障；未确认的完整路线写明不给。sources 补 5 条 Steam 讨论帖（2026-09-28～10-13 发帖，2026-12-22 抓取），keywords 补 3 个，Verification 更新到 2026-12-22 | 6 行「Blockers and Solutions」表（Location / What blocks you / Solution / Requirement / Source） |
| psychosleuthwiki | psycho sleuth how many endings（autocomplete，score 40） | add-section | `/guides/endings-and-deaths` | 将「How Many Achievements and Endings Are There?」改写为 H2「How Many Endings Does Psycho-Sleuth Have?」：社区记录 10 个 story game-over 分支（4 个成就坏结局 + 6 个普通 game over），HP 归零属机械失败不计，Steam 页只标 Multiple Endings 未给官方数字；保留 12 成就社区计数段；keywords 补 2 个（psycho sleuth how many endings / how many endings in psycho sleuth） | 5 行结局计数表（Ending or fail type / Count / Achievement? / Where it happens / Examples） |

## 跳过（其余 55 行已写进 `logs/maintenance/2026-12-22/skips.json`：已覆盖 40 / 错配 15）

- **tapetotapewiki 18 行**：已覆盖 12 行（tips and tricks、squad tier list → squads-guide 全 19 squads 选择指南、how to score / best way to score → beginner-guide、tape transfer → Power Transfer、benchwarmers / benchwarmer boost ×2 → squads-guide、controls、crit chance、what does size do、difficulty 均已有专节）；错配 6 行（make tape without tape / tape binding / kinesiology tape / tape in extensions / tape cutter 为现实胶带问题；cassette tape tier list 为实体磁带）。
- **boosterpackheroeswiki 6 行**：已覆盖 3 行（`how to get the last relic` / `how to get more relics` → how-to-get-all-relics 的四来源 + jackpot 循环 + 1.0.30D/1.0.44 最终遗物修复；`best relic setup` → best-relic-builds 的 builds at a glance）；错配 3 行（pokemon booster packs / pokemon tier list ×2 为 Pokémon TCG 实体卡）。
- **ironnestwiki 9 行**：全部已覆盖（scout plane vs star shell → reconnaissance-guide；early / playtest → beginner-guide；triangulate → requisition-upgrade-guide；medals → achievements-medals-guide + glossary-guide；pet cat → cat-companion-guide；tutorial / second mission / liberation gold medals → beginner-guide / story-walkthrough-guide），沿用 12-20 判定。
- **zombieassaultresurgencewiki 8 行**：全部已覆盖（heavy-class-guide「A tank-first build order」/「Which weapons fit a Heavy」与 assault-class-guide build 顺序；SAS 4 为系列简称），沿用 12-19 判定。
- **fallentearwiki 6 行**：全部已覆盖（full map / lilac mire / golem ruins map → map-regions-guide 已有区域表与 Lilac Mire 小节；trophy guide → 12-20 已补 faq-content 的 Achievements & Trophies；ending explained / fallen explained → endings-guide 专页）。
- **carnivalhuntwiki 2 行**：错配（`how many hunt a killer games are there` / `can you play hunt a killer more than once` — Hunt A Killer 是现实桌游品牌，与 Carnival Hunt 无关）。
- **skillsandraidswiki 2 行**：错配（`raid rush skills list` — Raid Rush 是另一款塔防手游 Raid Rush: Tower Defense TD；`best raid skills palworld` — Palworld）。
- **relicfirstguardianwiki 2 行**：错配 `how to start relic guardian wow forever`（World of Warcraft）；已覆盖 `full walkthrough`（walkthrough 专页）。
- **dragonswordwiki 1 行**：已覆盖（endgame-guide + hero-builds-guide 已覆盖 endgame build）。
- **psychosleuthwiki 1 行**：错配（`list of all known mental disorders` 为现实精神障碍清单）。
- **expeditionssamuraiwiki / vahrinscallwiki**：0 条任务。

## 验证证据

- `node scripts/lint-guides.mjs <site> --changed`：3 站 0 ERROR（carnivalhuntwiki 1 WARN：hunters-guide 1629 字；psychosleuthwiki 1 WARN：endings-and-deaths 1909 字；fallentearwiki 1 WARN：map-regions-guide 2054 字，均为加入新节后的既有长文超 1600 提示）
- `node scripts/check-site-residue.mjs <site>`：3 站无模板残留（exit 0）
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：3 站 exit 0，ERROR 0（carnivalhunt 9 WARN / psychosleuth 13 WARN / fallentear 78 WARN，均为既有 canonical、title/description 长度、词数等）
- `node scripts/check-ad-slots.mjs <site> --live`：3 站 exit 0（1/1 通过）
- `pnpm install && pnpm build`：3 站 build exit 0（fallentearwiki `pnpm install` exit 1 为 pnpm ignored-builds 告警，build 仍成功）；构建 HTML `hunters-guide.html` H1=1、含「How Many Killers Are There in Carnival Hunt」×4 +「Who are all the killers」×2；`endings-and-deaths.html` H1=1、含「How Many Endings Does Psycho-Sleuth Have」×4 +「Total documented story branches」×2；`map-regions-guide.html` H1=1、含「Purist Isle Walkthrough」×4 +「Golem Ruins / Godspire Ruins Walkthrough」×4
- 部署：3 站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh <site>` exit 0，写入 `logs/deploy-log.jsonl`（carnivalhunt 2026-12-22T01:16:22+0800 / psychosleuth 01:17:18 / fallentear 01:18:11）；脚本报 alias → 未知，下方线上复验确认
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - `https://carnivalhuntwiki.vercel.app/guides/hunters-guide` HTTP 200、H1=1、命中 "How Many Killers Are There in Carnival Hunt" ×4、"Who are all the killers" ×2；sitemap 含 hunters-guide
  - `https://psychosleuthwiki.vercel.app/guides/endings-and-deaths` HTTP 200、H1=1、命中 "How Many Endings Does Psycho-Sleuth Have" ×4、"Total documented story branches" ×2；sitemap 含 endings-and-deaths
  - `https://fallentearwiki.vercel.app/guides/map-regions-guide` HTTP 200、H1=1、命中 "Purist Isle Walkthrough" ×4、"Golem Ruins / Godspire Ruins Walkthrough" ×4；sitemap 含 map-regions-guide
- 本轮 3 处均为原页 add-section（无新增/删除 URL，无 301 需求）；非文字元素均为新的 ≥5 行结构化数据表（5 行 / 6 行 / 5 行），未新增图片文件。未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

62 条队列中 7 条由本次 3 个页面级事项覆盖；其余 55 条在 `logs/maintenance/2026-12-22/skips.json` 按行记录跳过理由（已覆盖 40 / 错配 15）。无因「无可靠来源」留队列的条目——首次评估项全部有了判定。
