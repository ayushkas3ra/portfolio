# Portfolio v2.0.0 Migration Plan

## Goal and constraints

Migrate the current Vite/React/JavaScript portfolio to Next.js App Router and strict TypeScript, preserve the existing visual identity and functionality, and add FlyingAVA under a separate Freelance Experience section. Personal Projects must appear above Freelance Experience.

Use the approved stack and data model in [ARCHITECTURE.md](./ARCHITECTURE.md), product requirements in [PRD.md](./PRD.md), and design constraints in [DESIGN.md](./DESIGN.md). No redesign, extra routes, unapproved technologies, production setting changes or client disclosures.

## Milestones

### M0: Planning and documentation

- Approve the target architecture, typed project model, migration sequence and privacy requirements.
- Keep the planned directory structure centered on `src/app`, `src/components`, `src/data`, `src/types` and `src/styles`, plus tests and configuration.
- Keep this work documentation-only; do not install dependencies or implement the migration during planning.

### M1: Baseline verification

- Confirm the current Vite site, content, URLs, CSS behavior, analytics and existing Vercel deployment settings.
- Capture equivalent desktop and mobile screenshots.
- Record numeric current-site Lighthouse Performance, Accessibility, SEO and Best Practices scores, LCP, CLS and TBT; record INP when field data is available.
- Record JavaScript and total page transfer sizes.
- Use the same Lighthouse version, device profile and network conditions for later comparisons.

### M2: Next.js and TypeScript foundation

- Establish Next.js App Router under `src/app` and enable strict TypeScript.
- Add Next.js layout and homepage entry points, TypeScript configuration and approved lint/format/test configuration.
- Set up the approved target structure and preserve the existing public assets.
- Prefer static prerendering and Server Components; use Client Components only for browser-side behavior.
- Do not use static export.

### M3: Typed data, UI, CSS and FlyingAVA integration

- Move approved portfolio data to typed modules under `src/data` and shared types under `src/types`.
- Require descriptions where approved existing data provides them and use explicit project status values.
- Render a repository link only for projects explicitly marked public and carrying a public URL. Never store FlyingAVA's private repository URL.
- Convert existing UI components to typed components while preserving content and behavior.
- Keep Personal Projects above Freelance Experience. Add FlyingAVA to the dedicated freelance section with approved industry, description, technologies, status and live link only.
- Reuse the shared project card where appropriate; do not render an empty freelance section.
- Preserve the existing external CSS, breakpoints, visual identity and reduced-motion behavior.

### M4: SEO, assets, analytics and accessibility

- Move existing title, description, canonical, Open Graph and X metadata to the Next.js Metadata API; preserve the production domain and favicon.
- Add robots and sitemap support and preserve existing image alternative text.
- Preserve the WebP profile image and use Next.js image handling only if it does not regress layout or loading behavior.
- Integrate `Analytics` from `@vercel/analytics/next` and `SpeedInsights` from `@vercel/speed-insights/next` once in the application layout. Verify package compatibility with the selected Next.js and React versions before implementation.
- Verify semantics, focus visibility, keyboard navigation, 44px targets, color contrast and reduced motion.

### M5: Automated testing and code quality

- Add Vitest, React Testing Library and Playwright.
- Cover typed data, categories/statuses, public-only repository links, FlyingAVA content, empty categories, resume/social links and contact behavior.
- Cover homepage content, Personal Projects before Freelance Experience, FlyingAVA live URL and repository exclusion, metadata, keyboard navigation, desktop/mobile layout, internal links and console errors.
- Keep CI independent of availability of external websites.
- Run ESLint, Prettier verification, strict TypeScript checks, unit/component tests, Playwright and a production build.
- Meet proposed targets: Lighthouse Performance, Accessibility, SEO and Best Practices 95+; LCP below 2.5s; CLS below 0.1; INP below 200ms where field data is available; TBT below 200ms. Compare JavaScript and total page transfer sizes against M1.

### M6: GitHub Actions and Vercel preview

- Add GitHub Actions for `npm ci`, ESLint, Prettier verification, TypeScript checks, Vitest/React Testing Library, Next.js production build and Playwright.
- Use the same maintained Node.js LTS release for local development, CI and Vercel. Select stable mutually compatible dependency versions only after verifying peer and framework compatibility.
- Preserve the existing Vercel project, domain and GoDaddy DNS.
- On the migration branch, change the Vercel Framework Preset from Vite to Next.js. Use `npm run build` (running `next build`) and remove the Vite `dist` output override; allow Vercel to manage Next.js output. Review Root Directory, Install Command, Development Command and all overrides rather than carrying Vite-specific settings forward.
- Verify preview deployments on the existing project without promoting to production.
- Record the old Vite project settings before changing them. If preview fails, restore the previous Vite preset and build/output overrides and redeploy the unchanged Vite revision; do not change domain or DNS.
- After content, visual and functional parity has been verified, remove obsolete Vite and Oxlint configuration, dependencies, scripts and Vite-specific files from the migration branch before final production release. Remove superseded JavaScript application sources only after their TypeScript equivalents pass verification. Preserve the original implementation through Git history.

### M7: Production verification and release

- Confirm all quality gates, section order, privacy requirements and performance comparisons pass on the preview.
- Promote through the existing Vercel project and verify the production domain, metadata, analytics, assets, responsive layout and core links.
- Confirm production DNS remains unchanged.
- If production verification fails, roll back to the prior Vercel deployment and restore the recorded Vite project settings as needed; do not rewrite Git history.
- Release Portfolio v2.0.0 only after production verification. Version and dependency lockfile changes belong to implementation, not this planning document.

## Git workflow

Develop the migration on its migration branch, keep changes reviewable, and run required checks before merge or production promotion. Do not rewrite or discard the original Vite history. Do not commit, push or deploy as part of this planning document.
