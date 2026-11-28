# SEO 修复清单 — 2026-11-28

站点：nekoparasekaiconnectwiki　模式：本地 + 线上
ERROR 0 / WARN 12

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | nekoparasekaiconnectwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | nekoparasekaiconnectwiki.vercel.app/ | title 27 字符（口径 40–60） |
| L-DESC-LEN | nekoparasekaiconnectwiki.vercel.app/ | description 168 字符（口径 140–160） |
| L-CANONICAL | nekoparasekaiconnectwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-CANONICAL | nekoparasekaiconnectwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | nekoparasekaiconnectwiki.vercel.app/faq | title 65 字符（口径 40–60） |
| L-DESC-LEN | nekoparasekaiconnectwiki.vercel.app/faq | description 168 字符（口径 140–160） |
| L-CANONICAL | nekoparasekaiconnectwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | nekoparasekaiconnectwiki.vercel.app/tier-list | title 65 字符（口径 40–60） |
| L-DESC-LEN | nekoparasekaiconnectwiki.vercel.app/tier-list | description 174 字符（口径 140–160） |
| L-CANONICAL | nekoparasekaiconnectwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | nekoparasekaiconnectwiki.vercel.app/guides/accessories-comm-mode | title 78 字符（口径 40–60） |
