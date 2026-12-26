# Design principles: Joshua Small's developer portfolio

How this product looks, reads and behaves. Agents read this before UI work.

## Principles

1. **Readable first.** Atkinson Hyperlegible body text, high-contrast dark palette, strong focus rings. Rules out low-contrast "aesthetic" grays and thin type.
2. **Warm gradient accents on a near-black canvas.** Amber to coral to violet, used for buttons and large headings only. Rules out gradients behind body text.
3. **Motion adds life, never blocks reading.** Reveal-on-scroll, a rotating headline word and the chasing avatar all stop under reduced motion.
4. **One template per content type.** Projects, side projects, skills and case studies render from data with the same components. Rules out one-off section layouts for a single entry.

## Visual language

- **Source of truth:** `src/app/globals.css`: CSS variables in `:root` (`--bg` #08080b, `--surface` #111116, `--fg` #f6f3ef, `--muted` #b5b0ba, `--line`, `--field-line` #706c7a for 3:1 field borders, `--accent` #ffb020, `--accent-2` #ff5e62, `--accent-3` #a855f7, `--ok`, `--danger`, `--grad-btn`, `--grad-text`) mapped into Tailwind v4 through `@theme inline`. Dark only (`color-scheme: dark`).
- **Type:** Atkinson Hyperlegible 400/700 (`--font-sans`) and Geist Mono (`--font-mono`), loaded with `next/font/google` in `src/app/layout.tsx`.
- **Icons:** `lucide-react`, plus custom marks in `src/components/Icons.tsx`.
- **Motion:** `motion` (Framer Motion successor) through `Reveal.tsx`, `RotatingWord.tsx`, `ScrollProgress.tsx`; the avatar sprite in `src/components/portrait/` loads only after page load and an idle callback.
- **Imagery:** `public/joshua-portrait.webp`, the avatar sprite sheet in `public/avatar/`, `public/og-image.png` (1200 x 630 share card).

## Components and patterns

| Need | Reuse |
| --- | --- |
| Section wrapper and heading | `Section.tsx` |
| Cards with pointer spotlight | `SpotlightCard.tsx` and `.spotlight` in `globals.css` |
| Scroll-in reveal | `Reveal.tsx` |
| Navigation and footer | `Nav.tsx` (mobile menu), `Footer.tsx` |
| Project and case-study cards | `Projects.tsx`, data in `src/content/site.ts`, pages in `src/app/work/[slug]/page.tsx` from `src/content/case-studies.ts` |
| Contact form | `Contact.tsx` with shared rules in `src/lib/contact.ts` |
| Avatar and portrait | `src/components/portrait/` (`PortraitStage`, `SpriteAvatar`, `ChibiCameo`, `useLookTracking`) |
| Dates for experience | `src/lib/dates.ts` |
| SEO | `src/lib/structured-data.ts`, `src/lib/robots-policy.ts`, `src/app/sitemap.ts`, `src/app/robots.ts` |

- Skip link is the first focus stop (`src/app/page.tsx`).
- Contact feedback: field errors, a failure message and a success message, each tested with axe; double submits are ignored.

## Content voice

- First person, direct, professional but human ("I build reliable software for the moments that matter.").
- Concrete over buzzwords: name the stack, the domain (emergency management software) and the result. Be honest about AI: it is a pair programmer and every change is validated by hand.
- No hype, no salesy calls to action, no em dashes.

## Accessibility bar

- WCAG 2.2 AA minimum, including screen reader support. This site sets no AAA bar (the AAA contrast claim in `src/content/site.ts` describes OneSmallUI, not this site). It does meet 2.4.11 (`scroll-padding-top`), 2.5.8 target size and 1.4.11 field borders.
- Automated (`e2e/a11y.spec.ts`, Chromium on every PR; `@cross` tests in Firefox and WebKit; full suite weekly in `weekly.yml`): axe with `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` on every section in light and dark system modes, the open mobile menu, reduced motion, contact states, case studies and the 404; landmarks and heading order; image alternatives; skip link; visible focus; 320 px reflow; text spacing; 200% text; 24 x 24 px targets. `e2e/firefox-aria.spec.ts` covers Firefox-specific ARIA.
- Manual: owner-reported screen reader, 200% zoom, reduced motion and gradient contrast checks on 2026-11-02 (`docs/release/ACCEPTANCE.md`). Repeat for changed flows.

## Non-goals

- A light theme or theme switcher.
- Autoplaying media, parallax that hides content, or animation that ignores reduced motion.
- Third-party embeds, fonts from other origins at runtime, or tracking pixels (the CSP allows only `'self'`).
