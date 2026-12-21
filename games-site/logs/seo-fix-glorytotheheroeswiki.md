# SEO 修复清单 — 2026-12-21

站点：glorytotheheroeswiki　模式：本地 + 线上
ERROR 0 / WARN 11

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | glorytotheheroeswiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | glorytotheheroeswiki.vercel.app/ | title 24 字符（口径 40–60） |
| L-CANONICAL | glorytotheheroeswiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | glorytotheheroeswiki.vercel.app/guides | title 37 字符（口径 40–60） |
| L-DESC-LEN | glorytotheheroeswiki.vercel.app/guides | description 132 字符（口径 140–160） |
| L-CANONICAL | glorytotheheroeswiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | glorytotheheroeswiki.vercel.app/faq | title 85 字符（口径 40–60） |
| L-CANONICAL | glorytotheheroeswiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | glorytotheheroeswiki.vercel.app/tier-list | title 87 字符（口径 40–60） |
| L-CANONICAL | glorytotheheroeswiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | glorytotheheroeswiki.vercel.app/guides/beginner-guide | title 80 字符（口径 40–60） |
