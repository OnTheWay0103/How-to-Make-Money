# QA Report — groundbranchwiki guides

**Date:** 2026-11-12
**Scope:** `groundbranchwiki/content/guides/` (8 markdown files)
**Fact baseline:** `.agent/groundbranch-facts.md` (only permitted source)

## Verdict: FAIL

1 blocker. One sentence in `groundbranch-weapons.md` states a documented weapon-capacity relationship backwards (M500 Tactical described as having *less* capacity than the base M500). Everything else is traceable to the fact sheet; no contradictions between guides, no residue, all 8 files pass format.

## Per-file results

| File | Body words | Title len | Desc len | H1 | File verdict |
|---|---|---|---|---|---|
| groundbranch-beginner-guide.md | 2335 | 48 | 158 | 1 | PASS |
| groundbranch-game-modes.md | 1869 | 51 | 144 | 1 | PASS |
| groundbranch-maps.md | 2169 | 53 | 149 | 1 | PASS (2 warnings) |
| groundbranch-mods.md | 1851 | 50 | 150 | 1 | PASS (1 warning) |
| groundbranch-multiplayer-coop.md | 2051 | 53 | 151 | 1 | PASS (1 warning) |
| groundbranch-release-faq.md | 1583 | 52 | 154 | 1 | PASS (1 warning) |
| groundbranch-settings-controls.md | 1858 | 55 | 158 | 1 | PASS (1 warning) |
| groundbranch-weapons.md | 2091 | 47 | 151 | 1 | **FAIL (1 blocker)** |

All titles 40–60, all descriptions 140–160, exactly one `# ` H1 per file, `related:` is a block array in all 8, all body counts ≥ 1200. All internal links resolve to the 8 permitted slugs (`/guides/groundbranch-{mods,weapons,game-modes,maps,settings-controls,multiplayer-coop,beginner-guide,release-faq}`); no dangling or external-slug links.

## 🔴 Blockers (1)

1. **`groundbranch-weapons.md:150`** — "**Close range:** the M500, with the M500 Tactical trading one shell of capacity (7+1 versus 5+1) for a top rail."
   The Tactical has **two more** shells than the base M500 (7+1 vs 5+1) *and* a top rail; it does not trade capacity away, and the difference is not one. The parenthetical numbers are right, the prose claim is wrong and contradicts the fact sheet (白名单: `5+1 / 7+1（M500）`). This is also loadout advice, so the error propagates into a recommendation. Fix: "the M500 Tactical adds two shells and a top rail over the base M500 (7+1 versus 5+1)".

## 🟡 Warnings (7)

1. **`groundbranch-maps.md:98`** — "which makes it the most vertical of that set — **the only one with a tower**." Unsourced negative claim about the other four Extraction maps; the fact sheet only states Airbase received a control tower. Soften to "the only one whose 1.0 notes describe a tower" or drop.
2. **`groundbranch-maps.md:61`** — "**Three** of those rows are not playable content in the usual sense." followed by four level-design rows and three art-pass rows. Miscount; the sentence should say four (Tanker, Small Town, Rig, The Farm).
3. **`groundbranch-settings-controls.md:57`** — "That record names four menu locations: … and **Settings › Controls**." The fact sheet attributes only Settings › Audio, Settings › Video › Advanced › Textures and Settings › HUD › Character Status to the patch notes; Controls as a patch-note location is not in the baseline. Rest of the file hedges it as "read it in your own build", so this is a one-word fix ("three menu locations", listing Controls separately as the in-game screen).
4. **`groundbranch-release-faq.md:52`** (also affects `:63`, `:91-93`) — "GROUND BRANCH **left early access** on 16 July 2026". The fact sheet says only "1.0 发售 2026-07-16"; prior early-access status is not in the baseline. Externally true, but outside the permitted fact source — rephrase to "shipped 1.0 on 16 July 2026" or add the EA history to the fact sheet.
5. **`groundbranch-multiplayer-coop.md:77`** — "the Ready Room, in **the large hangar added to The Farm**." The hangar pre-existed; the Ready Room and living area were added *inside* it (fact sheet 地图 The Farm). Wording implies the hangar was the addition.
6. **`groundbranch-mods.md:73`** — "moving the staged mod to a plain path is **the documented workaround**." The official page only recommends the default Staged Mod location and warns that non-standard Unicode usernames break the uploader; relocating is an inference, not documented procedure.
7. **`groundbranch-release-faq.md:93`** — "Three hotfixes followed within six weeks — Hotfix 1 … Hotfix 2 … Hotfix 2.5 — and Hotfix 3 on 25 August." Reads as if three hotfixes were followed by a fourth outside six weeks; all four fall inside six weeks. Cosmetic, dates and count are correct.

## Consistency, residue, facts checked clean

- No contradictions between files: Operation order (Onyx Flame → Gilded Arrow), Outpost's Gilded-Arrow-only restriction, friendly AI absence through Chapter 1, the 10–30 enemy range, the five Extraction maps, the two published keybinds (Shift, K), the "no damage/recoil/TTK/RPM numbers" stance, and the V1.1.0 scheduled-not-shipped framing all agree across all 8 files.
- No residue: no template text from Witchspire/Mistfall/Aincrad/etc., no TODO/FIXME/TBD/lorem/"coming soon", no wrong site or game name. All "placeholder" hits are legitimate modding prose (placeholder meshes, Mod ID #0).
- Whitelist numbers all match: M67 5 m/15 m, plates 2/4 and 2.85 kg/1 kg, AI 100 → 200 m, 100 GB → 39.4 GB, 30% sway, PiP 0.5, 5+1/7+1, 40/45/10 rounds, 4.5×, 2 captors, 10–30 enemies, dates (16 Jul / 23 Jul / 30 Jul / 31 Jul / 25 Aug 2026, 29 Oct report), ¥90 China price, Windows-only, appid 16900, build 1034. No US price, no system requirements, no Steam Deck status, no console version, no FOV values, no player counts — each is correctly marked "not documented" where it comes up.

## What I checked and what I did not

Checked: all 8 files read in full against the fact sheet; every numeric/date/name claim; cross-file consistency; template residue; frontmatter title/description lengths, H1 counts, `related:` block-array form, body word counts, internal link slugs. Did not check: built/rendered site output, deployed HTML or live URLs, `seo-check.mjs` results, canonical tags, images/alt text, keyword coverage against `keyword-results/`, or any external source beyond `.agent/groundbranch-facts.md`.

---

## 主 Agent 修复记录（2026-11-12，QA 判 FAIL 后）

### Blocker 修复（1/1）

| # | 文件:行 | 原表述 | 改为 | 状态 |
|---|---|---|---|---|
| 1 | `groundbranch-weapons.md:150` | "trading one shell of capacity (7+1 versus 5+1) for a top rail" | "adding two shells (7+1 versus the standard 5+1) plus a top rail for optics, combat sights and tactical furniture" | ✅ 已部署并线上验证 |

### WARN 修复（7/7）

| # | 文件 | 问题 | 处理 | 状态 |
|---|---|---|---|---|
| 1 | `groundbranch-maps.md:98` | "the only one with a tower" 无源否定断言 | 改为按官方笔记口径的措辞 | ✅ |
| 2 | `groundbranch-maps.md:61` | "Three of those rows" 但列了四条 | 改 "Four of those rows" | ✅ |
| 3 | `groundbranch-settings-controls.md:57` | 把 Controls 计入「笔记点名的菜单位置」 | 改为三个笔记点名 + 第四个 Controls 单列 | ✅ |
| 4 | `groundbranch-release-faq.md:52` | "left early access on 16 July 2026" 超出事实源 | 改 "shipped 1.0 on 16 July 2026" | ✅ 第二轮补修并部署 |
| 5 | `groundbranch-multiplayer-coop.md:77` | "the large hangar added to The Farm" | 改为 "in the large hangar east of the Shoothouse, with a living-quarters area above it" | ✅ |
| 6 | `groundbranch-mods.md:73` | 把「移到普通路径」称作 documented workaround | 明确官方页只给默认位置与 Unicode 警告，搬移是应对手段而非其写明流程 | ✅ 第二轮补修并部署 |
| 7 | `groundbranch-release-faq.md:93` | "Three hotfixes … and Hotfix 3" 计数/句法不一致 | 改 "Four hotfixes … Hotfix 1/2/2.5 and Hotfix 3" | ✅ 第二轮补修并部署 |

### 验证证据链

- `pnpm build`：通过（8 个 `/guides/*` 全部 SSG 生成）
- `node scripts/seo-check.mjs --site groundbranchwiki`：exit 0，ERROR 0 / WARN 1（canonical 静态页，已知暂不处理）
- `node scripts/seo-check.mjs --site groundbranchwiki --live --report .agent/seo-fix-groundbranchwiki.md`：exit 0，ERROR 0 / WARN 13
- 线上逐条 grep 复核（`dig @1.1.1.1` + `curl --resolve`，绕本机 DNS 污染）：
  - `/guides/groundbranch-release-faq` → 含 "shipped 1.0 on 16 July 2026"、"Four hotfixes followed within six weeks"
  - `/guides/groundbranch-mods` → 含 "not a procedure it spells out"
- `node scripts/check-ad-slots.mjs groundbranchwiki`：**失败**，zone `global` / `guide` 均无广告 ID
  —— 属人工项（飞书「站点台账(人工)」两列），非内容缺陷，已列入交接
