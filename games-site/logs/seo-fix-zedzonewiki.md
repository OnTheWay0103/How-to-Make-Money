# SEO 修复清单 — 2026-12-14

站点：zedzonewiki　模式：本地 + 线上
ERROR 0 / WARN 12

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | zedzonewiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | zedzonewiki.vercel.app/ | title 13 字符（口径 40–60） |
| L-CANONICAL | zedzonewiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | zedzonewiki.vercel.app/guides | title 26 字符（口径 40–60） |
| L-DESC-LEN | zedzonewiki.vercel.app/guides | description 139 字符（口径 140–160） |
| L-CANONICAL | zedzonewiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | zedzonewiki.vercel.app/faq | title 70 字符（口径 40–60） |
| L-CANONICAL | zedzonewiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | zedzonewiki.vercel.app/tier-list | title 63 字符（口径 40–60） |
| L-DESC-LEN | zedzonewiki.vercel.app/tier-list | description 161 字符（口径 140–160） |
| L-CANONICAL | zedzonewiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | zedzonewiki.vercel.app/guides/zed-zone-base-building | title 70 字符（口径 40–60） |
