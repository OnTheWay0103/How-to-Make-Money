# SEO 修复清单 — 2026-12-14

站点：hooplandwiki　模式：本地 + 线上
ERROR 0 / WARN 20

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | hooplandwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| P-INTERNAL | hooplandwiki/content/guides/beginner-guide.md | 站内攻略链接 0 条（建议 ≥3） |
| P-INTERNAL | hooplandwiki/content/guides/best-builds-guide.md | 站内攻略链接 0 条（建议 ≥3） |
| P-INTERNAL | hooplandwiki/content/guides/campus-mode-guide.md | 站内攻略链接 0 条（建议 ≥3） |
| P-INTERNAL | hooplandwiki/content/guides/career-mode-guide.md | 站内攻略链接 0 条（建议 ≥3） |
| P-INTERNAL | hooplandwiki/content/guides/commissioner-mode-guide.md | 站内攻略链接 0 条（建议 ≥3） |
| P-INTERNAL | hooplandwiki/content/guides/custom-league-guide.md | 站内攻略链接 0 条（建议 ≥3） |
| P-INTERNAL | hooplandwiki/content/guides/franchise-mode-guide.md | 站内攻略链接 0 条（建议 ≥3） |
| P-INTERNAL | hooplandwiki/content/guides/shooting-defense-guide.md | 站内攻略链接 0 条（建议 ≥3） |
| L-TITLE-LEN | hooplandwiki.vercel.app/ | title 14 字符（口径 40–60） |
| L-CANONICAL | hooplandwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | hooplandwiki.vercel.app/guides | title 27 字符（口径 40–60） |
| L-DESC-LEN | hooplandwiki.vercel.app/guides | description 122 字符（口径 140–160） |
| L-CANONICAL | hooplandwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | hooplandwiki.vercel.app/faq | title 70 字符（口径 40–60） |
| L-DESC-LEN | hooplandwiki.vercel.app/faq | description 167 字符（口径 140–160） |
| L-CANONICAL | hooplandwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | hooplandwiki.vercel.app/tier-list | title 61 字符（口径 40–60） |
| L-CANONICAL | hooplandwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | hooplandwiki.vercel.app/guides/beginner-guide | title 73 字符（口径 40–60） |
