<!-- generated from .engineering/state.json (revision 15) -->

# Handoff: personal-portfolio

Read this, then **verify against GitHub** (branch head, open PRs, CI) before continuing. Nothing below is independently verified.

- Checkpoint: revision 15, `handoff-refresh-2026-12-28`, 2026-12-28T16:14:09Z by Claude Code (claude-opus-5-5)
- Written by: a local edit that the agent then pushed; confirm the branch head matches
- Uncommitted work outside this checkpoint: **none**

## Continue with

Trust GitHub over this file. Context docs: docs/PRODUCT.md, docs/DESIGN.md, docs/SECURITY.md (threat model), .claude/skills/verify/SKILL.md. Protect main ruleset is active (checked 2026-12-28). Release approval and DNS stay with Joshua Small.

## Unfinished

- Owner: DMARC record for onesmall.company and the www decision (DNS, ROADMAP S1 and O3)
- Owner: confirm the Resend key only sends for onesmall.company (O4)
- Owner: Vercel Deployment Checks so production waits for CI gate (docs/ci/README.md)
- Owner: resume PDF for profile.resumeUrl, if wanted
- ROADMAP Q3: five consecutive clean weekly runs still to observe

## Blockers

_none recorded_

## Decisions

- [agent] Rate limiting is in-memory per function instance (no paid or new service); global limit tracked as ROADMAP R1
- [human] Git history is not rewritten to remove the personal email from old .env.example commits (Joshua Small, project thread "Close portfolio release", 2026-11-02 19:06 UTC (accepted as a known limit))
- [agent] Optional work goes to ROADMAP.md; release gates only in docs/release/ACCEPTANCE.md
- [agent] PR #29 was merged by the owner while consolidation was in progress; #28 merged main and carries the rest; #29's docs/RELEASE.md replaced by docs/release/2026-11-portfolio-release.md
- [human] Joshua Small approved the privacy note, accepted the three known limits and approved release 1.0 (Project thread "Close portfolio release", message of 2026-11-02 19:06 UTC; docs/release/ACCEPTANCE.md section 5 at 829ffc8)
- [agent] One aggregate CI gate job is the only check to require; docs-only PRs skip build and browser jobs and the gate validates that skip
- [agent] WebKit tests against the local http server strip HSTS and the CSP upgrade-insecure-requests directive in the test harness only; deployed headers are checked by production verification
- [agent] Chromium CI job skips install-deps' optional fallback-font packages when a real Chromium launch already works; full install-deps runs otherwise (documented exception in docs/ci/README.md)
- [agent] Browser-running jobs pinned to ubuntu-24.04 (Playwright-supported); ubuntu-latest 26.04 apt mirror stalled browser package installs
- [agent] Professional experience counts completed years with completeYearsSince. The homepage stays prerendered; the existing daily revalidate (86400s) regenerates the server-rendered count. The browser does not recompute it.
- [agent] Chromium, Firefox and WebKit jobs skip the optional apt fallback fonts. A browser that already launches does not run apt. Otherwise libraries are installed from archive.ubuntu.com, and full install-deps remains if launch still fails.
- [agent] Firefox tests resolve a set aria-labelledby without the native reflected getter. Playwright 1.65 Firefox build 1572 crashes when that property is read from both worlds. Axe rules are unchanged.

## Constraints

- No redesign or new product features in this release
- No paid services, billing changes, tracking, or history rewrites
- Production DNS changes (DMARC) need owner approval
- Release approval belongs to Joshua Small

## Unresolved decisions

- DMARC and www decision (owner DNS)
- Vercel Deployment Checks on or off (owner, dashboard only)
