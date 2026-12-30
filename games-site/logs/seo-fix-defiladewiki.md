# SEO 修复清单 — 2026-12-30

站点：defiladewiki　模式：本地 + 线上
ERROR 0 / WARN 11

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | defiladewiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | defiladewiki.vercel.app/ | title 13 字符（口径 40–60） |
| L-CANONICAL | defiladewiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | defiladewiki.vercel.app/guides | title 26 字符（口径 40–60） |
| L-DESC-LEN | defiladewiki.vercel.app/guides | description 123 字符（口径 140–160） |
| L-CANONICAL | defiladewiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | defiladewiki.vercel.app/faq | title 76 字符（口径 40–60） |
| L-CANONICAL | defiladewiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | defiladewiki.vercel.app/tier-list | title 84 字符（口径 40–60） |
| L-CANONICAL | defiladewiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | defiladewiki.vercel.app/guides/defilade-air-and-vehicles-guide | title 71 字符（口径 40–60） |
