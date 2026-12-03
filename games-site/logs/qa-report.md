# QA 报告 — 2026-12-04（04:00 轮，quick）

> 范围：本轮扩充 1 站（shiftatmidnightwiki）。全量审计未到期。新建站队列见下方第 2 节（待 daily-scan 完成后补）。

## 1. shiftatmidnightwiki — 扩充 `driver-flamez-guide`

**结论：PASS（附 🟡 警告，不阻断）**

- **需求来源可追溯**：GSC 缺口报告（2026-11-05→12-02，39,277 曝光 / 645 点击）把 flamez 词簇列为「站内无页」：`shift at midnight flamez` 11、`flamez shift at midnight` 12、`shift at midnight flamez car` 14，平均排名 5.1–8.3。站内原无任何页含 "Flamez"。
- **事实来源**：FuxoLogy 逐车目录（FLAMEZ 归为 Human，黑色改装警用 Hummer + 火焰贴花 + 车尾自行车；九条假司机 tell）+ Tpose Gaming 独立编号司机表（印证其中七条 tell）；官方侧为 Steam 商店页 + Steam News 公告原文（"some are only pretending to be human"、"board up, set traps, and hide"）。
- **诚实标注**：车辆代码明确标注为社区目录标签、非游戏内 ID [Editorial]；TheGamer 页面本轮打不开（socket hang up），其搜索摘要把 FLAMEZ 与 QPB6（浅蓝 SUV / Madison Gray）混在一起，页面单列「未能确认」并**不**据此判定 FLAMEZ 身份；司机出现班次标 [Community]。
- **无编造**：未给 FLAMEZ 编造专属 tell（源目录把它归 Human）；"先成交后开枪（Blood Moon 除外）"与站点既有页一致；无虚构系统/数值。
- **格式**：title 52 字符、description 158 字符、首段 53 词、H1=1、正文 2,375 词；`related` 与 `sources` 均为块状数组。
- **模板残留**：其他游戏名 / 模板短语 grep 均为 none。
- **基建**：`pnpm build` exit 0（85 静态页）；`seo-check --live` ERROR 0 / WARN 87（均为已知延迟项）；`check-ad-slots --live` exit 0；线上两个解析 IP 均 200（73,018 bytes，1 个 H1）；sitemap 含新页；ads.txt 200。

**🟡 警告（不阻断，记录备查）**

1. 车辆代码（RGB6 / QPB6 / FLAMEZ …）来自社区目录，不是官方游戏内 ID；页面已按 [Editorial] 标口径。
2. PL98（十年前的婚礼请柬）与 LFF2（法国机票 vs 旅行禁令）两条 tell 只有 FuxoLogy 一个目录给出，Tpose 未印证 —— 页面已放在 [Community] 表格内，未升级为事实。
3. seo-check 的 canonical 与 title/description 长度 WARN 按 2026-10-29 决定继续不处理。

## 2. 新站体检（STEP -1，最近 3 天上线 5 站）

- arkheronwiki（D+1）：GA4 有、GSC 文件有、SEO ERROR 0、线上 200、sitemap 16 条 / 8 篇攻略。两个缺口：
  - **广告位缺** → 人工活，唯一入口是飞书「站点台账(人工)」两列；本报告只列清单，未编造广告代码。
  - **看板线上未生效** → 本轮已 `vercel --prod` 重新部署 dashboard，线上 `/api/traffic` 站数由 99 → 100，`G-VKMMK66YDV` 已出现，缺口关闭。
- horsesofhoofprintbaywiki / legendofdefenderswiki / pitofgoblinwiki / underkeepwiki：两位齐全、看板线上有、GSC 文件有、SEO ERROR 0，无缺口。
- GSC sitemap 提交：检查 97 个属性，提交 0、已是最新 96、跳过 1（arkheronwiki 属性尚未建立 —— 人工活，属性建好后下一轮自动补提交）。
