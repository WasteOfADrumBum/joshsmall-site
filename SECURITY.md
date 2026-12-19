# Security policy

This is the source of [onesmall.company](https://onesmall.company), a personal portfolio site maintained by one person. Reports are welcome and read, but there is no security team, no on-call rota and no bug bounty.

## Reporting a vulnerability

Please report privately, not in a public issue or pull request:

1. Open [Report a vulnerability](https://github.com/WasteOfADrumBum/joshsmall-site/security/advisories/new) (GitHub's private advisory form). Only the maintainer can see what you send.
2. Say what is affected, how to reproduce it, and what an attacker could do with it.

The form works once private vulnerability reporting is turned on for this repository. If it is not available, open a public issue that says only that you have a security report and would like a private channel. Leave out every detail of the problem.

Please do not include personal data that is not yours, and do not test in ways that send real email, flood the contact form or degrade the live site for visitors.

## Scope

In scope:

- The website at https://onesmall.company and its pages.
- The contact API at `/api/contact` (input validation, rate limiting, origin checks, email header handling).
- This repository's code, configuration, security headers and GitHub Actions workflows.

Out of scope:

- The other `*.onesmall.company` apps, which live in their own repositories.
- Third-party services the site uses (Vercel, Resend, GitHub) except where this site's own configuration of them is at fault.
- Reports that need physical access, a compromised device, social engineering, or volumetric denial of service.
- Missing best-practice headers or settings with no demonstrated impact.

## Supported versions

Only the latest commit on `main`, which is what production serves, is supported. Older commits and preview deployments are not patched.

## What to expect

- Acknowledgement and a first assessment on a best-effort basis, usually within about 7 days.
- Fixes go out through the normal pull request and CI process. You are credited in the advisory if you would like to be.
- There is no bounty or payment for reports.
