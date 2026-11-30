# SEO 修复清单 — 2026-11-30

站点：underkeepwiki　模式：本地 + 线上
ERROR 0 / WARN 10

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | underkeepwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| P-LEAD-LEN | underkeepwiki/content/guides/underkeep-classes-guide.md | 首段 101 词（口径 40–60） |
| L-TITLE-LEN | underkeepwiki.vercel.app/ | title 14 字符（口径 40–60） |
| L-CANONICAL | underkeepwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | underkeepwiki.vercel.app/guides | title 27 字符（口径 40–60） |
| L-DESC-LEN | underkeepwiki.vercel.app/guides | description 122 字符（口径 140–160） |
| L-CANONICAL | underkeepwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | underkeepwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | underkeepwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | underkeepwiki.vercel.app/guides/underkeep-beginner-guide | title 69 字符（口径 40–60） |
