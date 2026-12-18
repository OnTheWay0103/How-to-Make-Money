# SEO 修复清单 — 2026-12-18

站点：lunariumwiki　模式：本地 + 线上
ERROR 0 / WARN 52

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | lunariumwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| P-DESC-LEN | lunariumwiki/content/guides/archipelago-walkthrough.md | description 182 字符（口径 140–160） |
| P-WORDS | lunariumwiki/content/guides/archipelago-walkthrough.md | 896 词，低于项目口径 1200 |
| P-DESC-LEN | lunariumwiki/content/guides/ave-build-guide.md | description 169 字符（口径 140–160） |
| P-WORDS | lunariumwiki/content/guides/beginner-guide.md | 859 词，低于项目口径 1200 |
| P-DESC-LEN | lunariumwiki/content/guides/boss-guide.md | description 268 字符（口径 140–160） |
| P-DESC-LEN | lunariumwiki/content/guides/castle-walkthrough.md | description 204 字符（口径 140–160） |
| P-DESC-LEN | lunariumwiki/content/guides/combat-guide.md | description 187 字符（口径 140–160） |
| P-WORDS | lunariumwiki/content/guides/combat-guide.md | 776 词，低于项目口径 1200 |
| P-DESC-LEN | lunariumwiki/content/guides/coop-guide.md | description 178 字符（口径 140–160） |
| P-WORDS | lunariumwiki/content/guides/coop-guide.md | 545 词，低于项目口径 1200 |
| P-TITLE-LEN | lunariumwiki/content/guides/daily-weekly-guide.md | title 73 字符（口径 40–60） |
| P-DESC-LEN | lunariumwiki/content/guides/daily-weekly-guide.md | description 175 字符（口径 140–160） |
| P-WORDS | lunariumwiki/content/guides/daily-weekly-guide.md | 485 词，低于项目口径 1200 |
| P-DESC-LEN | lunariumwiki/content/guides/endgame-content.md | description 193 字符（口径 140–160） |
| P-WORDS | lunariumwiki/content/guides/endgame-content.md | 506 词，低于项目口径 1200 |
| P-TITLE-LEN | lunariumwiki/content/guides/endings-guide.md | title 67 字符（口径 40–60） |
| P-DESC-LEN | lunariumwiki/content/guides/endings-guide.md | description 179 字符（口径 140–160） |
| P-WORDS | lunariumwiki/content/guides/endings-guide.md | 632 词，低于项目口径 1200 |
| P-DESC-LEN | lunariumwiki/content/guides/equipment-guide.md | description 169 字符（口径 140–160） |
| P-WORDS | lunariumwiki/content/guides/equipment-guide.md | 1165 词，低于项目口径 1200 |
| P-DESC-LEN | lunariumwiki/content/guides/exploration-guide.md | description 232 字符（口径 140–160） |
| P-DESC-LEN | lunariumwiki/content/guides/faq.md | description 170 字符（口径 140–160） |
| P-WORDS | lunariumwiki/content/guides/faq.md | 727 词，低于项目口径 800 |
| P-LEAD-LEN | lunariumwiki/content/guides/faq.md | 首段 22 词（口径 40–60） |
| P-DESC-LEN | lunariumwiki/content/guides/forest-walkthrough.md | description 197 字符（口径 140–160） |
| P-WORDS | lunariumwiki/content/guides/forest-walkthrough.md | 1137 词，低于项目口径 1200 |
| P-WORDS | lunariumwiki/content/guides/lune-guide.md | 738 词，低于项目口径 1200 |
| P-TITLE-LEN | lunariumwiki/content/guides/pvp-strategy.md | title 64 字符（口径 40–60） |
| P-DESC-LEN | lunariumwiki/content/guides/pvp-strategy.md | description 184 字符（口径 140–160） |
| P-WORDS | lunariumwiki/content/guides/pvp-strategy.md | 529 词，低于项目口径 1200 |
| P-LEAD-LEN | lunariumwiki/content/guides/pvp-strategy.md | 首段 28 词（口径 40–60） |
| P-DESC-LEN | lunariumwiki/content/guides/skill-tree-guide.md | description 211 字符（口径 140–160） |
| P-DESC-LEN | lunariumwiki/content/guides/steam-achievements-guide.md | description 211 字符（口径 140–160） |
| P-TITLE-LEN | lunariumwiki/content/guides/tier-list.md | title 66 字符（口径 40–60） |
| P-DESC-LEN | lunariumwiki/content/guides/tier-list.md | description 183 字符（口径 140–160） |
| P-WORDS | lunariumwiki/content/guides/tier-list.md | 609 词，低于项目口径 1200 |
| P-LEAD-LEN | lunariumwiki/content/guides/tier-list.md | 首段 14 词（口径 40–60） |
| P-DESC-LEN | lunariumwiki/content/guides/white-reef-isles-walkthrough.md | description 178 字符（口径 140–160） |
| L-TITLE-LEN | lunariumwiki.vercel.app/ | title 13 字符（口径 40–60） |
| L-DESC-LEN | lunariumwiki.vercel.app/ | description 197 字符（口径 140–160） |
| L-CANONICAL | lunariumwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | lunariumwiki.vercel.app/guides | title 26 字符（口径 40–60） |
| L-DESC-LEN | lunariumwiki.vercel.app/guides | description 126 字符（口径 140–160） |
| L-CANONICAL | lunariumwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | lunariumwiki.vercel.app/faq | title 77 字符（口径 40–60） |
| L-CANONICAL | lunariumwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | lunariumwiki.vercel.app/tier-list | title 31 字符（口径 40–60） |
| L-DESC-LEN | lunariumwiki.vercel.app/tier-list | description 190 字符（口径 140–160） |
| L-CANONICAL | lunariumwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | lunariumwiki.vercel.app/guides/archipelago-walkthrough | title 62 字符（口径 40–60） |
| L-DESC-LEN | lunariumwiki.vercel.app/guides/archipelago-walkthrough | description 187 字符（口径 140–160） |
