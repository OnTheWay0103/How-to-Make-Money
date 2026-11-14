# 基础设施故障 — 2026-11-13 21:00 轮

## 现象

`dashboard-pied-six-31.vercel.app/api/traffic` 取不到数据，本轮**内容扩充整轮跳过（不可判定）**。

- `node scripts/check-new-sites.mjs`：5 个新站「看板线上」列全部 `?`（不可判定）
- `node scripts/expansion-targets.mjs --json`：报「按规则报不可判定，本轮不产出目标清单」
- 裸 curl、`dig @1.1.1.1` 拿 IP 后 `--resolve`（64.29.17.131 / 216.198.79.131 / .3）、
  WebFetch 全部超时或拿不到 JSON

## 根因（已定位）

Vercel 项目 `dashboard` 开了 **Deployment Protection（Vercel Authentication）**：

```
GET /v9/projects/dashboard
ssoProtection: { deploymentType: "all_except_custom_domains" }
```

`all_except_custom_domains` = **所有 `*.vercel.app` 别名都要登录**，包括生产别名。
项目只有一个域名 `dashboard-pied-six-31.vercel.app`（不是自定义域名），所以整站被 SSO 拦下：

```
HTTP/2 302
location: https://vercel.com/sso-api?url=...%2Fapi%2Ftraffic
```

`scripts/lib/dashboard-traffic.mjs` 只做 DNS 污染绕行（dig + --resolve），**没有任何绕过保护的头部**，
拿到的就是这 302 的 HTML/空响应 → JSON 解析失败 → 脚本报不可判定。

## 时间线

| 时间（北京） | 事件 |
|---|---|
| 2026-11-13 04:06 | `logs/expand-daily.json` 的 `pvCheckedAt`，最后一次成功取到流量 |
| 2026-11-13 06:02 | 团队 `zhaoq0103s-projects` 的 `updatedAt` 变化（晚于 04:06 的成功取数） |
| 2026-11-13 21:00 | 本轮全部 dashboard 取数失败 |

即：**04:06 还通，06:02 之后被保护**，不是长期状态。

## 影响面

| 任务 | 状态 |
|---|---|
| 内容扩充（每日必做） | ❌ 整轮跳过（规则：不可判定，不许退回旧名单） |
| check-new-sites「看板线上」列 | ⚠️ 不可判定 |
| backlink-queue / lifecycle-report / keyword-hit-rate | 后续轮次同样会失效 |
| daily-scan 三池选词 | ✅ 不依赖 dashboard，不受影响 |

## 两个可选修法（都需要用户拍板，本轮未动配置）

**A. 关掉保护**（恢复成 CLAUDE.md 记录的「dashboard 是公开域名」设计；
内部接口 `/api/diagnostics`、`/api/ga4/*` 本来就靠 `x-dashboard-token` fail-closed）

```bash
curl -X PATCH -H "Authorization: Bearer $TOKEN" -H 'content-type: application/json' \
  "https://api.vercel.com/v9/projects/dashboard?teamId=team_Mwrd2QP7hPgKN6pawiY5tOCm" \
  -d '{"ssoProtection":null}'
```

**B. 保留保护，改用自动化绕过**
项目开 "Protection Bypass for Automation" → 拿到 `VERCEL_AUTOMATION_BYPASS_SECRET`，
存本机 600 文件，并让 `scripts/lib/dashboard-traffic.mjs` 带
`x-vercel-protection-bypass` 头。改动 = 1 个脚本 + 1 个密钥文件。

## 本轮处理

- 按规则报「不可判定」，**没有**用旧 PV 表或 `expand-daily.json` 的 sites[] 补位
- 没有改任何 Vercel 保护配置（安全相关，等用户决定）

## 结论（2026-11-14，用户选 B）

- 选 **B 保留保护 + automation bypass**，MUST NOT 关 `ssoProtection`
- 代码已改：`scripts/lib/dashboard-traffic.mjs` 新增 `bypassSecret()`，有密钥就带
  `x-vercel-protection-bypass`；被保护拦截时抛明确错误（不再报「不是 JSON」）
- **密钥还没生成**：Vercel REST API 建不出来（Hobby 项目对象无 `protectionBypass` 字段，
  `POST /v1/projects/{id}/protection-bypass` 等路径 404/415，`PATCH` 带该字段 400），
  只能人工在 项目 Settings → Deployment Protection → Protection Bypass for Automation 生成，
  存 `~/.config/games-site/dashboard-bypass-secret`（chmod 600）
- 现状：保护仍开着，但 `fetchTraffic()` 实测 200 / 74 站，事故当前不可复现；
  生成密钥后脚本无需再改，规则见 `docs/STRATEGY-域名与部署.md` §3.7
