# GSC 账号 ↔ 浏览器 Profile 对照（2026-12-02 定）

> **一句话规则**：GSC 的一切操作只认 **`zhaoq8278@gmail.com`**；需要开浏览器时用 **ego-browser 的 Profile 7**
>（= Chrome Profile 2），MUST NOT 用 `open` 命令或默认 profile 打开。
> 本文件是账号对应关系的**唯一来源**，新增/更换账号 MUST 先改这里。

## 一、本机账号对照

本机 Chrome 登录了 4 个 Google 账号，ego 导入时按固定顺序映射：

| Chrome profile | Google 账号 | 显示名 | ego Profile | 本项目用途 |
|---|---|---|---|---|
| Default | `zhaoq0607@gmail.com` | 0103 zhaoq | **5** | 与本项目无关 |
| Profile 1 | `zhaocoder550@gmail.com` | coder zhao | **6** | 与本项目无关 |
| **Profile 2** | **`zhaoq8278@gmail.com`** | 赵强 | **7** | **GSC 主账号**（全部 GSC 属性，2026-12-02：107 个）+ 反馈邮箱 |
| Profile 3 | `zhaoq6161@gmail.com` | zhao qiang | **8** | 与本项目无关 |

来源：`~/Library/Application Support/Google/Chrome/Local State` 的 `profile.info_cache`（账号邮箱）+ Chrome→ego 的 profile 导入顺序（2026-11-29 实测，见相关记忆）。
邮箱属于本人隐私，只在本文件内用于区分账号，MUST NOT 写进任何对外产物。

## 二、GSC 操作规则

1. **数据读取与 sitemap 提交走 API，不开浏览器**：
   - 读数据 / 对账：`node scripts/gsc-auth.mjs --status`
   - 提交 sitemap：`node scripts/gsc-submit-sitemaps.mjs [--site <域名>]`
   - 判定「属性是否已建」只认 `--status` 的逐站对账，MUST NOT 用「验证文件已部署」当依据
     （`public/google*.html` 是 85 站同一份文件）。
2. **必须在浏览器里做的事**（新建属性、验证、Search Console UI 排查）→ MUST 用
   **ego-browser** 并指定 **`profileId = 7`**；MUST NOT 用 `open <url>` / 默认浏览器，
   那会落进别的账号（2026-12-02 就是这么串号的）。
3. **重新授权 GSC OAuth 时**：`node scripts/gsc-auth.mjs` 会打印授权 URL 并在本地 8765 等回调。
   MUST 把这行 URL 拿到 **ego Profile 7** 里打开、确认右上角是 `zhaoq8278`，再点允许；
   MUST NOT 直接执行脚本让它 `open` 默认浏览器。
4. 授权完 MUST 跑 `node scripts/gsc-auth.mjs --status`，**属性数应与台账 `GSC=是` 行数一致（2026-12-02：107 个属性 / 95 行全对上）**；是 0 就是串号，
   当场重做，不要继续跑提交脚本（它会静默 skip 每个站）。
5. 新增站点：属性建在 `zhaoq8278` 名下；验证文件从在运营站复制（`public/google12f8715471cef7b7.html`），
   部署后属性验证会立即通过；sitemap 由定时轮自动提交，无需人工。
   **前提：站点必须先部署上线**——文件在本地仓库但线上 404 时，GSC 验证一定失败（2026-12-04 monomoonwiki / raymanlegendsretoldwiki 就是这样）。
6. **建属性的标准流程（2026-12-04 实测可用）**：ego-browser `profileId="Profile 7"` →
   `https://search.google.com/search-console/welcome` → 「添加网站」→ 选「网址前缀」→
   填 `https://{site}.vercel.app/` → 焦点在输入框按 Enter（页面有两个「继续」按钮，按 Enter 最稳）→
   出现「已自动完成所有权验证（HTML 文件）」→ 完成。两个站依次做，之后跑
   `node scripts/gsc-submit-sitemaps.mjs --site <域名>` 提交 sitemap，再用 `gsc-auth --status` 复核属性数与台账行数。

## 三、事故记录（2026-12-02）

- 12-02 07:18 有人重跑了 `gsc-auth`，`open` 打开的是默认浏览器里的**另一个账号**；
  token 文件被覆盖（230B → 254B，sha 变了），凭证本身有效、不报错，但 `/sites` 返回 **0 个属性**。
- 后果：`gsc-submit-sitemaps.mjs` 对每个站都输出「GSC 里没有这个属性」并 skip；
  周报 GSC 段全部为空；`legendofdefenderswiki` 的 sitemap 因此没能自动提交（本人手工补提交）。
- 教训：GSC 只看「账号对不对」，不报错；**0 属性 = 串号**，不是站点没了、不是 GSC 挂了。
