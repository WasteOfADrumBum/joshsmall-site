# Product principles: Joshua Small's developer portfolio

What this product is for and how to decide when goals compete. Agents read this before changing behavior, scope or copy.

## Purpose

- https://onesmall.company is the developer portfolio of Joshua M. Small, a full-stack TypeScript, React and Node.js engineer.
- Audience: hiring managers, recruiters and engineers evaluating him for remote roles. It shows his projects (TaskForge, OneSmallUI and others, with case studies at `/work/<slug>`), experience, skills, process, his stance on AI-assisted delivery, and the person behind the work.
- It is itself evidence: CI, accessibility tests and production checks back the claim of "rigorous validation of what AI ships" (README).
- A contact form (`/api/contact`) lets visitors reach him without exposing a personal email address.

## Principles

Ranked: when two conflict, the higher one wins.

1. **Truthful.** Every claim on the site and in the README must be true and checkable; no inflated titles, fake metrics or projects shown as live when they are not (`status` field in `src/content/site.ts`).
2. **Visitor privacy and no tracking.** No analytics or tracking scripts, no paid services or billing changes without the owner's decision (ROADMAP preamble). Logs never hold a visitor's name, email, message or address.
3. **Accessible to everyone.** WCAG 2.2 AA with screen reader support beats visual effects; motion stops under reduced motion.
4. **Fast and static.** The home page stays statically prerendered (`revalidate = 86400` in `src/app/page.tsx`); features that would force per-request rendering lose (ROADMAP S2).
5. **Content in one place.** All copy lives in `src/content/site.ts` and `src/content/case-studies.ts`; components render it through shared templates.
6. **Personality, kept light.** The chibi avatar, rotating headline and "human side" sections show who he is without getting in the way of the work.

## Scope

- In scope: one-page portfolio, case-study pages, custom 404, generated `sitemap.xml` and `robots.txt`, structured data, the contact form through Resend, production verification.
- Out of scope: blog or CMS, accounts, analytics or tracking, a database, storing messages, paid services, selling anything.

## Quality bar

- **CI gate** in `.github/workflows/ci.yml` passes (format, lint, typecheck, unit tests, `npm audit`, build, Chromium Playwright with axe, Firefox and WebKit `@cross` tests, actionlint, zizmor, gitleaks) and CodeQL is clean.
- `.github/workflows/production.yml` passes on production after merge.
- Content changes keep facts consistent with his resume and LinkedIn; README versions match `package.json`.

## Decisions already made

- Release 1.0 approved by Joshua Small on 2026-11-02 (`docs/release/ACCEPTANCE.md`), with three accepted limits: per-instance rate limiting, older personal details left in git history (not rewritten), and a dev-only toolchain advisory at the time.
- Next.js App Router on Vercel Hobby, Tailwind v4, Motion, Lucide, Resend; Node's built-in test runner for unit tests (no Jest or Vitest).
- `joshsmall-portfolio.vercel.app` permanently redirects to `onesmall.company` (`next.config.ts`).
- `script-src` keeps `'unsafe-inline'` so the home page can stay static (ROADMAP S2).
- "Protect main" ruleset requires **CI gate** (ROADMAP O1, done).

## Open questions

- DMARC record for `onesmall.company` (ROADMAP S1) and the `www` decision (O3): owner-only DNS and domain changes.
- Is the Resend key limited to sending for `onesmall.company` only (O4)?
- Is private vulnerability reporting turned on in the repo settings (ROADMAP audit table)?
- Is Vercel Deployment Checks on, so production waits for **CI gate** (`docs/ci/README.md`)?
- Add a resume PDF (`profile.resumeUrl` in `src/content/site.ts` is unset)?
