# SEO 修复清单 — 2026-12-06

站点：sailwindwiki　模式：本地 + 线上
ERROR 0 / WARN 12

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | sailwindwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | sailwindwiki.vercel.app/ | title 13 字符（口径 40–60） |
| L-CANONICAL | sailwindwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | sailwindwiki.vercel.app/guides | title 26 字符（口径 40–60） |
| L-DESC-LEN | sailwindwiki.vercel.app/guides | description 131 字符（口径 140–160） |
| L-CANONICAL | sailwindwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | sailwindwiki.vercel.app/faq | title 19 字符（口径 40–60） |
| L-DESC-LEN | sailwindwiki.vercel.app/faq | description 113 字符（口径 140–160） |
| L-CANONICAL | sailwindwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-DESC-LEN | sailwindwiki.vercel.app/tier-list | description 130 字符（口径 140–160） |
| L-CANONICAL | sailwindwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | sailwindwiki.vercel.app/guides/beginner-guide | title 72 字符（口径 40–60） |
