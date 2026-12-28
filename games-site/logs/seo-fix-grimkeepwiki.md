# SEO 修复清单 — 2026-12-28

站点：grimkeepwiki　模式：本地 + 线上
ERROR 0 / WARN 10

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | grimkeepwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | grimkeepwiki.vercel.app/ | title 13 字符（口径 40–60） |
| L-CANONICAL | grimkeepwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | grimkeepwiki.vercel.app/guides | title 26 字符（口径 40–60） |
| L-CANONICAL | grimkeepwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | grimkeepwiki.vercel.app/faq | title 62 字符（口径 40–60） |
| L-CANONICAL | grimkeepwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | grimkeepwiki.vercel.app/tier-list | title 72 字符（口径 40–60） |
| L-CANONICAL | grimkeepwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | grimkeepwiki.vercel.app/guides/grimkeep-all-characters | title 74 字符（口径 40–60） |
