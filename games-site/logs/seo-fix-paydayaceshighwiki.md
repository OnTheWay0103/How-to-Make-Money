# SEO 修复清单 — 2026-12-04

站点：paydayaceshighwiki　模式：本地 + 线上
ERROR 0 / WARN 10

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | paydayaceshighwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | paydayaceshighwiki.vercel.app/ | title 22 字符（口径 40–60） |
| L-CANONICAL | paydayaceshighwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | paydayaceshighwiki.vercel.app/guides | title 35 字符（口径 40–60） |
| L-DESC-LEN | paydayaceshighwiki.vercel.app/guides | description 130 字符（口径 140–160） |
| L-CANONICAL | paydayaceshighwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | paydayaceshighwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | paydayaceshighwiki.vercel.app/tier-list | title 61 字符（口径 40–60） |
| L-CANONICAL | paydayaceshighwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | paydayaceshighwiki.vercel.app/guides/beginner-guide | title 76 字符（口径 40–60） |
