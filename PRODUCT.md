# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and hiring companies looking for a frontend or engineering tech lead, for a
full-time role, part-time work or a fixed-scope project. They arrive from LinkedIn, a job
application or a referral, and want to judge quickly whether Bruno fits and how to reach him.

Secondary (not designed for first): engineers who read his writing.

## Product Purpose

camarneiro.com is Bruno Camarneiro's personal site: his professional profile and CV. Success is a
recruiter or company contacting him (email or LinkedIn) with a proposal.

## Positioning

Frontend engineering leader with a record of shipping and scaling production web applications for
international clients, working remotely across time zones. The positioning comes from
`src/data/cv.json` (title, summary, experience) and changes only when he changes the CV.

## Operating Context

- The CV is a single source of truth: `src/data/cv.json`, rendered at `/cv`, exported to PDF,
  Markdown and LinkedIn text by the scripts in `scripts/` (see `CV_SYSTEM.md`).
- The blog lives in `src/content/blog/`; the Writing section hides itself while there is no
  published post. Posts cross-post to DEV.to with a canonical URL back here (`CROSS_POSTING.md`).
- Astro, deployed to GitHub Pages on every push to `master`; Vercel builds previews for PRs.

## Capabilities and Constraints

- English only.
- Separate from Future Sketches (his company): the personal site does not link to or sell it.
- Undecided: a dedicated contact surface beyond the email and LinkedIn links already on the page.

## Brand Commitments

- Name: Bruno Camarneiro. Title as written in `cv.json`.
- No em dashes in copy (commit 8d328a2).
- Current clients appear anonymised as in `cv.json` (for example «Global sportswear brand (via
  PrimeIT)»): never name them.

## Evidence on Hand

- `src/data/cv.json`: experience, skills, education, projects, certifications, languages, and the
  metrics he wrote there (Lighthouse 30 to 90+, LCP 9.5s to 2.5s, 80% unit test coverage). These
  are his; do not add, round or restate others.
- No testimonials, case studies, client logos or press. Do not fabricate any.
- Blog: one draft (`hello-world.md`), nothing published.

## Product Principles

1. A recruiter understands who Bruno is and how to contact him within the first screen.
2. The CV is the evidence: every claim on the site traces back to `cv.json`.
3. Contact is always one step away (email, LinkedIn).
4. Nothing invented: no numbers, clients, or endorsements that he has not written.

## Accessibility & Inclusion

WCAG AA contrast is already enforced for body text and decorative ordinals (commits 30f347d,
80b109a); keep it. Lighthouse runs in CI on every PR (`.github/workflows/lighthouse.yml`).
