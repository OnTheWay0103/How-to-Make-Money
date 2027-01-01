# QA Report — godzillameleewiki — 2027-01-01（quick，21:00 轮）

## 执行摘要

- 模式: quick（仅新页 1 篇）
- 范围: 1 站 1 篇新增 guide（`orga-paralyzing-goo-stun-counter-guide.md`）+ 1 个原创 SVG
- 结果: ✅ 全部通过（🔴 阻断 0，🟡 警告 0 新增）

## 审核对象

- 文件: `godzillameleewiki/content/guides/orga-paralyzing-goo-stun-counter-guide.md`
- 标题: "Godzilla Melee Remastered: How to Beat Orga's Stun Goo"（54 字符，40–60）
- 描述: 158 字符（140–160）
- H1: 1 个（线上渲染 `<h1>` = 1）；H2 8
- 首段: 58 词（40–60，直接给答案）
- 正文: lint 口径 1,496 词（目标 800–1,500；0 length WARN）
- 非文字元素: 原创 SVG `public/images/godzilla-orga-goo-counter-loop.svg`（1200×760，英文，`<title>`/`<desc>`，xmllint 通过，8,940 bytes，0 CJK，Chrome headless getBBox 量测 53 个 text 无溢出）+ 3 张数据表（表 1「What players report」头+5 数据行；表 2「Step / What to do / Why it works」头+5 数据行；表 3「Confirmed vs. Reported」头+9 数据行）
- `related`: 块状数组 6 个 slug，均已确认存在（online-pvp-balance-guide / tier-list-guide / december-21-update-patch-notes / controls-guide / combat-mechanics-guide / all-characters-guide）
- `sources`: Official ×3、Community ×6、Editorial ×1（满足 ≥2 独立来源 + ≥1 官方）

## Phase 2 — 内容审查

### 2.1 虚构检测

| 断言 | 判定 | 依据 |
|---|---|---|
| 11-04「Orga feels kinda overpowered」OP「Long range melee moves and unblockable small blast that stuns. Orga is very overpowered.」 | ✅ 逐字命中 | `discussions/0/563672611395025416/` |
| 同帖回复「the poison goop alone makes Orga the strongest monster in the game」「against orga keep your distance and use projectiles. godzilla fireball is great for poking him down.」 | ✅ 逐字命中 | 同上 |
| 11-05「Orga downsides」回复「That stun orb is so overpowered. It can't even be blocked.」「straight up stunned 4 sec even if you block it」「Bro, his stun orb needs to be nerfed…grab you for 100-200 hp combo and repeat.」「he's best countered by all of the mechas and other zoners.」「make sure to DI his grabs」 | ✅ 逐字命中 | `discussions/0/563672718158968880/` |
| 11-05「How likely will they balance the characters?」回复「Orga is insane. You cant block his stun either…」「6-7 grab combos you for about 200 of your HP with no escape」 | ✅ 逐字命中 | `discussions/0/563672718159017110/` |
| 11-19「orga bums」OP「…no life orga n stun lock me what do i do」；回复「The trick to fighting Orga is to bait out the goo shot, it takes almost his full energy bar…」「a huge amount resistance to blunt type attacks」「If you can evade their stupid stun blast…」「Nerf his stuns so they can be blocked and dont go through blocks」「reduced from 7 seconds to about 3」 | ✅ 逐字命中 | `discussions/0/563673880626221931/` / `discussions/0/563676326119095700/` |
| 11-26「Stun locking in online pvp is annoying」OP「Ah yes I sure do love getting stun locked and not being able to play the game.」 | ✅ 逐字命中 | `discussions/0/563674514368714872/` |
| 12-21 平衡帖「Personally I like that they made unlocking characters easier and nerfed Orga.」/「don't mind that much Orga always being one of the strongest monsters even after the goo nerf」 | ✅ 逐字命中 | `discussions/0/415058161127441508/` |
| 12-21 patch notes：Orga 三条（Paralyzing Goo range, reaction level, and stun duration reduced …／Orga grab effective frames slightly reduced.／Fixed bug in Fierce throw damage. (Was much too high!)）；「Orga's Paralyzing Goo rage and stun duration reduced.」「Character Rage Attacks are now unblockable.」「All forms of blocking now reduce explosive damage by 75%.」 | ✅ 官方原文 | Steam News API 12-21 公告 `gid 1852363463748856`（2027-01-01 重拉） |
| PS Blog：「Players wanting the best grappler in the game.」「venomous maw and gigantic hands」「high energy cost can leave Orga exposed if it misses」「it's still relatively sluggish, and limited against anyone resistant to blunt attacks, or too fast for grabs」 | ✅ 官方原文 | `blog.playstation.com/2026/11/02/…fighter-guide/` |
| 商店 categories 含 `PvP` / `Online PvP`；「12 Kaiju to choose from, each with a uniquely vicious moveset.」 | ✅ 官方原文 | Steam appdetails（cc=us, l=english） |

无编造的角色 / 武器 / 数值；「goo 不可挡」明确写 player-reported，不是官方确认；无开发者回复被虚构。

### 2.2 模板残留

- `node scripts/check-site-residue.mjs godzillameleewiki` → `✓ godzillameleewiki 无模板残留`，exit 0
- 新 md / SVG 0 CJK 字符；无 TODO/FIXME/lorem/TBD；无 Hugo shortcode；无他站游戏名
- `node scripts/lint-guides.mjs godzillameleewiki --changed` → exit 0，`全部通过 ✅`

### 2.3 内部一致性

- 与 `december-21-update-patch-notes`（Orga 段）一致，同源 patch notes
- 与 `online-pvp-balance-guide`（12-21 不是平衡补丁、Orga 被削弱）一致
- 与 `tier-list-guide` / `all-characters-guide`（Orga best grappler、goo 高耗能、slow）一致
- 与 `controls-guide`（block stops most highs；sweeps and throws still connect）一致

### 2.4 诚实标注

- 所有玩家引文均标 `[Community]`；stun 长度写「The exact stun length is not confirmed [Unconfirmed]」
- 「A block can still leave you stunned」在 Confirmed vs. Reported 表中标「Single player report」
- 「blocking works against the Goo after December 21」写 Not announced

## Phase 3 — 基建健康检查

| 站点 | Build | Deploy | Sitemap | SEO | AdSlots |
|------|:--:|:--:|:--:|:--:|:--:|
| godzillameleewiki | ✅ | ✅ | ✅ (37 locs) | ✅ ERROR 0 / WARN 9（存量） | ✅ 通过 |

- `node scripts/seo-check.mjs --site godzillameleewiki --live --report logs/seo-fix-godzillameleewiki.md` → exit 0，ERROR 0 / WARN 9（全部为存量：S-CANONICAL-STATIC×1、L-CANONICAL×4、L-TITLE-LEN×3、L-DESC-LEN×1；新页 0 条）
- `node scripts/check-ad-slots.mjs godzillameleewiki --live` → exit 0，`共 1 站，通过 1，失败 0`
- 线上新页 HTTP 200 / H1=1 / canonical 指向自身 / SVG 200 且与本地一致 / sitemap 含 slug / /guides 列表含 slug / 未知路径 404

## QA 结果

✅ PASS（新页 1 篇，🔴 0 / 🟡 0 / 🟢 0）
