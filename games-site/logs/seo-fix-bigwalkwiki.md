# SEO 修复清单 — 2026-12-17

站点：bigwalkwiki　模式：本地 + 线上
ERROR 0 / WARN 56

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | bigwalkwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| P-DESC-LEN | bigwalkwiki/content/guides/beginner-guide.md | description 177 字符（口径 140–160） |
| P-TITLE-LEN | bigwalkwiki/content/guides/controls-guide.md | title 61 字符（口径 40–60） |
| P-DESC-LEN | bigwalkwiki/content/guides/controls-guide.md | description 190 字符（口径 140–160） |
| P-WORDS | bigwalkwiki/content/guides/controls-guide.md | 1148 词，低于项目口径 1200 |
| P-DESC-LEN | bigwalkwiki/content/guides/endings-guide.md | description 170 字符（口径 140–160） |
| P-WORDS | bigwalkwiki/content/guides/endings-guide.md | 1059 词，低于项目口径 1200 |
| P-WORDS | bigwalkwiki/content/guides/faq.md | 683 词，低于项目口径 800 |
| P-LEAD-LEN | bigwalkwiki/content/guides/faq.md | 首段 18 词（口径 40–60） |
| P-INTERNAL | bigwalkwiki/content/guides/hidden-secrets-guide.md | 站内攻略链接 2 条（建议 ≥3） |
| P-DESC-LEN | bigwalkwiki/content/guides/how-long-to-beat.md | description 170 字符（口径 140–160） |
| P-WORDS | bigwalkwiki/content/guides/how-long-to-beat.md | 1156 词，低于项目口径 1200 |
| P-TITLE-LEN | bigwalkwiki/content/guides/inventory-carrying-guide.md | title 73 字符（口径 40–60） |
| P-DESC-LEN | bigwalkwiki/content/guides/inventory-carrying-guide.md | description 190 字符（口径 140–160） |
| P-WORDS | bigwalkwiki/content/guides/inventory-carrying-guide.md | 832 词，低于项目口径 1200 |
| P-INTERNAL | bigwalkwiki/content/guides/inventory-carrying-guide.md | 站内攻略链接 1 条（建议 ≥3） |
| P-TITLE-LEN | bigwalkwiki/content/guides/island-exploration-guide.md | title 68 字符（口径 40–60） |
| P-WORDS | bigwalkwiki/content/guides/island-exploration-guide.md | 740 词，低于项目口径 1200 |
| P-INTERNAL | bigwalkwiki/content/guides/island-exploration-guide.md | 站内攻略链接 2 条（建议 ≥3） |
| P-TITLE-LEN | bigwalkwiki/content/guides/join-code-guide.md | title 71 字符（口径 40–60） |
| P-DESC-LEN | bigwalkwiki/content/guides/join-code-guide.md | description 195 字符（口径 140–160） |
| P-INTERNAL | bigwalkwiki/content/guides/join-code-guide.md | 站内攻略链接 0 条（建议 ≥3） |
| P-DESC-LEN | bigwalkwiki/content/guides/multiplayer-coop-guide.md | description 169 字符（口径 140–160） |
| P-WORDS | bigwalkwiki/content/guides/multiplayer-coop-guide.md | 880 词，低于项目口径 1200 |
| P-INTERNAL | bigwalkwiki/content/guides/multiplayer-coop-guide.md | 站内攻略链接 1 条（建议 ≥3） |
| P-TITLE-LEN | bigwalkwiki/content/guides/puzzles-guide.md | title 65 字符（口径 40–60） |
| P-DESC-LEN | bigwalkwiki/content/guides/puzzles-guide.md | description 170 字符（口径 140–160） |
| P-WORDS | bigwalkwiki/content/guides/puzzles-guide.md | 1029 词，低于项目口径 1200 |
| P-INTERNAL | bigwalkwiki/content/guides/puzzles-guide.md | 站内攻略链接 2 条（建议 ≥3） |
| P-WORDS | bigwalkwiki/content/guides/system-requirements.md | 581 词，低于项目口径 1200 |
| P-LEAD-LEN | bigwalkwiki/content/guides/system-requirements.md | 首段 15 词（口径 40–60） |
| P-INTERNAL | bigwalkwiki/content/guides/system-requirements.md | 站内攻略链接 0 条（建议 ≥3） |
| P-DESC-LEN | bigwalkwiki/content/guides/tips-and-tricks.md | description 173 字符（口径 140–160） |
| P-WORDS | bigwalkwiki/content/guides/tips-and-tricks.md | 908 词，低于项目口径 1200 |
| P-INTERNAL | bigwalkwiki/content/guides/tips-and-tricks.md | 站内攻略链接 1 条（建议 ≥3） |
| P-TITLE-LEN | bigwalkwiki/content/guides/tools-guide.md | title 74 字符（口径 40–60） |
| P-DESC-LEN | bigwalkwiki/content/guides/tools-guide.md | description 235 字符（口径 140–160） |
| P-TITLE-LEN | bigwalkwiki/content/guides/trophies-achievements.md | title 63 字符（口径 40–60） |
| P-DESC-LEN | bigwalkwiki/content/guides/trophies-achievements.md | description 179 字符（口径 140–160） |
| P-WORDS | bigwalkwiki/content/guides/trophies-achievements.md | 966 词，低于项目口径 1200 |
| P-TITLE-LEN | bigwalkwiki/content/guides/troubleshooting-guide.md | title 71 字符（口径 40–60） |
| P-DESC-LEN | bigwalkwiki/content/guides/troubleshooting-guide.md | description 178 字符（口径 140–160） |
| P-DESC-LEN | bigwalkwiki/content/guides/walkthrough-guide.md | description 168 字符（口径 140–160） |
| P-WORDS | bigwalkwiki/content/guides/walkthrough-guide.md | 699 词，低于项目口径 1200 |
| L-TITLE-LEN | bigwalkwiki.vercel.app/ | title 13 字符（口径 40–60） |
| L-DESC-LEN | bigwalkwiki.vercel.app/ | description 188 字符（口径 140–160） |
| L-CANONICAL | bigwalkwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | bigwalkwiki.vercel.app/guides | title 26 字符（口径 40–60） |
| L-DESC-LEN | bigwalkwiki.vercel.app/guides | description 161 字符（口径 140–160） |
| L-CANONICAL | bigwalkwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | bigwalkwiki.vercel.app/faq | title 77 字符（口径 40–60） |
| L-CANONICAL | bigwalkwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | bigwalkwiki.vercel.app/tier-list | title 30 字符（口径 40–60） |
| L-CANONICAL | bigwalkwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | bigwalkwiki.vercel.app/guides/beginner-guide | title 63 字符（口径 40–60） |
| L-DESC-LEN | bigwalkwiki.vercel.app/guides/beginner-guide | description 177 字符（口径 140–160） |
