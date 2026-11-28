# SEO 修复清单 — 2026-11-28

站点：mainsequencewiki　模式：本地 + 线上
ERROR 0 / WARN 9

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | mainsequencewiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | mainsequencewiki.vercel.app/ | title 18 字符（口径 40–60） |
| L-CANONICAL | mainsequencewiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | mainsequencewiki.vercel.app/guides | title 31 字符（口径 40–60） |
| L-DESC-LEN | mainsequencewiki.vercel.app/guides | description 126 字符（口径 140–160） |
| L-CANONICAL | mainsequencewiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | mainsequencewiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | mainsequencewiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | mainsequencewiki.vercel.app/guides/beginner-guide | title 69 字符（口径 40–60） |
