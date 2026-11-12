# .agent/ —— 只放通用规则

本目录**不再是工作目录**。2026-11-12 起，`.agent/` 里只允许放「换任何 AI Agent 接手都还必须照做」的规则与规则索引。

| 你要写的东西 | 放哪 |
|---|---|
| 脚本跑出来的报告、state、缓存、日志（`daily-scan-*`、`qa-*`、`expand-*`、`delivery-*`、`gsc-*`、`adsterra-*`、`deploy-log.jsonl` …） | `../logs/` |
| 一次性方案、专项清单、单站改造计划、调研草稿 | `../others/` |
| 长期有效的策略 / 岗位卡 / 交接契约 / 研究结论 | `../docs/` |
| Agent 配置（skills / agents / settings） | `../.claude/` |

判定口径：**脚本要读写的 → `logs/`；人写只给人看的 → `others/`；换 Agent 后还要照做的 → 规则目录。**

完整规则见 `../CLAUDE.md` 第一节「目录放置规则」。
