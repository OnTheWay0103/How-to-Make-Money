# SEO 修复清单 — 2026-12-30

站点：abyssallapidarywiki　模式：本地 + 线上
ERROR 0 / WARN 11

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | abyssallapidarywiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | abyssallapidarywiki.vercel.app/ | title 21 字符（口径 40–60） |
| L-CANONICAL | abyssallapidarywiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | abyssallapidarywiki.vercel.app/guides | title 34 字符（口径 40–60） |
| L-DESC-LEN | abyssallapidarywiki.vercel.app/guides | description 171 字符（口径 140–160） |
| L-CANONICAL | abyssallapidarywiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | abyssallapidarywiki.vercel.app/faq | title 77 字符（口径 40–60） |
| L-CANONICAL | abyssallapidarywiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | abyssallapidarywiki.vercel.app/tier-list | title 82 字符（口径 40–60） |
| L-CANONICAL | abyssallapidarywiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | abyssallapidarywiki.vercel.app/guides/abyssal-lapidary-beginner-guide | title 80 字符（口径 40–60） |
