# Repository Guidance

## Approved stack and architecture

Use Next.js App Router, React, strict TypeScript, external CSS, native CSS animations, Lucide React, ESLint, Prettier, Vitest, React Testing Library, Playwright, GitHub Actions and Vercel. See [ARCHITECTURE.md](./ARCHITECTURE.md) and [PRD.md](./PRD.md) for the approved target structure and requirements.

Prefer static prerendering and Server Components; use Client Components only for browser-side interaction. Keep project data centralized and typed. Preserve the approved section order: Profile, Resume, Personal Projects, Freelance Experience, Contact/Social Links, Footer.

## Styling

Use external CSS stylesheets only. Preserve the current visual identity, responsive behavior and reduced-motion support. Do not add Tailwind, CSS-in-JS or animation libraries. See [DESIGN.md](./DESIGN.md).

## Testing and quality

Test user-visible behavior with Vitest, React Testing Library and Playwright. Before completion, run ESLint, Prettier verification, strict TypeScript checking, tests and a production build. CI must include the checks and performance comparisons defined in [MIGRATION_PLAN.md](./MIGRATION_PLAN.md).

## Client privacy

Show only FlyingAVA information explicitly approved in [PRD.md](./PRD.md). Never access its private repository, store or render its repository URL, or invent client details, metrics, testimonials, outcomes, responsibilities or assets.

## Git and approval boundaries

Keep migration changes reviewable and preserve the original Vite implementation in Git history. Do not rewrite history. Do not change production Vercel settings, domain or DNS, deploy, add routes, expand the approved technology stack, redesign the site or introduce unapproved content without explicit approval. Follow the Vercel preview and rollback procedure in [MIGRATION_PLAN.md](./MIGRATION_PLAN.md).
