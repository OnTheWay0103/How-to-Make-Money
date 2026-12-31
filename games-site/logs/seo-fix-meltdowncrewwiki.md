# SEO 修复清单 — 2026-12-31

站点：meltdowncrewwiki　模式：本地 + 线上
ERROR 0 / WARN 11

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | meltdowncrewwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | meltdowncrewwiki.vercel.app/ | title 18 字符（口径 40–60） |
| L-CANONICAL | meltdowncrewwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | meltdowncrewwiki.vercel.app/guides | title 31 字符（口径 40–60） |
| L-DESC-LEN | meltdowncrewwiki.vercel.app/guides | description 138 字符（口径 140–160） |
| L-CANONICAL | meltdowncrewwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | meltdowncrewwiki.vercel.app/faq | title 73 字符（口径 40–60） |
| L-CANONICAL | meltdowncrewwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | meltdowncrewwiki.vercel.app/tier-list | title 80 字符（口径 40–60） |
| L-CANONICAL | meltdowncrewwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | meltdowncrewwiki.vercel.app/guides/meltdown-crew-beginner-guide | title 81 字符（口径 40–60） |
