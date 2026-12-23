# 旧站维护补页执行结果 2026-12-24（01:12 队列）

队列：`logs/maintenance/2026-12-24/queue.json`（114 条，12 站，PV(30d)>100 且 状态=加码/维持；GSC 窗口 2026-11-25 → 2026-12-22）

说明：114 条里 99 条与 12-22 / 12-23 各轮逐页复核结论一致（GSC 窗口滚动重复出现，已有专门小节/独立页/前轮已判错配），沿用前轮判定；15 条为首次评估，落成 **4 个页面级 add-section**（4 站、5 个页面），其余全部写入 `logs/maintenance/2026-12-24/skips.json`。

## 已处理（4 个页面级事项，覆盖 8 条首次评估队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| warhammersurvivorswiki | warhammer survivors 40k character tier list（score 45）/ warhammer survivors age of sigmar character tier list（score 45） | add-section | `/guides/warhammer-survivors-characters` | 新增两个按宇宙拆分的角色 tier 表（11 Dec 2026 快照，Hotfix v2.1.9 + Free Update 1）：40K 表 18 行（S 6 / A 9 / B 3 / C 1，含起始武器与排名理由）、AoS 表 19 行（S 2 / A 9 / B 4 / C 2 / New 2）；写明「champions can't cross between the two universes」、两个榜在 Malum Caedo 等边角处分歧、Max Mahon 因 bug 被降到 B（12-15 hotfix 已修，预计回 A）、8 个 S 名单与两榜一致 | 两张结构化数据表（各含 Tier / Champion / Starting weapon / Why 列） |
| stagetourwiki | how to turn on stage tour guitar / how do i turn off stage tour guitar / how to turn off kramer guitar stage tour（score 50 ×3）+ hopo notes stage tour（GSC 19 曝光，pos 7.26，score 23） | add-section | `/guides/controllers-compatibility` | 新增「How to Turn a Guitar Controller On and Off」：明确游戏内没有吉他控制器开关（按键加入 + 选乐器类型即匹配）；关掉吉他=控制器自身断电；无游戏内断开按钮；想用键鼠玩→Arcade 4-Lane/5-Lane；Kramer 的 tilt 触发 Stage Power 要在 companion app（Gear）里调，官方无「turn off Kramer guitar」按钮；Lefty Flip 在 player panel，附社区报告的 Pro Cymbals lane 错位 bug；HOPO/Tap 被 strum 过严是官方已知 issue | 4 行「What you want / Chart / Input / Where it is set」表 + 5 行「How to turn on/off」结论 |
| cpm2wiki | cpm 2 gold coins（GSC 15 曝光，pos 7.8，score 18） | add-section | `/guides/cpm2-coins-money-guide` | 新增 H3「What the daily tasks and login rewards are worth (gold coins)」：日任务每天 300 金币、完成系列另给 100,000 现金；登录奖励第 8–13 天 5/10/15/20/25/30 共 105、14 天一循环、漏一天重置；daily 表补 series 现金一列 | 4 行「Daily activity / Gold coins / Resets / Notes」表 |
| moonlightpeakswiki | can you date more than one person in moonlight peaks（GSC 17 曝光，pos 7.82，score 21） | add-section | `/guides/advanced-guide` | 新增 H3「Can You Date More Than One Person? (The Short Answer)」：直接答 Yes，同时多约会不罚、第二晚约会不触发嫉妒、只有 proposal 才让其他 Dating 对象变 Hurt 掉到 4 心且拒收礼物；离婚不撤销 Hurt；一晚只接一个人（最近邀请者优先） | 5 行「Stage / What happens / Effect on other partners / Source」表 |
| moonlightpeakswiki | orbis moonlight peaks（GSC 15 曝光，pos 9.8，score 18） | add-section | `/guides/cooking-recipes-guide` | 新增 H2「Orbis: What This Fish Is Used For」：Orbis 是 Silverveil Lake 鱼（75 金币）、Fishy Soup（Glibby + Orbis）、Orbis Nigiri（Mastersoup 主菜）、Noel 的 job board 1x Orbis = 750 金币、Museum 水族馆各捐一条再卖 | 5 行「Use / Detail / Where it comes from / Source」表 |

## 跳过（114 条中 105 条写进 `logs/maintenance/2026-12-24/skips.json`）

- **沿用前轮判定 99 条**（12-22 / 12-23 已逐页复核/执行，GSC 窗口滚动重复）：cpm2 16 条（coins 家族已覆盖 coins guide，coin injection 为作弊词判死，size/coin car list 无可靠来源）、moonlightpeaks 17 条（glückspulver/glücksstaub=Lucky Dust、samael gifts、alter ego elixir、sunscreen、heart events、diamond、leftsee、orlock、date multiple ×3 已在 romance/advanced；dracula crest 无来源）、warhammersurvivors 23 条（tier list/character tier list/walkthrough/hero tier list 等由 weapon-evolutions / characters / stages / unlock / followers / beginner 页既有专节覆盖；can you play warhammer solo 已有 FAQ）、zedzone 12 条、stagetour 0 条此前无、themound 5 条（Minecraft / 棒球投手丘 / Mount & Blade 错配）、groundbranch 5 条（map size 无来源，其余已覆盖）、gonefishing 4 条（现实导钓服务错配 ×3，best starting perks 已有专页）、spiritvale 5 条（skyrim 错配 + class-leveling 已覆盖）、gotown 6 条（品牌词 + layout 已覆盖 + map size 无来源）、mycopunk 4 条（sector id token 无来源，其余已覆盖）、lunarium 2 条（12-19 已加 interactive map 节）。
- **本轮首次评估跳过 6 条**：stagetourwiki `how long do fortnite concerts last` / `how long is a fortnite concert` / `how long is the hamilton stage show`（与 STAGE TOUR 无关的现实/其他游戏错配）、`why do lefty swings look better` / `how to survive lefty` / `how to write lefty`（"lefty" 为棒球/写作/生存类通用词，非节奏游戏 Lefty Flip）、gotownwiki `gogo town map size`（官方未公布地图尺寸，无可靠来源）。

## 验证证据

- `node scripts/lint-guides.mjs <site>`：4 站 0 ERROR（warhammersurvivorswiki 1 WARN characters 2786 字 / stagetourwiki 1 WARN controllers 2273 字 / cpm2wiki 1 WARN coins 1727 字 / moonlightpeakswiki 2 WARN advanced 2851 字 + cooking 1724 字，均为长度提示）
- `node scripts/check-site-residue.mjs <site>`：4 站无模板残留
- `node scripts/check-ad-slots.mjs <site> --live`：4 站 exit 0（1/1 通过）
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：4 站 exit 0、ERROR 0（warhammer 11 WARN / stagetour 11 WARN / cpm2 9 WARN / moonlightpeaks 55 WARN，均为既有 canonical、长度类告警）
- `pnpm install && pnpm build`：4 站 build exit 0；构建产物核对：characters.html H1=1、7 tables、含「40K Character Tier List」×4 /「Age of Sigmar Character Tier List」×4；controllers-compatibility.html H1=1、含「How to Turn a Guitar Controller On and Off」×6；cpm2 coins.html H1=1、含「daily tasks and login rewards」×4；advanced-guide.html H1=1、含「Can You Date More Than One Person」×4；cooking-recipes-guide.html H1=1、含 Orbis ×20
- 部署：4 站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh <site>` exit 0，写入 `logs/deploy-log.jsonl`（warhammersurvivorswiki / stagetourwiki / cpm2wiki / moonlightpeakswiki 均 ok）；脚本报 alias → 未知，下方线上复验确认
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - `https://warhammersurvivorswiki.vercel.app/guides/warhammer-survivors-characters` HTTP 200、H1=1、命中「40K Character Tier List」×4；sitemap 含 slug
  - `https://stagetourwiki.vercel.app/guides/controllers-compatibility` HTTP 200、H1=1、命中「How to Turn a Guitar Controller」×6；sitemap 含 slug
  - `https://cpm2wiki.vercel.app/guides/cpm2-coins-money-guide` HTTP 200、H1=1、命中「daily tasks and login rewards」×4；sitemap 含 slug
  - `https://moonlightpeakswiki.vercel.app/guides/advanced-guide` HTTP 200、H1=1、命中「Can You Date More Than One Person」×4；sitemap 含 slug
  - `https://moonlightpeakswiki.vercel.app/guides/cooking-recipes-guide` HTTP 200、H1=1、命中「Orbis」×20；sitemap 含 slug
- 本轮 5 个页面均为原页 add-section（无新增/删除 URL，无 301 需求）；非文字元素均为新的 ≥4 行结构化数据表，未新增图片文件。未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

114 条队列中 9 条由本次 5 个页面级事项覆盖（4 个站、5 个 add-section 页：warhammersurvivors 2 条、stagetour 4 条、cpm2 1 条、moonlightpeaks 2 条）；其余 105 条在 `logs/maintenance/2026-12-24/skips.json` 按行记录跳过理由（沿用前轮判定 99 条 / 本轮首次评估错配或无可靠来源 6 条）。无「素材不足留待明天」的首次评估项——首次评估的 15 条中 9 条已处理、6 条已判定。
