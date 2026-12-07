# SEO 修复清单 — 2026-12-07

站点：groundworksimulatorwiki　模式：本地 + 线上
ERROR 0 / WARN 11

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | groundworksimulatorwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | groundworksimulatorwiki.vercel.app/ | title 25 字符（口径 40–60） |
| L-CANONICAL | groundworksimulatorwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | groundworksimulatorwiki.vercel.app/guides | title 38 字符（口径 40–60） |
| L-CANONICAL | groundworksimulatorwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | groundworksimulatorwiki.vercel.app/faq | title 31 字符（口径 40–60） |
| L-DESC-LEN | groundworksimulatorwiki.vercel.app/faq | description 125 字符（口径 140–160） |
| L-CANONICAL | groundworksimulatorwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | groundworksimulatorwiki.vercel.app/tier-list | title 64 字符（口径 40–60） |
| L-CANONICAL | groundworksimulatorwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | groundworksimulatorwiki.vercel.app/guides/beginner-guide | title 76 字符（口径 40–60） |
