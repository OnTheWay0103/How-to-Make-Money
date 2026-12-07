# SEO 修复清单 — 2026-12-07

站点：aminimawiki　模式：本地 + 线上
ERROR 0 / WARN 11

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | aminimawiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | aminimawiki.vercel.app/ | title 14 字符（口径 40–60） |
| L-CANONICAL | aminimawiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | aminimawiki.vercel.app/guides | title 27 字符（口径 40–60） |
| L-DESC-LEN | aminimawiki.vercel.app/guides | description 122 字符（口径 140–160） |
| L-CANONICAL | aminimawiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | aminimawiki.vercel.app/faq | title 65 字符（口径 40–60） |
| L-CANONICAL | aminimawiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | aminimawiki.vercel.app/tier-list | title 68 字符（口径 40–60） |
| L-CANONICAL | aminimawiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | aminimawiki.vercel.app/guides/aminima-beginner-guide | title 65 字符（口径 40–60） |
