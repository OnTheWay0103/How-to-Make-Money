# 首页重复广告位（ADSTERRA:HOME）残留站清单 — 2026-11-16

规则说明见 `docs/STRATEGY-域名与部署.md` §5.5。

## 现象

带 `ADSTERRA:HOME` 块的站，首页 HTML 里 `id="container-<guide zone hash>"` 出现 **2 次**
（`PageAdBanner` 一条 + HOME 块一条），其余页面 1 次。广告 loader 按 id 取第一个，
第二个只渲染成空的 "Advertisement" 标签框。

## 已处理（2 站，2026-11-16 部署并复验线上 1 个容器）

- cpm2wiki
- electoralcarnagewiki

复验：`/`、`/faq`、`/about`、`/privacy`、`/terms`、`/guides`、`/guides/<slug>` 全部 `container=1`，
`check-ad-slots.mjs --live` 两站通过。

## 仍带 HOME 块（31 站，未部署）

```
9kingswiki, aincradwiki, airframeultrawiki, anomalypresidentwiki, ardentwildswiki,
aviassemblywiki, beastreincarnationwiki, bigwalkwiki, blinddescentwiki, bombananawiki,
boneholdwiki, castlevaniabelmontscursewiki, casualtiesunknownwiki, deadlydaysroadtripwiki,
deeprockgalacticroguecorewiki, demonbluffwiki, enshroudedwiki, godzillameleewiki,
groundbranchwiki, laceysflashgameswiki, lightyearfrontierwiki, paraliveswiki,
saloonsimulatorwiki, silicagamewiki, sulfurwiki, tapetotapewiki, tcgcardshopsimulatorwiki,
voidbreakerwiki, warhammersurvivorswiki, zedzonewiki, zombieassaultresurgencewiki
```

## 清理方式

任一站被 20:00 台账回填触达时会自动清（脚本已改为只删不插）。
要一次性清：

```bash
for s in <站名…>; do node scripts/adsterra-sync.mjs --site "$s" --apply --deploy; done
```

- 31 次部署，Vercel Hobby 每日 100 次，需先确认当天已用额度
- 每站部署会改动 `app/layout.tsx`（删 HOME 块），复核口径：线上首页 `container=1`
- 抽查过的 4 站（aviassembly / silicagame / zedzone / cpm2）结论一致，均不影响首页挂载
