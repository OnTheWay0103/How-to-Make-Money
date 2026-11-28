# SEO 修复清单 — 2026-11-28

站点：spiritcrossingwiki　模式：本地 + 线上
ERROR 0 / WARN 11

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | spiritcrossingwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | spiritcrossingwiki.vercel.app/ | title 20 字符（口径 40–60） |
| L-CANONICAL | spiritcrossingwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | spiritcrossingwiki.vercel.app/guides | title 33 字符（口径 40–60） |
| L-DESC-LEN | spiritcrossingwiki.vercel.app/guides | description 135 字符（口径 140–160） |
| L-CANONICAL | spiritcrossingwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | spiritcrossingwiki.vercel.app/faq | title 77 字符（口径 40–60） |
| L-CANONICAL | spiritcrossingwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | spiritcrossingwiki.vercel.app/tier-list | title 75 字符（口径 40–60） |
| L-CANONICAL | spiritcrossingwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | spiritcrossingwiki.vercel.app/guides/beginner-guide | title 71 字符（口径 40–60） |
