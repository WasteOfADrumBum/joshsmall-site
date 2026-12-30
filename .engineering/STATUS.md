<!-- generated from .engineering/state.json (revision 18); edit state.json through a checkpoint, not this file -->

# personal-portfolio: development status

All values are **agent-reported**, not independently verified. Check GitHub before relying on them.

- Milestone: Portfolio 1.0 released and owner-approved; maintenance
- Active task: none recorded
- Branch: `claude/prevention`
- Recorded commit: `63eb199` on `claude/prevention`
- Last checkpoint: 2026-12-30T18:14:05Z by Claude Code (Claude Duet)

## Next action

Merge the Dependabot PRs once CI gate is green. Otherwise maintenance only: no redesign without Joshua Small.

## Completed

- PR #55 (production and weekly workflow fixes) merged 2026-11-19; issue #54 closed
- Dec 2026 audit PRs #66 to #70, #72, #73 merged (404 page, smaller sprite, SECURITY.md, docs sync, checkpoint freshness check)
- PR #76 (2026-12-22): axe settle wait fixed after the Motion 15 upgrade (weekly WebKit flake)
- PR #77 (2026-12-26): product, design and threat model docs plus a verify skill
- PR #82 (2026-12-28): AI provenance adopted: agents sign commits (AI-Agent trailers), fill the PR Provenance section and append .engineering/PROVENANCE.md; advisory Provenance check added
- PR #83 (2026-12-30): semver 6.3.2 in the lockfile (GHSA-rfgr-cjwv-66j6, dev-only via eslint-config-next)
- PR #84 (2026-12-30): Dependabot auto-merge for non-major updates once required checks pass (One Small Engineering docs/pr-watch.md)

## In progress

- Dependabot PRs #78 (actions) and #79 (minor and patch) open

## Tests (agent-reported)

- `npm audit && npm run lint && npm test`: pass, 2026-12-30T02:11:03Z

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
