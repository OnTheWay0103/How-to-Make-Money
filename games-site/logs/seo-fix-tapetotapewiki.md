# SEO 修复清单 — 2026-12-08

站点：tapetotapewiki　模式：本地 + 线上
ERROR 0 / WARN 5

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | tapetotapewiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-CANONICAL | tapetotapewiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | tapetotapewiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | tapetotapewiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | tapetotapewiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
