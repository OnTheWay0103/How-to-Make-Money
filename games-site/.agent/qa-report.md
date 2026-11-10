## QA Report — 2026-11-11 04:xx（本机）/ 2026-11-10 15:xx（美东）

### 执行摘要
- 模式: quick
- 范围: 1 站 1 篇 guide（shiftatmidnightwiki → `content/guides/new-customers-guide.md`）
- 结果: ✅ 通过（0 🔴 / 0 🟡）

### 虚构检测

新页的游戏专有名词逐个核对，均有可指认来源：

| 名词 | 验证方式 | 结论 |
|---|---|---|
| 45 new customers（15 + 30） | Steam News API 公告 2026-08-20 / 2026-09-01 逐字引用 | ✅ 官方 |
| Cara Hastings / Dave Buster / Elise Hart / Grace Harper / Judith Calhoun / Kelechi Okafor / Ren Takahashi / Rimple Urkel / Toby Finch / Travis Dunn / Wade Callahan / Youssef Morad | shiftatmidnight.wiki 名册 + FuxoLogy 对照表**双源一致** | ✅ |
| Oswald Snoot | 两来源对 tell 说法冲突 | ⚠️ 页面明确写「未定论，不要按名字开枪」，未采信任一方 |
| Trey Banks / Frank Park / Jin Seo / Mateo Benitez / Dia Nuur / Troy Howes | 仅 FuxoLogy 单源 | ⚠️ 页面标注单源，写明「不是已证实的 tell」 |
| 9-01 批次 30 人具体姓名 | 社区名册明确说尚未逐一点名 | ✅ 页面写「不要相信声称列全 30 人的清单」 |
| LOCKED AND LOADED / security cameras / Endless patience | 官方公告原文 | ✅ |

### 模板残留检测
- 其他游戏名残留（A）：0 命中
- 模板描述残留（B）：0 命中
- 工作室残留（C）：0 命中
- AI 套话（in the world of / whether you're a / remember to）：0 命中

### 内部一致性
- 引用的工具名（NET Database、Emotiscope、Anomaly Lens）与站内 `doppelganger-guide` / `all-doppelgangers-list` 一致
- 与 `all-doppelgangers-list` 的边界写清：该页是首发名单，新页是更新后名单，互链

### 基建检查

| 站点 | Build | Deploy | 新页线上 | Sitemap | GA4 | GSC | 广告位 |
|------|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| shiftatmidnightwiki | ✅ 59/59 | ✅ 200 | ✅ 200 | ✅ 含新页 | ✅ G-M8577QD2NQ | ✅ | ✅ local + live |

- SEO：`seo-check.mjs` local ERROR 0 / WARN 77，live ERROR 0 / WARN 87（WARN 均为既有的 description 长度与词数口径，按 2026-10-29 决定暂不处理）
- 广告位：`check-ad-slots.mjs` exit 0；`--live` 1/1 通过

### 结论
✅ PASS — 可提交。
