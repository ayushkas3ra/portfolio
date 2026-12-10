# Ayush Kasera Portfolio

A responsive, single-page developer portfolio preserving a minimalist dark visual identity while presenting personal projects, freelance experience, resume access, social profiles and contact options.

## Current planning state

- Repository branch: `docs/plan-portfolio-v2`
- Release target: Portfolio v2.0.0
- Migration target: Next.js App Router, strict TypeScript and automated testing
- Migration implementation: not started; this repository is in planning/documentation phase

## Approved stack

- Next.js App Router
- React
- TypeScript with strict mode
- External CSS stylesheets
- Lucide React
- Vitest and React Testing Library
- Playwright
- ESLint and Prettier
- GitHub Actions
- Vercel Web Analytics
- Vercel Speed Insights

Tailwind CSS, CSS-in-JS, animation libraries, Redux, Zustand, component libraries, databases and custom backend APIs are excluded.

## Current application

The existing production application is a single-page React and Vite application:

- Client-rendered application root
- External CSS in `src/styles/`
- Centralized content in `src/data/portfolio.js`
- Reusable profile, resume, project, social, contact and footer components
- Lucide React and lightweight custom SVG icons
- Vercel Web Analytics and Speed Insights
- Google Docs resume link
- Contact email copy interaction
- Permanent dark, 640px-centered layout

## Section order

1. Profile and introduction
2. Resume
3. Personal projects
4. Freelance experience
5. Contact and social links
6. Footer

Personal projects and freelance projects must remain in separate sections.

## Freelance Experience

The migration plan introduces a dedicated Freelance Experience section for FlyingAVA:

- Client industry: Engineering & Technology
- Stack: Next.js, TypeScript, React, GitHub Actions
- Status: Delivered and maintaining
- Live website: https://www.flyingava.com
- Repository: private; no repository link will be rendered

The section must support future freelance projects and must not render when no freelance projects exist. No private repository access or unapproved client assets are planned.

## Migration documentation

- [PRD.md](./PRD.md) - product scope and acceptance criteria
- [DESIGN.md](./DESIGN.md) - preserved visual and interaction specification
- [ARCHITECTURE.md](./ARCHITECTURE.md) - target architecture and migration details
- [MIGRATION_PLAN.md](./MIGRATION_PLAN.md) - implementation phases, risks and verification
- [AGENTS.md](./AGENTS.md) - concise repository-wide implementation guidance

## Node and dependency policy

Implementation should use one maintained Node.js LTS release consistently across local development, GitHub Actions and Vercel. Dependency versions will be selected as a mutually compatible stable set; the implementation will update the lockfile with `npm install` or `npm ci` and commit only the resulting reproducible dependency state.

## Planned validation

The implementation phase will require:

- ESLint
- Prettier verification
- Strict TypeScript checking
- Vitest unit tests
- React Testing Library component tests
- Next.js production build
- Playwright end-to-end tests
- Desktop and mobile visual and interaction verification

No implementation, dependency installation or generated migration code is part of the current planning task.
