# SEO 修复清单 — 2026-12-17

站点：mycopunkwiki　模式：本地 + 线上
ERROR 0 / WARN 12

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | mycopunkwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| P-DESC-LEN | mycopunkwiki/content/guides/builds-guide.md | description 179 字符（口径 140–160） |
| L-TITLE-LEN | mycopunkwiki.vercel.app/ | title 13 字符（口径 40–60） |
| L-CANONICAL | mycopunkwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | mycopunkwiki.vercel.app/guides | title 26 字符（口径 40–60） |
| L-DESC-LEN | mycopunkwiki.vercel.app/guides | description 121 字符（口径 140–160） |
| L-CANONICAL | mycopunkwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | mycopunkwiki.vercel.app/faq | title 72 字符（口径 40–60） |
| L-CANONICAL | mycopunkwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | mycopunkwiki.vercel.app/tier-list | title 65 字符（口径 40–60） |
| L-CANONICAL | mycopunkwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | mycopunkwiki.vercel.app/guides/beginner-guide | title 71 字符（口径 40–60） |
