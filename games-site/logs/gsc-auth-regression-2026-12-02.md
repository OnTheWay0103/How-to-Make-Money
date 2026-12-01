# GSC OAuth token regression — 2026-12-02 07:18 CST

## What happened
During the 2026-12-02 04:00 coordinator round, the operator ran `node scripts/gsc-auth.mjs --help` intending to read usage. `gsc-auth.mjs` does not implement `--help`; any arg other than `--check`/`--status` falls through to `runAuth()`, so it executed a real OAuth flow and wrote a new `~/.config/google/gsc-oauth.json` at 07:18.

The new token belongs to a Google account that can see **0 GSC properties** (`gsc-auth.mjs --status` → "授权账号能看到 0 个属性"). The prior token saw the project's ~94 properties and was used successfully earlier in the same round by `gsc-submit-sitemaps.mjs` ("检查 94｜提交 0｜已是最新 94｜失败 0", exit 0) — that run happened BEFORE the overwrite and is unaffected.

## Impact
- Today's sitemap submission: **unaffected** (ran before overwrite).
- Future GSC operations (`gsc-submit-sitemaps.mjs`, `gsc-pull.mjs`, `gsc-gaps.mjs`, `gsc-weak-pages.mjs`, `gsc-auth --status`) read `~/.config/google/gsc-oauth.json` via `scripts/lib/gsc.mjs` and will see 0 properties until re-authorized.
- No backup of the old refresh token exists (`find ~/.config ~/Library -name '*gsc-oauth*'` → only the current files).

## Fix (requires the account owner)
1. In the browser, sign in to the Google account that owns the ~94 GSC properties (the one used on 2026-12-01, when `--status` reconciled 94 rows).
2. Run `node scripts/gsc-auth.mjs` and complete the consent screen.
3. Confirm with `node scripts/gsc-auth.mjs --status` → should show ~94 properties.
4. Then `node scripts/gsc-submit-sitemaps.mjs` (will pick up legendofdefenderswiki once its property is created/verified).

## Prevention
- Do not pass arbitrary flags to `gsc-auth.mjs`; only `--check` and `--status` are safe.
- Candidate follow-up: make `gsc-auth.mjs` reject unknown args (exit 2) instead of falling through to `runAuth()`.
