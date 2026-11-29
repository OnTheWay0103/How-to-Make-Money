# SEO 修复清单 — 2026-11-29

站点：foundationgalacticfrontierwiki　模式：本地 + 线上
ERROR 0 / WARN 12

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | foundationgalacticfrontierwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | foundationgalacticfrontierwiki.vercel.app/ | title 34 字符（口径 40–60） |
| L-DESC-LEN | foundationgalacticfrontierwiki.vercel.app/ | description 183 字符（口径 140–160） |
| L-CANONICAL | foundationgalacticfrontierwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | foundationgalacticfrontierwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | foundationgalacticfrontierwiki.vercel.app/faq | title 97 字符（口径 40–60） |
| L-DESC-LEN | foundationgalacticfrontierwiki.vercel.app/faq | description 162 字符（口径 140–160） |
| L-CANONICAL | foundationgalacticfrontierwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | foundationgalacticfrontierwiki.vercel.app/tier-list | title 88 字符（口径 40–60） |
| L-DESC-LEN | foundationgalacticfrontierwiki.vercel.app/tier-list | description 164 字符（口径 140–160） |
| L-CANONICAL | foundationgalacticfrontierwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | foundationgalacticfrontierwiki.vercel.app/guides/beginner-guide | title 88 字符（口径 40–60） |
