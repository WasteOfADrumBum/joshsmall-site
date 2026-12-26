---
name: verify
description: Verifies a change to Joshua Small's developer portfolio (format, lint, typecheck, unit tests, npm audit, Next.js build, Playwright and axe browser tests, manual keyboard and screen reader pass, Vercel preview and production verification); use after any code, content or config change and before opening or merging a pull request.
---

# Verify a change to Joshua Small's developer portfolio

Run the steps that apply to the change. Report each as passed, failed or not run (with the reason), quoting the command and its summary line. Never skip or weaken a check to get green. Details: `docs/ci/README.md`.

1. **Install:** `npm ci` (Node 24, matching CI's `NODE_VERSION` and the Vercel project).
2. **Static checks:** `npm run format:check` (tests, scripts, Playwright configs and workflows only), `npm run lint`, `npm run typecheck` (`next typegen && tsc --noEmit`).
3. **Tests:** `npm test` (Node's built-in test runner over `src/**/*.test.ts`). Add or update a test for changed behavior.
4. **Dependencies** (if `package.json` or the lockfile changed): `npm audit --omit=dev --audit-level=moderate` and `npm audit --audit-level=high`, as CI runs them.
5. **Build:** `npm run build`.
6. **UI and accessibility:** after the build, `npx playwright install chromium` if needed, then `npm run test:e2e` (Chromium against `next start`, with a local Resend stand-in; no real email). Specs in `e2e/`: `a11y.spec.ts` (axe with WCAG 2.2 AA tags, focus, reflow, text spacing, target size, reduced motion), `contact-ui.spec.ts`, `contact-api.spec.ts`, `journeys.spec.ts`, `perf-seo.spec.ts`, `firefox-aria.spec.ts`. Cross-browser `@cross` tests: `npm run test:e2e:cross` (Firefox and WebKit; `node scripts/install-browser-deps.mjs firefox webkit` installs them as CI does).
7. **Manual pass:** keyboard only through the changed flow (skip link first, Tab order, visible focus, mobile menu, contact errors and success), then a screen reader pass (NVDA, Narrator or VoiceOver) of the same flow. List either as not run if you could not do it; never claim it from axe alone.
8. **Workflows** (if `.github/workflows/` changed): actionlint, zizmor and gitleaks run in CI's security job; quote that job's result.
9. **Live deployment:** Vercel project `joshsmall-portfolio`. Each PR gets a Vercel preview behind Vercel Authentication (owner only). The required check is **CI gate** in `.github/workflows/ci.yml`; CodeQL runs in `codeql.yml`. After merge to `main`, Vercel deploys https://onesmall.company; watch `.github/workflows/production.yml` ("Production verification": waits until the site serves the merged commit via `X-Build-Commit`, then HTTP and browser checks; opens a failure issue). Locally: `npm run smoke` (add `EXPECT_SHA=<sha>` to wait for a commit) and `npm run test:prod`. Weekly: `.github/workflows/weekly.yml` (full Firefox and WebKit suite, outbound links, Lighthouse trend).

## Report format

```
1. Install: passed (`npm ci`: "added N packages")
2. Static checks: passed (`npm run lint`: no problems)
3. Tests: passed (`npm test`: "# pass N  # fail 0")
6. UI and accessibility: passed (`npm run test:e2e`: "N passed")
7. Manual pass: not run (no screen reader available)
9. Live deployment: passed (Production verification green for <sha>)
```
