# Ayush Kasera Portfolio

A responsive, single-page developer portfolio preserving a minimalist dark visual identity while presenting personal projects, freelance experience, resume access, social profiles and contact options.

## Release

- Version: v1.2.0
- Status: stable
- Architecture: React + Vite with JavaScript

The planned Next.js and TypeScript migration has been cancelled. The project remains on its existing React, JavaScript, Vite, external CSS and Oxlint stack.

## Stack

- React
- JavaScript (JSX)
- Vite
- External CSS stylesheets
- Native CSS animations
- Lucide React and lightweight custom SVG icons
- Oxlint
- Vercel Web Analytics and Speed Insights

Tailwind CSS, CSS-in-JS, animation libraries, state libraries, component libraries, databases and custom backend APIs are excluded.

## Application

- Client-rendered application root in `src/main.jsx`
- Page composition in `src/App.jsx`
- External CSS in `src/styles/`
- Centralized data in `src/data/portfolio.js`
- Reusable profile, resume, project, freelance, social, contact and footer components
- Google Docs resume link
- Contact email copy interaction
- Permanent dark, 640px-centered layout

## Section order

1. Profile and introduction with availability indicator
2. Resume
3. Personal projects
4. Freelance experience
5. Work experience
6. Technical skills
7. Education
8. Currently building
9. Contact and social links
10. Footer with last updated date

Personal projects and freelance projects remain in separate sections. New sections render only when their data is present.

## Profile content

- Availability: "Open to opportunities" (visibility and text configurable in `src/data/portfolio.js`)
- Skills grouped by Frontend, Backend, Databases, AI & LLM, Testing, Developer Tools and AI-assisted Development
- Education: B.Tech in Computer Science and Engineering, Dr. A.P.J. Abdul Kalam Technical University, Lucknow, 2026
- Currently building: ChatPersona and Countdown to Secret Wars
- Work experience: Web Developer Intern at InternCircle, Nov 2026 – Dec 2026
- Footer: static last updated date stored in `src/data/portfolio.js`

## Freelance Experience

FlyingAVA is presented with:

- Client industry: Engineering & Technology
- Description: A performance-focused corporate website built with Next.js, featuring five responsive pages and comprehensive SEO infrastructure.
- Stack: Next.js, TypeScript, React, GitHub Actions
- Status: Delivered and maintaining
- Live website: https://www.flyingava.com
- Repository: private; no repository link is stored or rendered

## Scripts

```bash
npm run dev      # start the Vite development server
npm run lint     # run Oxlint
npm run build    # create a production build
npm run preview  # preview the production build
```

## Documentation

- [PRD.md](./PRD.md) - product scope and requirements
- [DESIGN.md](./DESIGN.md) - visual and interaction specification
- [ARCHITECTURE.md](./ARCHITECTURE.md) - application architecture and conventions
- [AGENTS.md](./AGENTS.md) - repository-wide implementation guidance
