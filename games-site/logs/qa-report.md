## QA Report — 2026-12-01（21:00 轮）

### 执行摘要
- 模式: quick
- 范围: 1 站新建（pitofgoblinwiki）+ 新站体检（最近 3 天 8 站）+ 内容扩充跳过
- 结果: ✅ PASS（0 阻断；待人工项 2 个）

### 1) pitofgoblinwiki — 新建

| 页面 | 页型 | 词数 | 来源 |
|---|---|---:|---|
| `pitofgoblin-beginner-guide` | beginner | 1,264 | 2 Official / 2 Community |
| `pitofgoblin-enemies-guide` | boss-or-mechanic | 1,385 | 1 Official / 2 Community |
| `pitofgoblin-magic-guide` | boss-or-mechanic | 1,282 | 2 Official / 1 Community |
| `pitofgoblin-coop-crossplay-guide` | faq | 1,300 | 3 Official / 1 Community |
| `pitofgoblin-food-values-guide` | boss-or-mechanic | 1,286 | 1 Official / 1 Community |
| `pitofgoblin-shop-upgrades-guide` | boss-or-mechanic | 1,224 | 1 Official / 1 Community |
| `pitofgoblin-patch-notes-guide` | faq | 1,302 | 2 Official |
| `pitofgoblin-faq` | faq | 1,258 | 2 Official / 1 Community / 1 Editorial |

- 合计 10,301 词；8 篇均 ≥1,200；title 40–60、description 140–160、H1=1、related 块状数组，全部通过。
- 选题依据：`keyword-results/pitofgoblin.md`（60 独立词 / 23 攻略型）+ `-matrix.md` + `-sources.md`。
- 事实口径：官方 Steam News API（1.0 / 1.0.4.1 / 1.0.5.0 / 1.0.6.0 / 1.0.6.1 / 1.0.6.2 / Steam Awards）为官方源；食物数值、商店价格、宝物卖价、怪物弱点引 Ludens Media / cheats.co 并逐条标 `[Community]`；Void 魔法、云存档、跨平台进度、Steam Deck 等未证实内容明确写「未确认」，未编造。
- `/tier-list` 为 4 档**购买优先级**（非角色强度榜），每档标注社区价格与来源；`/faq` 8 条已验证问答；首页 4 条 FAQ。
- 检查结果：`lint-guides` exit 0；`check-site-residue` 无模板残留；`seo-check` 本地 ERROR 0 / 线上 ERROR 0；无 `ca-pub`；GA 组件从 `SITE_CONFIG` 读取。
- 部署：`deploy-wiki-site.sh` 成功，线上 `https://pitofgoblinwiki.vercel.app/` HTTP 200；dashboard 已重新部署并确认 `/api/traffic` 出现 PIT OF GOBLIN（97 站）。
- GA4：`G-P3P74TKDWV` / property `566468898`（脚本自动建，飞书人工表已补行）。

### 2) 新站体检（STEP -1）
- 最近 3 天 8 站：chronoccgwiki / foundationgalacticfrontierwiki / huntingsimulator3wiki / mainsequencewiki / nekoparasekaiconnectwiki / pixelgun2wiki / spiritcrossingwiki / underkeepwiki。
- 唯一缺口：`underkeepwiki` 看板本地已注册但线上未生效 → 已重新部署 dashboard，并确认 `/api/traffic` 出现 Underkeep Wiki（96 站时）。
- GA4 / 广告位 / 看板注册 / GSC 文件 / SEO ERROR：其余站均通过。

### 3) 内容扩充
- `expansion-targets.mjs --json` eligible 只有 `shiftatmidnightwiki`（PV30=1402，状态加码）。
- 本轮跳过：2026-12-01 已有 `c12c19bd`（`night-wont-end-after-entity-guide`，1,494 词）满足「名单内每站每天 1 篇」。理由已写入 `logs/expand-daily.json` 的 `skips`。

### 4) 待人工处理
- [ ] `pitofgoblinwiki`：飞书「站点台账(人工)2026-12」填两个广告位代码（`Adsterra global/Social Bar` + `guide/Native Banner`）；当前 `check-ad-slots` 报两个 zone 无广告 ID。
- [ ] `pitofgoblinwiki`：GSC 里还没有该属性；验证文件 `public/google*.html` 已随站部署，需人工在 GSC 添加 property 并验证，之后 `gsc-submit-sitemaps.mjs` 会自动提交 sitemap。
- [ ] `public/icon.png` 仍是模板图，可后续替换（不阻断）。

### 5) 已知非阻断 WARN
- `S-CANONICAL-STATIC` / `L-CANONICAL`：静态页无 canonical（2026-10-29 决定暂不处理）。
- `L-TITLE-LEN` / `L-DESC-LEN`：静态页 title/description 长度（同上暂不处理）。
