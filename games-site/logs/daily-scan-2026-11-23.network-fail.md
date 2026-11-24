# 2026-11-23 扫描无效：采词全灭（DNS 故障）

本轮 `daily-scan-2026-11-23.md` 的「0 个合格」**不是有效结论**，按规则记「不可判定」。

## 证据
- 20 个候选全部 `采词失败：spawnSync ... ETIMEDOUT`（harvest-keywords 子进程超时）
- `curl https://suggestqueries.google.com/...` → `Resolving timed out`
- `dig @1.1.1.1 / @8.8.8.8 / @223.6.6.6 / @223.5.5.5 / @119.29.29.29` 全部超时
- `curl https://example.com` 200、`https://www.baidu.com` 200（系统解析缓存仍在）
- `curl https://shenzhenhardwareguide.guideforge.workers.dev` → 解析超时

## 结论
本机 DNS 对外不可达，只有已缓存的域名能解析。Steam 池能拉下来是因为脚本用 IP + --resolve。
采词依赖系统 DNS，因此闸门 1 无法判定。网络恢复后必须重跑，不能当作「今天没有可建站」。
