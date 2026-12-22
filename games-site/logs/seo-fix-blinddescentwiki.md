# SEO 修复清单 — 2026-12-22

站点：blinddescentwiki　模式：本地 + 线上
ERROR 0 / WARN 12

## ERROR（必须修）

无。

## WARN（口径偏离，暂不阻塞）

| 代码 | 位置 | 问题 |
|---|---|---|
| S-CANONICAL-STATIC | blinddescentwiki/lib/metadata.ts | canonical 只在攻略页生成，静态页（/, /faq, /guides …）没有 canonical（已知缺口，暂不处理） |
| P-INTERNAL | blinddescentwiki/content/guides/blind-descent-base-building-guide.md | 站内攻略链接 1 条（建议 ≥3） |
| P-INTERNAL | blinddescentwiki/content/guides/blind-descent-platforms-system-requirements.md | 站内攻略链接 2 条（建议 ≥3） |
| L-TITLE-LEN | blinddescentwiki.vercel.app/ | title 18 字符（口径 40–60） |
| L-CANONICAL | blinddescentwiki.vercel.app/ | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | blinddescentwiki.vercel.app/guides | title 73 字符（口径 40–60） |
| L-CANONICAL | blinddescentwiki.vercel.app/guides | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | blinddescentwiki.vercel.app/faq | title 69 字符（口径 40–60） |
| L-CANONICAL | blinddescentwiki.vercel.app/faq | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | blinddescentwiki.vercel.app/tier-list | title 73 字符（口径 40–60） |
| L-CANONICAL | blinddescentwiki.vercel.app/tier-list | 没有 rel=canonical（已知缺口，暂不处理） |
| L-TITLE-LEN | blinddescentwiki.vercel.app/guides/blind-descent-base-building-guide | title 73 字符（口径 40–60） |
