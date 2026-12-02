# QA 报告 — 2026-12-03（04:00 轮，quick）

> 范围：本轮扩充 1 站 + 新建 1 站。全量审计未到期。

## 1. shiftatmidnightwiki — 扩充 `customer-stuck-duplicate-guide`

**结论：PASS**

- 反馈来源真实且可追溯：itch.io demo 评论（TheBeesKnees259，标注为 demo 期、约 1 年前）、Steam「Bug with the camera view」讨论帖、社区 wiki；官方侧为 Steam 商店页 + Steam News API（已扫全部公告，确认无客服队列修复记录）。
- 诚实标注：demo 期证据明确降级为 [Community]，未把未确认的触发条件写成事实；FAQ 与正文均带来源标签。
- 事实核验：无编造数值/名称；[Unconfirmed] 处保留不确定。
- 基建：seo-check `--live` ERROR 0；check-ad-slots exit 0；线上 200、1 个 H1、title/description 正确。

## 2. horsesofhoofprintbaywiki — 新建站（8 篇）

**结论：PASS（附 🟡 警告，不阻断）**

- 结构：8 篇 / 13,125 词（每篇 1,517–1,836）；title 46–55 字符、description 149–156、H1=1、`related` 块状数组、sources 块状数组。
- 基建：`pnpm build` exit 0（21 静态页）；template 残留 grep 干净；无 `ca-pub`；GA4 `G-6JW0V4Y8RC` 已写入 seo-config；dashboard 已注册并**重新部署后线上生效**；SEO 本地/线上 ERROR 0；线上首页/攻略/faq/tier-list/sitemap 均 200，sitemap 含 8 条攻略 URL。
- 事实核验：数值/专名均带来源（Steam 商店页 + Steam News 官方公告 + 第三方攻略站），未知项集中列在 `-sources.md` 的 Unconfirmed 节；未发现明显编造。

**🟡 警告（不阻断，记录备查）**
1. **广告位缺**（zone global/SocialBar、guide/NativeBanner 无 ID）——人工缺口，唯一入口是飞书「站点台账(人工)」两列；MUST NOT 编造 ID。20:00 `sync-ledger-manual` 回填并部署。
2. **来源构成偏第三方**：每页均有 ≥1 官方（Steam 商店/News），但第二来源多为竞对攻略站（GrindNStrat / GamerBlurb / TposeGaming 等）。按 `docs/STRATEGY-挖词与词库.md`「竞对正文不算事实来源」，后续补页应优先用 Steam 评测/讨论等玩家报告佐证。
3. **来源 tier 标注不一致**：指南 frontmatter 把第三方攻略站标成 `Editorial`（应为 `Community`）；`-sources.md` 里已正确标 `C`。属元数据口径问题，不影响事实。
4. **title 长度 WARN**：线上 title 因后缀 `· Horses of Hoofprint Bay Wiki` 超 60 字符——按 2026-10-29 决定暂不处理。
5. **GSC**：验证文件已就位；属性创建/验证与 sitemap 提交待确认（未验证的属性会被 `gsc-submit-sitemaps.mjs` 跳过并点名）。

## 3. 选品复核（本轮落盘）

- Loftia：SERP P=3（loftiahq / loftians / loftiadex / loftiagame / eovant / bwiki 多专属厚站）→ 今日跳过，已写 `serp-verdicts.json`。
- Engagement：闸门 3 撞名（engagement ring / engagement marketing / Rules of Engagement，指向本作近 0）→ 排除，已写 `gate3-rejects.json`。
- Horses of Hoofprint Bay：SERP P=2（horsesofhoofprintbayguide.wiki + 探测站）→ 可建，已建。
