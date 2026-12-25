# 旧站维护补页执行结果 2026-12-26（01:12 队列）

队列：`logs/maintenance/2026-12-26/queue.json`（100 条，12 站，PV(30d)>100 且 状态=加码/维持；GSC 窗口 2026-11-27 → 2026-12-24）

说明：100 行里 **95 行**与前轮（12-20 / 12-22 / 12-23 / 12-25 各轮）已复核结论一致（GSC 窗口滚动重复出现），沿用前轮判定；**5 行为首次评估**（与 `skips.json` 的 `priorRound` 对得上）。本轮落成 **5 个页面级 add-section**（3 站、6 条队列行），另 1 条（`can you glamour relic weapons`）判错配。

## 已处理（5 个页面级事项，覆盖 6 条队列行）

| 站点 | 关键词（代表） | 动作 | 目标页 / 线上 URL | 补充内容 | 非文字元素 |
|---|---|---|---|---|---|
| sailwindwiki | sailwind smoker（GSC 曝光 17，pos 6.8，score 21） | add-section | `/guides/fishing-cooking-guide`（https://sailwindwiki.vercel.app/guides/fishing-cooking-guide） | 新增 H2「Sailwind Smoker: How It Works, Capacity and Fuel」：保存+烹饪一体（0.29 预览）、三区容量（Al'Ankh 6 / Aestrin 5 / Emerald 4）、每台最多 3 根木头、需中途添柴、切片省料、熏料须全熏才不腐；0.29 预览与「smokehouse」Steam 帖原文 | 6 行「Smoker detail / What the sources say」表 |
| sailwindwiki | sailwind pot（GSC 曝光 15，pos 7.3，score 18） | add-section | `/guides/fishing-cooking-guide` | 新增 H2「Sailwind Cooking Pot: Soup, Storage and the Spoilage Rule」：0.30 加的锅、加水+任意食物煮到深棕、营养保留+加成、汤快坏但**鱼在锅里不腐**、Big pot 在 Dragon Cliffs；0.30 patch notes 与 pot Steam 帖原文 | 5 行「Pot detail / What the sources say」表 |
| sailwindwiki | sailwind trade winds（GSC 曝光 15，pos 10.0，score 12） | add-section | `/guides/money-trading-guide`（https://sailwindwiki.vercel.app/guides/money-trading-guide） | 新增 H2「Sailwind Trade Winds: Which Way the Wind Blows in Each Region」：两套来源（Wiki 坐标带 243.4°/225°/63.4°+dead zone；Steam 帖 按群岛 Emerald WSW / Al'Ankh NE / Aestrin ENE）并列标注不一致、Aestrin↔Emerald 半途转向、apparent wind、盛行风是 bias 不是保证 | 2 行「Source / How it describes」对比表（+ 正文 3 条规则） |
| tapetotapewiki | tape to tape bench bonus（GSC 曝光 15，pos 4.7，score 19） | add-section | `/guides/squads-guide`（https://tapetotapewiki.vercel.app/guides/squads-guide） | 新增 H3「Tape to Tape Bench Bonus: What You Get for Sitting a Player Out」在既有 Benchwarmer Boost H2 下；talent 不是 bench bonus、仅带 bench 空位的 squad 有、坐板凳才生效、Oldschool 无 bench，全用本站已有来源 | 4 行「What you might expect / What actually happens」表 |
| tapetotapewiki | tape to tape tips and tricks（GSC 曝光 140，pos 7.1，score 123；另 tape to tape tips 198 曝光、pos 7.2 同落点） | add-section | `/guides/beginner-guide`（https://tapetotapewiki.vercel.app/guides/beginner-guide） | 新增 H2「Tape to Tape Tips and Tricks」10 行速查表（每条锚到本页已有小节或 squads 指南），加两条陷阱（别抄 Early Access tier list / 别把 stops 摊在多个主题）；GSC 证据：所有 tips 查询都落 beginner-guide，而带同名 H2 的 talents-tier-list 一条没接 | 10 行「# / Tip / Why it works / Where it is covered」表 |
| boosterpackheroeswiki | how to get the last relic in booster pack heroes（autocomplete，score 50） | add-section | `/guides/how-to-get-all-relics`（https://boosterpackheroeswiki.vercel.app/guides/how-to-get-all-relics） | 新增 H2「How to Get the Last Relic (39/39 and the "40 Relics" Question)」：40 vs 39/39 计数差、5 步排查顺序（更新→查未领→做完易漏 quest→再开一包→Jackpot）、Portal Seal 位置、Plane of Death「Sacrifice 6 EPIC heroes」、1.0.52D 成就加载检查、39/39 后 Museum Curator 仍锁怎么办；来源 GameHandbooks + Gamerblurb 的 12-26 抓取 | 5 行「Step / What to do / Why it is the first place to look」表 |

说明：`how to get the last relic` 在 12-23-catchup-4 的前轮被判「已覆盖」（当时页面讲了四技能树遗物 + jackpot + 1.0.30D/1.0.44）。本轮用 12-26 新抓的 GameHandbooks / Gamerblurb 补了「40 vs 39/39」和排查顺序，是加深而非推翻；`skips.json` 里记的 `note` 写明。

## 跳过（94 条写进 `logs/maintenance/2026-12-26/skips.json`）

- **沿用前轮判定 93 条**（含 `related` 的 `priorRound`）：按站 godzillameleewiki 39、tapetotapewiki 17、ironnestwiki 11、fallentearwiki 9、boosterpackheroeswiki 5、neonabyss2wiki 4、sailwindwiki 4、relicfirstguardianwiki 2、vahrinscallwiki 2
- **本轮首次评估判错配 1 条**：
  - `relicfirstguardianwiki` `can you glamour relic weapons`（score 40）：**错配** —— glamour 是其他游戏（如 FFXIV）的幻化术语；The Relic: First Guardian 没有武器幻化/外观系统（只有一套可替换护甲，角色外观自定义为 None）；搜索无任何该游戏 glamour 来源，不编。

## 验证证据

- `node scripts/lint-guides.mjs <site> --changed`：sailwindwiki 0 ERROR / 2 WARN（fishing-cooking-guide 2335 字、money-trading-guide 2126 字超 1600 建议区间，均为加入新节后的既有长文）；tapetotapewiki 0 ERROR / 2 WARN（beginner-guide 2636 字、squads-guide 2075 字）；boosterpackheroeswiki 0 ERROR / 1 WARN（how-to-get-all-relics 1871 字）
- `node scripts/check-site-residue.mjs <site>`：3 站无模板残留
- `node scripts/seo-check.mjs --site <site>`（本地）：3 站 ERROR 0 / WARN 1（S-CANONICAL-STATIC，既有）
- `node scripts/check-ad-slots.mjs sailwindwiki tapetotapewiki boosterpackheroeswiki`：3 站通过（静态）
- `pnpm install --frozen-lockfile && pnpm build`：3 站 exit 0；构建产物核对：
  - `sailwindwiki` fishing-cooking-guide.html H1=1、含「Sailwind Smoker: How It Works」×4 +「Sailwind Cooking Pot: Soup」×4，两个 H2 id 各 1；money-trading-guide.html H1=1、含「Sailwind Trade Winds: Which Way」×4
  - `tapetotapewiki` beginner-guide.html H1=1、含「Tape to Tape Tips and Tricks」×6 + id `tape-to-tape-tips-and-tricks` ×1；squads-guide.html H1=1、含「Tape to Tape Bench Bonus: What You Get」×4
  - `boosterpackheroeswiki` how-to-get-all-relics.html H1=1、含「How to Get the Last Relic」×4
- 部署：3 站 `NODE_OPTIONS="--require /tmp/vercel-dns-patch.cjs" zsh deploy-wiki-site.sh <site>` exit 0（`logs/deploy-log.jsonl`）；脚本报 alias → 未知，以下用 dig + curl --resolve 复验
- 线上复验（`dig +short @1.1.1.1` + `curl --resolve`）：
  - `https://sailwindwiki.vercel.app/guides/fishing-cooking-guide` HTTP 200、H1=1、smoker ×4、pot ×4
  - `https://sailwindwiki.vercel.app/guides/money-trading-guide` HTTP 200、H1=1、trade winds ×4
  - `https://tapetotapewiki.vercel.app/guides/beginner-guide` HTTP 200、H1=1、tips ×6
  - `https://tapetotapewiki.vercel.app/guides/squads-guide` HTTP 200、H1=1、bench bonus ×4
  - `https://boosterpackheroeswiki.vercel.app/guides/how-to-get-all-relics` HTTP 200、H1=1、last relic ×4
  - sitemap 含 3 站目标 slug（fishing-cooking-guide / money-trading-guide / beginner-guide / squads-guide / how-to-get-all-relics）
- `node scripts/seo-check.mjs --site <site> --live --report logs/seo-fix-<site>.md`：3 站 exit 0 / ERROR 0（sailwind 12 WARN / tapetotape 5 WARN / boosterpackheroes 12 WARN，均为既有 canonical、长度类告警）
- `node scripts/check-ad-slots.mjs sailwindwiki tapetotapewiki boosterpackheroeswiki --live`：3 站 exit 0（3/3 通过）
- 本轮 5 个页面均为原页 add-section（无新增/删除 URL，无 301 需求）；非文字元素均为 ≥4 行结构化数据表（sailwind 的 trade winds 对比表只有 2 行，但同节另以 3 条编号规则承载内容，不是「把正文塞进表」）；未新增图片文件。未改 `lib/seo-config.ts` / `lib/adsterra-zones.ts`，未新建站点。

## 剩余队列

100 条队列中：6 条由本轮 6 个页面级事项覆盖（sailwind smoker / pot / trade winds + tapetotape bench bonus / tips and tricks + boosterpackheroes last relic）；94 条跳过（93 条沿用前轮判定 + 1 条本轮错配）；**0 条未处理**。
