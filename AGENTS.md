# Repository Guidance

## Approved stack and architecture

Use React, JavaScript (JSX), Vite, external CSS, native CSS animations, Lucide React and Oxlint. See [ARCHITECTURE.md](./ARCHITECTURE.md) and [PRD.md](./PRD.md) for the approved structure and requirements. The Next.js and TypeScript migration is cancelled; do not reintroduce it.

Keep the single-page application composed in `src/App.jsx`. Keep content centralized in `src/data/portfolio.js`. Preserve the approved section order: Profile (with availability indicator), Resume, Personal Projects, Freelance Experience, Work Experience, Technical Skills, Education, Currently Building, Contact/Social Links, Footer. Hide new sections when their data is empty.

## Styling

Use external CSS stylesheets only. Preserve the current visual identity, responsive behavior and reduced-motion support. Do not add Tailwind, CSS-in-JS, animation libraries or state libraries. See [DESIGN.md](./DESIGN.md).

## Testing and quality

Before completion, run `npm run lint`, `npm run build` and `git diff --check`. Do not add test tooling, dependencies or CI changes without explicit approval.

## Client privacy

Show only FlyingAVA information explicitly approved in [PRD.md](./PRD.md). Never access its private repository, store or render its repository URL, or invent client details, metrics, testimonials, outcomes, responsibilities or assets.

## Git and approval boundaries

Keep changes reviewable and preserve existing content and functionality. Do not rewrite history. Do not change production Vercel settings, domain or DNS, deploy, add routes, expand the approved technology stack, redesign the site or introduce unapproved content without explicit approval. Do not commit, push, merge or deploy without approval.
