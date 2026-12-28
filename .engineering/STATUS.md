<!-- generated from .engineering/state.json (revision 16); edit state.json through a checkpoint, not this file -->

# personal-portfolio: development status

All values are **agent-reported**, not independently verified. Check GitHub before relying on them.

- Milestone: Portfolio 1.0 released and owner-approved; maintenance
- Active task: none recorded
- Branch: `main`
- Recorded commit: `6b8003c` on `main`
- Last checkpoint: 2026-12-28T17:36:37Z by Claude Code (Claude Duet)

## Next action

Merge the Dependabot PRs once CI gate is green. Otherwise maintenance only: no redesign without Joshua Small.

## Completed

- PR #55 (production and weekly workflow fixes) merged 2026-11-19; issue #54 closed
- Dec 2026 audit PRs #66 to #70, #72, #73 merged (404 page, smaller sprite, SECURITY.md, docs sync, checkpoint freshness check)
- PR #76 (2026-12-22): axe settle wait fixed after the Motion 15 upgrade (weekly WebKit flake)
- PR #77 (2026-12-26): product, design and threat model docs plus a verify skill
- PR #82 (2026-12-28): AI provenance adopted: agents sign commits (AI-Agent trailers), fill the PR Provenance section and append .engineering/PROVENANCE.md; advisory Provenance check added

## In progress

- Dependabot PRs #78 (actions) and #79 (minor and patch) open

## Tests (agent-reported)

- `GitHub CI ci.yml on main`: pass at `1435e75`, 2026-11-02T19:00:00Z
- `Production smoke check (production-smoke.yml)`: pass at `1435e75`, 2026-11-02T19:00:00Z
- `GitHub CI ci.yml on main`: pass at `829ffc8`, 2026-11-02T19:11:50Z
- `npm run typecheck && eslint src/components/Hero.tsx && npm test && npm run build`: pass at `26e0854`, 2026-11-03T22:50:00Z
- `Playwright scroll check at 390x844: toggle bottom vs intro top at scroll 0/300/500/700`: pass at `26e0854`, 2026-11-03T22:50:00Z
- `eslint src/components/Hero.tsx && npm run build; Playwright 390x844 pixel sample across hero bottom edge`: pass at `273ad8b`, 2026-11-03T23:00:00Z
- `npm test (67), lint, typecheck, CI=1 playwright test --project=chromium (61 passed, 1 skipped)`: pass at `7ecb257`, 2026-11-06T00:47:00Z
- `GitHub CI ci.yml on PR #34 head (Chromium job rerun after an apt stall)`: pass at `c29f096`, 2026-11-06T05:26:58Z
- `production.yml from deployment_status after merging PR #34 (8/8 HTTP checks, 6/6 browser checks)`: pass at `31724b1`, 2026-11-06T05:28:36Z
- `GitHub CI ci.yml push on main`: fail at `31724b1`, 2026-11-06T05:34:10Z
- `production.yml workflow_dispatch expect_sha=0x40 notify_dry_run=true (failure path and notify dry run)`: pass at `31724b1`, 2026-11-06T05:36:10Z
- `weekly.yml full suite by hand on main (Firefox and WebKit axe sweeps never settled on #human-side; contact flakes)`: fail at `31724b1`, 2026-11-06T05:41:37Z
- `weekly.yml on PR #40 after the Reveal fix (axe passes in Firefox and WebKit; Firefox fully green on 73ce25c)`: pass at `73ce25c`, 2026-11-06T06:14:20Z
- `weekly.yml on PR #40 head 848004f (one flaky contact test each in Firefox and WebKit, passed on retry; failOnFlakyTests…`: fail at `848004f`, 2026-11-06T06:30:00Z
- `GitHub CI ci.yml on PR #40 head 848004f (ubuntu-24.04 browser jobs)`: pass at `848004f`, 2026-11-06T06:30:00Z
- `local: npm test (67), eslint, tsc, format:check, CI=1 playwright test --project=chromium (61 passed, 1 skipped)`: pass at `8517ef2`, 2026-11-06T06:00:00Z
- `local on 168ef29: eslint, typecheck, node --test src/lib (67), next build; Playwright not run locally (browser not inst…`: pass, 2026-11-12T17:31:00Z
- `GitHub CI on PR #46 head 168ef29: CI gate, Chromium, Firefox and WebKit browser tests, CodeQL, checkpoint contract`: pass, 2026-11-12T17:36:00Z
- `production.yml on deployment_status for 1d5793b; agent also read X-Build-Commit and the section order from https://ones…`: pass at `1d5793b`, 2026-11-12T17:40:00Z
- `npm run lint && npm run typecheck && npm test (68) && npm run build; Playwright /#about on local next start`: pass at `3eaef02`, 2026-11-14T15:48:30Z
- `production.yml pull_request on the branch (install step a few seconds, then live-site browser checks)`: pass at `1925984`, 2026-11-18T23:33:16Z
- `weekly.yml pull_request on the branch (Firefox suite, WebKit suite, links, Lighthouse)`: pass at `1925984`, 2026-11-18T23:37:05Z
- `GitHub CI ci.yml on PR #55 head 1925984`: pass at `1925984`, 2026-11-18T23:35:49Z

## Unverified changes

- Owner-reported (Joshua Small, 2026-11-02): contact email arrives; reduced motion passes; gradient text passes in light and dark mode; Vercel and Resend on free plans; failure emails enabled
- Owner-reported (Joshua Small, 2026-11-02): screen-reader testing passes and 200% zoom passes; screen reader, browser and OS not stated
- None of the above is a hub verify:record pass; hub gates remain unverified until the verifier records them
- Live production headers present and no X-Powered-By (agent-read through the Vercel connector, 2026-11-02)
- Mobile hero overlap fix checked by the agent in headless Chromium at 390px only; not checked on a real phone
- Firefox and WebKit runs are only verified in GitHub Actions (no WebKit locally)
- Delivery of the production-check issue notification to the owner has not been verified end to end
- PR #46 layout was viewed by the agent on a local dev server at one desktop width only; no owner review of the new section order before merge (owner authorised autonomous merge with a backup branch, 2026-11-12)
- Professional-years figure was checked by the agent on a local production server at 1280px and 390px. GitHub CI on PR #48 and the Vercel preview were not part of that local check.
