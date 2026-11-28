# 事故记录 — Vercel 账户全站 HTTP 402 `Payment required / DEPLOYMENT_DISABLED`

- **发现时间**：2026-11-27 04:00 定时轮（本机 / 美东下午轮）
- **严重级别**：P0 —— 全部站点下线 + 无法部署 + dashboard 数据不可读
- **状态**：✅ 已恢复（2026-11-28 23:15 手动轮实测，见下）

## 2026-11-28 23:15 手动轮复核 —— ✅ 已恢复（账户 200）

- 直接 `curl --resolve` 复测 3 个主机：`witchspirewiki` / `justvolleyballwiki` / `dashboard-pied-six-31` **全部 HTTP 200**（此前 402）。
- dashboard `/api/traffic?days=30` 带 `x-dashboard-token` 返回 **HTTP 200 JSON**（此前 402）→ 扩充名单可读。
- `check-new-sites.mjs`：最近 3 天 3 站线上 200、H1=1，无缺口。
- `deploy-pending.sh` 能读到 Vercel 额度（UTC 2026-11-28 已用 86/100），说明部署 API 已通；今日额度已留不出余量（86+15>100），页脚邮箱还剩 1 站（ardentwildswiki，上次批量失败）留待下个 UTC 日。
- **停机时长**：2026-11-26 04:14 最后成功部署 → 2026-11-28 23:15 恢复，约 67 小时。恢复原因未从后台确认（可能是额度回落 / 人工处理），以实测 200 为准。
- 后续：恢复后 D+30/D+90 检查点按规则顺延不受影响；GSC 抓取覆盖率需在下轮复查（402 期间抓取会失败）。

## 2026-11-28 21:00 定时轮复核（仍 402，持续约 41 小时）

- `check-new-sites.mjs`（21:00）仍取回 `HTTP 402 Payment required / DEPLOYMENT_DISABLED`（sin1 边缘）；
  dashboard `/api/traffic` 同样 402 —— `expansion-targets.mjs` exit 2 → 扩充整轮 `不可判定`，跳过（未退回旧名单）。
- 最近 3 天 3 站（justvolleyball / queensdomain / shroomandgloom，D+3）线上 402、H1=0；GA4 / 广告位 / 看板注册 / GSC 文件本身齐全，**无人工填表项**，缺口就是账户停机。
- 尝试经 Vercel REST API 查账户状态（`/v2/user`）用于定位原因：`api.vercel.com` 本机 `ECONNRESET` / 超时，**取不到，记 `不可判定`**（与既有「api.vercel.com 解析到死 IP」一致）。
- `deploy-pending.sh` 未执行；`logs/pending-deploys.md` 85 站页脚反馈邮箱仍待恢复后铺。
- 三池扫描（21:00 起）Steam store 前 40 分钟成片不可达，脚本按 3s→30s 退避重试，窗口回来后续跑完成（exit 0）：
  抓取 9860 / 三池 3262（A 1642 / B 38 / C 1582），类型闸拦 13，采词 20，历史顺延 6，过闸1 7，可建 7；队列 5 个取产能闸上限。
- 队列与 SERP 复核：Spirit Crossing 127/32 P=1.5、Main Sequence 130/22 P=1、ATMOSFAR 79/19 P=1.5、
  Rat Game 92/16 P=0（以上沿用 30 天 TTL 内已落盘结论）；**Kaetram 今日新增**，探测两处均未命中，
  SERP 实查有 `wiki.kaetram.com` 官方 wiki + `kaetram.wiki.gg` 官方 wiki.gg（两处均厚），
  已 `serp-verdict.mjs --set kaetram --p 2` 回写 → `P_eff=2 < 3`，进恢复后待建清单。
- 顺延备选：Loftia（182/15，P=2.5）、Chrono CCG（53/15，P=0）。
- **本轮 0 建站、0 扩充**：候选与队列齐全，卡在账户 402 无法部署（与 11-27 两轮同一处置）。

## 2026-11-28 04:00 定时轮复核（仍 402）

- 逐 IP `curl -sI --resolve`：强制旧 anycast IP（216.198.79.131 / 64.29.17.131）现为 `Connection reset`；
  DNS 现解析到 `64.29.17.195` / `216.198.79.195`。`check-new-sites.mjs` 经新 IP 仍取回
  `HTTP 402 Payment required / DEPLOYMENT_DISABLED`（sin1 边缘），确认**账户级停机未恢复**。
- `check-new-sites.mjs`：最近 3 天 3 站（justvolleyball / queensdomain / shroomandgloom，D+3）线上 402、H1=0；
  GA4 / 两个广告位 / 看板注册 / GSC 文件均齐全 —— 缺口是账户停机，不是填表缺陷，无人工填表项。
- `expansion-targets.mjs --json`：dashboard `/api/traffic` 402 → exit 2 → 扩充整轮 `不可判定`，跳过。
- `check-uncommitted-content.mjs`：exit 0，工作区线上内容与 git 一致。
- `deploy-pending.sh` **未执行**：按本文件「未恢复不要尝试部署」，`logs/pending-deploys.md`（85 站在运营站页脚反馈邮箱）留待恢复后先跑。
- Steam 商店本轮 04:00–04:35 断续不可达（system DNS + 5 个公共 DNS 的 IP 成片 connect 超时），重试窗口内恢复；
  三池扫描 04:59 完成（exit 0）：抓取 9737 / 三池 3227（A 1644 / B 38 / C 1545），采词 20，历史顺延 4，过闸1 6，可建 6。
- 建站队列 5 个（全部 `P<3` 已 SERP 复核并回写 `logs/serp-verdicts.json`）：Spirit Crossing 127/32 P=1.5、
  Main Sequence 130/22 P=1、ATMOSFAR 79/19 P=1.5、Rat Game 92/16 P=0、Loftia 182/15 P=2.5。
- **本轮 0 建站**：不是没候选，是账户 402 无法部署（恢复后可直接按此队列建）。

## 21:00 定时轮复核（仍 402）

- 逐 IP `curl -sI --resolve` 复测 3 个主机 × 2 个 anycast IP（216.198.79.131 / 64.29.17.131）：dashboard-pied-six-31、witchspirewiki、justvolleyballwiki **全部 402**；停机已持续约 17 小时，非瞬时抖动。
- `check-new-sites.mjs`：最近 3 天 3 站（justvolleyball / queensdomain / shroomandgloom，D+2）线上 402、H1=0，属 402 错误页症状；GA4 / 两个广告位 / 看板注册（按 GA4 ID 命中）/ GSC 文件均齐全，无人工填表缺口。
- `expansion-targets.mjs`：dashboard `/api/traffic` 402 → `不可判定`，扩充整轮跳过。
- 21:00 三池扫描正常完成（不依赖 Vercel）：A 1660 / B 38 / C 1595，采词 20，历史顺延 3，过闸1 6，可建 6；队列 5 个（Spirit Crossing / Nomad Drive / Main Sequence / Loftia / Chrono CCG）SERP 复核均 `P<3`，已回写 `serp-verdicts.json`，全部为**恢复后可直接建**的清单。
- `logs/pending-deploys.md` 的 84 站页脚反馈邮箱仍待铺；恢复后先跑 `scripts/deploy-pending.sh`。

## 现象

所有 Vercel 部署返回：

```
HTTP/2 402
Payment required

DEPLOYMENT_DISABLED

sin1::<reqid>
```

不是单项目问题，是**账户级**停机。

## 取证（2026-11-27 04:00+，逐 IP `curl --resolve` 绕本机 DNS 污染）

| 主机 | 类型 | 结果 |
|---|---|---|
| dashboard-pied-six-31.vercel.app | 内部看板 | 402 |
| witchspirewiki.vercel.app | 在运营老站 | 402 |
| justvolleyballwiki.vercel.app | 2026-11-25 新站 | 402 |
| spiritvalewiki.vercel.app | 在运营老站 | 402 |
| queensdomainwiki / shroomandgloomwiki | 2026-11-25 新站 | 402（check-new-sites） |

- `node scripts/check-new-sites.mjs`：最近 3 天 3 站线上全 402，GA4 / 广告位 / 看板注册 / GSC 配置本身齐全（缺口是账户停机，不是填表缺陷）。
- `node scripts/expansion-targets.mjs --json`：取不到 dashboard `/api/traffic`（402）→ 按规则报 `不可判定`、整轮跳过扩充。
- `logs/deploy-log.jsonl` 最后一条 `ok` = 2026-11-26T04:14:12 `shiftatmidnightwiki`（commit cdaf8540）；此后无成功部署记录。停机发生在 **2026-11-26 04:14 → 2026-11-27 04:00 之间**。

## 影响

1. 全部站点对用户 / 搜索引擎返回 402，等同于下线，无流量、无广告收入。
2. 无法部署任何新建站 / 扩充文章。
3. dashboard 无数据 → 扩充名单、PV 判定全部 `不可判定`。
4. GSC 抓取会因 402 失败（需恢复后复查覆盖率）。

## 根因（2026-11-28 补，来自 V3 项目的 Vercel 诊断）

- 团队 `zhaoq0103s-projects` 为 **Hobby**，2026-11-27 因 **Edge Requests / ISR Reads 超 fair use** 被
  **paused 至 2026-12-27**：ISR Reads 1.1M / 1M、CDN Requests 957K / 1M（Pro 上限显示 10M）。
- 因此这不是付款失败，是 Hobby 公平使用限额触发的账户级暂停。**买域名不是解封手段**。

## 需本人处理

- 二选一：**升级 Vercel Pro（$20/月，立即恢复）** 或 **迁 Cloudflare Workers**（V2 已有可用的 workers.dev 部署链）。
- 若选择等待，暂停**到 2026-12-27 自动解除**，期间全站 402、零流量零收入，D+30/D+90 检查点顺延。
- 登录 Vercel 后台可核对 Billing / 用量页，确认暂停原因与解除时间。
- 恢复后验证：任一站点 `curl -I` 返回 200；dashboard `/api/traffic` 返回 JSON；再跑 `node scripts/check-new-sites.mjs` 确认三新站 200。

## 本轮已做（不依赖部署的部分）

- 三池扫描已由当日 00:35 轮完成：`logs/daily-scan-2026-11-27.md`（A 1757 / B 38 / C 1542）。
- 队列 5 个 SERP 复核全部出局：Epic Seven P=4、Blacksmith Master 官方 wiki 硬否决、Find The Needle P=4、Cursemark P=4、Noble Fates P=3。
- 顺延候选复核并回写 `logs/serp-verdicts.json`：Nomad Drive P=2、Loftia P=2.5、Chrono CCG P=0（均 `P<3`，恢复后可直接建）。
- 扫描产物 + 重采报告 + 结论 commit `104b27af` 已 push。
- 本轮 0 建站：不是没候选，是账户 402 无法部署。

## 下一轮开工先读

若本文件仍标注「未恢复」，先跑一条 `curl -sI --resolve <host>:443:<ip> https://<host>/` 确认是否 200；仍 402 则直接报事故、不要重复诊断，也不要尝试部署。
