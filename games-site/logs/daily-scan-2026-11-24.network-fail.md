# 2026-11-24 扫描无效：采词全灭（本机对外网络故障）

本轮三池**列表抓取成功**，但**采词阶段全部失败**。按规则记「不可判定」，
MUST NOT 当成「今天没有可建站」。

## 已拿到的有效数据（列表层）

| 池 | 窗口 | 去重后候选 | 预筛后 | 类型闸拦 | 采词配额 |
|---|---|---:|---:|---:|---:|
| A 前瞻 | T+0~T+21 | 2003 | 1731 | 1 | 2 |
| B EA | 30~180 天 | 1304 | 73（在营 EA 38，已转正 35 已剔除） | 0 | 6 |
| C 发售 | 最近 30 天 | 6499 | 1499 | 4 | 6 |
| **合计** | 抓取 9806 | | **3303** | **5** | **20**（实际 A2/B12/C6） |

- 闸门3（撞名/可写性）排除 2 个：Nazi Zombies / Dirty Business（TTL 30 天）
- 闸门2（SERP 结论，采词前生效）排除 8 个：Tyr / Sandustry / OpenFront / Funnel Runners /
  The Lantern of the Laughless Saint / Phantom Blade Zero / BitCraft Online / ArcheAge Chronicles
- 采词前域名探测 44 个，全部 P<3，无额外剔除

## 失败证据（采词层）

- 20 个候选逐个 `harvest-keywords.mjs` 子进程 `ETIMEDOUT`（parent 5 分钟预算）
- 2026-11-24 18:20 实测 `suggestqueries.google.com` 的 **14 个 A 记录全部不可达**：
  `172.253.158.100/101/102/113/138/139`、`74.125.135.100/101/102/113/138/139`、
  `128.242.240.117`、`202.160.128.16` —— 每个都是 `Connection timed out`
- 同一时段 Vercel `dashboard-pied-six-31.vercel.app` 的 4 个已验证边缘也全部 000；
  Steam 仅个别边缘（23.200.214.95）可用
- 本机 UDP/53 对外全封，`dig @1.1.1.1` / `@8.8.8.8` 全部超时；脚本靠系统解析 + DoH + 多 IP 重试才能取数

## 结论与动作

- **今日建站队列：不可判定**（采词未完成 = 闸门1未判定），MUST NOT 记为「今天没有」。
- 网络恢复后重跑：`node scripts/daily-scan.mjs --harvest --probe --write`。
- 已在同轮修脚本：`harvest-keywords.mjs` 与 `lib/dashboard-traffic.mjs` 改为多 IP 逐个重试、
  采词内对超时 IP 做本轮黑名单，避免 6 个候选 IP × 20s × 28 次查询把 5 分钟预算耗光。
  规则回写见 `docs/STRATEGY-挖词与词库.md` §3.3。
- 同日 11-23 的扫描也是同一原因失败（`daily-scan-2026-11-23.network-fail.md`），连续两天不可判定。
