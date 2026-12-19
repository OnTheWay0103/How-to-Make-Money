# SEO 修复清单 — 2026-12-19

站点：dumpstergangwiki　模式：本地 + 线上
ERROR 0 / WARN 12

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | dumpstergangwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | dumpstergangwiki.vercel.app/ | title 18 字符（口径 40–60） |
| L-DESC-LEN | dumpstergangwiki.vercel.app/ | description 229 字符（口径 140–160） |
| L-CANONICAL | dumpstergangwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | dumpstergangwiki.vercel.app/guides | title 31 字符（口径 40–60） |
| L-DESC-LEN | dumpstergangwiki.vercel.app/guides | description 126 字符（口径 140–160） |
| L-CANONICAL | dumpstergangwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | dumpstergangwiki.vercel.app/faq | title 24 字符（口径 40–60） |
| L-DESC-LEN | dumpstergangwiki.vercel.app/faq | description 118 字符（口径 140–160） |
| L-CANONICAL | dumpstergangwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | dumpstergangwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | dumpstergangwiki.vercel.app/guides/beginner-guide | title 73 字符（口径 40–60） |
