# Threat model: Joshua Small's developer portfolio

What this project protects, from whom, and how. Agents use it to calibrate security work: keep every control listed here, and do not add friction for threats marked accepted or out of scope. Vulnerability reporting: see the root [`SECURITY.md`](../SECURITY.md).

## System summary

- Next.js App Router site on Vercel Hobby (project `joshsmall-portfolio`) at https://onesmall.company. Pages are statically prerendered and regenerated daily; `joshsmall-portfolio.vercel.app` redirects to the custom domain.
- One dynamic route, `POST /api/contact` (`src/app/api/contact/route.ts`), sends a plain-text email through the Resend SDK. Nothing is stored; there is no database and no login.
- Security headers for every response come from `src/lib/security-headers.ts` through `next.config.ts`.
- GitHub Actions run CI, CodeQL, weekly deep checks and read-only production verification. No LLM or AI service is called at runtime.

## Assets

| Asset | Why it matters |
| --- | --- |
| `RESEND_API_KEY` and the inbox address | Sending mail as the domain; the owner's private email |
| Visitor messages in transit | Visitors' personal data |
| Integrity of the deployed site | It represents the owner to employers; injected script would reach every visitor |
| `onesmall.company` domain reputation | Spoofed or spammy mail hurts deliverability |
| Repo, workflows and lockfile | Path to production through CI and Vercel |
| Resend free quota (100/day) | Spam could block real messages |

## Actors

- Anonymous visitor or bot: the static site and `POST /api/contact`.
- Another website trying to post to the form from a visitor's browser.
- Compromised npm package or GitHub Action.
- Pull request author (public repo): code runs in CI with no deployment secrets.

## Entry points and trust boundaries

- `POST /api/contact`: headers (`Origin`, `Host`, `Content-Type`, `Content-Length`, `X-Forwarded-For`) and a JSON body.
- Build-time content in `src/content/` (trusted, reviewed through PRs).
- Workflow triggers: `pull_request`, `push`, `merge_group`, `deployment_status`, `schedule`, `workflow_dispatch`.

## Threats and controls

| Threat | Control | Enforced in | Status |
| --- | --- | --- | --- |
| Cross-site posts from a visitor's browser | When `Origin` is present it must match `Host` | `src/lib/contact-guard.ts`, `src/lib/contact-guard.test.ts` | in place |
| Oversized, chunked or malformed bodies | JSON content type required (415); declared and streamed size capped at 16 KB (413); non-object JSON refused (400) | `src/lib/contact-guard.ts`, `src/lib/contact.ts`, `src/app/api/contact/route.ts` | in place |
| Field tampering | Strings only, trimmed, length-limited; email pattern; shared client and server rules | `src/lib/contact.ts`, `src/lib/contact.test.ts` | in place |
| Email header injection | Control characters in the name become spaces before it reaches the subject; plain-text body; reply-to only after validation | `src/lib/contact.ts`, `src/app/api/contact/route.ts` | in place |
| Contact spam and quota exhaustion | Honeypot with fake success; 5 sends per client per 10 minutes, counted only for valid messages | `src/lib/contact-guard.ts`, `src/app/api/contact/route.ts` | partial (per instance; accepted, ROADMAP R1) |
| Slow provider tying up the function | 10 s timeout with abort; generic 502 | `src/lib/contact-guard.ts` | in place |
| Personal data in logs | Logs carry only error names and flags, never name, email, message or address | `src/app/api/contact/route.ts` | in place |
| Cached contact responses | `Cache-Control: no-store` on every answer | `src/app/api/contact/route.ts` | in place |
| Messages or key redirected by a stray base URL | The Resend SDK honors `RESEND_BASE_URL`; tests use it for a local stand-in; documented as never set in Vercel | `docs/ci/README.md`, `playwright.config.ts` | partial (documented, not enforced in code) |
| XSS and script injection | React escaping; CSP `default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`; no third-party origins | `src/lib/security-headers.ts`, `src/lib/security-headers.test.ts` | partial (`script-src` keeps `'unsafe-inline'`; accepted) |
| Clickjacking | `frame-ancestors 'none'` and `X-Frame-Options: DENY` | `src/lib/security-headers.ts` | in place |
| Downgrade and unwanted features | HSTS two years; `upgrade-insecure-requests`; `Permissions-Policy` denies camera, microphone, geolocation, topics; no `X-Powered-By` | `src/lib/security-headers.ts`, `next.config.ts` | in place |
| Non-production hosts indexed | `robots` blocks non-production hosts | `src/lib/robots-policy.ts`, `src/app/robots.ts` | in place |
| Previews exposed | Vercel Authentication on all deployments except custom domains; mail secrets are Production only | Vercel project settings (`docs/release/2026-11-portfolio-release.md`) | in place (owner setting) |
| Workflow injection or token abuse | Actions pinned to SHAs; `permissions: {}` at top with per-job grants; only CodeQL writes security events and only the failure-issue job writes issues; actionlint, zizmor | `.github/workflows/*.yml` | in place |
| Vulnerable or malicious dependencies | `npm ci` from the lockfile; `npm audit --omit=dev --audit-level=moderate` and `--audit-level=high`; Dependabot weekly with 7-day cooldown; CodeQL | `.github/workflows/ci.yml`, `.github/dependabot.yml`, `.github/workflows/codeql.yml` | in place |
| Secrets committed | gitleaks over the full history | `.github/workflows/ci.yml` (security job) | in place |
| Unreviewed changes reaching production | "Protect main" ruleset requires **CI gate**; a production job reports protection status | `.github/rulesets/main.json`, `scripts/check-protection.mjs` | in place |
| Domain spoofing in email | SPF and DKIM pass; DMARC not yet published | DNS (ROADMAP S1) | planned |

## Secrets and configuration

- Vercel environment variables: `RESEND_API_KEY` and `CONTACT_TO_EMAIL` (Production, sensitive), `CONTACT_FROM_EMAIL` (Production and Preview). Vercel supplies `VERCEL_GIT_COMMIT_SHA`. Names in `.env.example`; values never in the repo. `RESEND_BASE_URL` must never be set in Vercel.
- GitHub Actions uses only the built-in `GITHUB_TOKEN`; no repository secrets.
- Local and test only: `.env.local`, `BUILD_COMMIT_SHA`, `E2E_PORT`, `MOCK_RESEND_PORT`, `EXPECT_SHA`, `COMMIT_WAIT_MS`, `FULL_MATRIX`. Tests use a synthetic Resend key and a local stand-in (`e2e/support/mock-resend.mjs`).

## Accepted risks

Owner decision 2026-11-02 (`docs/release/ACCEPTANCE.md`), unless noted:

- Rate limiting is per function instance, so a distributed flood could reach Resend's daily cap. Review with ROADMAP R1.
- Older personal details remain in git history; history is not rewritten.
- `script-src 'unsafe-inline'` keeps the home page static; everything else is `'self'` only. Review with ROADMAP S2.
- HSTS has no `includeSubDomains` or preload until every `*.onesmall.company` app is HTTPS-only (ROADMAP S3).

## Out of scope

- Volumetric denial of service (Vercel platform protections only, free tier).
- Compromise of Vercel, Resend, GitHub or the domain registrar, or of the owner's accounts and devices.
- Proof of inbox delivery (the API reports what Resend accepted).

## Guidance for agents

- Free to change without extra review: copy in `src/content/`, components and styles, case studies, tests, docs, SEO metadata.
- Never weaken: the contact guards (Origin, content type, size caps, validation, control-character stripping, honeypot, rate limit, timeout), `no-store` on the API, log redaction, the headers in `src/lib/security-headers.ts`, `poweredByHeader: false`, the robots policy for non-production hosts, workflow pinning and permissions, audit, gitleaks and CodeQL jobs, the **CI gate**. Do not add analytics, third-party scripts or new origins to the CSP without the owner's decision.

## Review log

- 2026-12-26: first version, written from the code at 6d1cb8a.
