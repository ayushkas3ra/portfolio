# Product Requirements Document

## 1. Project Overview

**Project Name:** Personal Developer Portfolio

**Version:** 1.1.0

**Product Type:** Single-page developer portfolio

Maintain the existing React, JavaScript and Vite portfolio. The planned Next.js and TypeScript migration is cancelled. Preserve the production domain, visual identity, content, functionality, responsive behavior and performance.

Version 1.1.0 adds a dedicated Freelance Experience section featuring FlyingAVA.

## 2. Objectives

- Preserve all existing production content and personal projects.
- Preserve resume, social and contact functionality.
- Preserve the existing visual identity and 640px single-column design.
- Preserve Vercel Web Analytics and Speed Insights.
- Present approved freelance work separately from personal projects.
- Keep the portfolio lightweight and maintainable on the existing stack.

## 3. Target Audience

- Recruiters
- Software engineers
- Potential clients
- Professional collaborators
- Visitors from social media

## 4. Requirements

### 4.1 Profile

- Optimized centered profile photograph
- Full name
- Professional title
- Short introduction
- English semantic page structure

### 4.2 Resume

- Prominent full-width resume action
- External Google Docs destination
- Opens in a new tab
- Accessible label and clear icon treatment

### 4.3 Personal Projects

Personal projects are centralized in `src/data/portfolio.js` and support:

- Name
- Description
- Technology stack
- Status
- Optional public repository URL
- Optional live URL

Descriptions are required when approved existing content provides them; do not invent missing descriptions. Render a repository link only when a public repository URL is present. Never store a private repository URL. Unavailable links must not be rendered. Existing personal project content must not be removed without explicit approval.

### 4.4 Freelance Experience

A dedicated Freelance Experience section appears immediately below Personal Projects.

FlyingAVA approved content:

- Project name: FlyingAVA
- Category: Freelance
- Client industry: Engineering & Technology
- Description: "A performance-focused corporate website built with Next.js, featuring five responsive pages and comprehensive SEO infrastructure."
- Technology stack: Next.js, TypeScript, React, GitHub Actions
- Status: Delivered and maintaining
- Live URL: https://www.flyingava.com
- Repository visibility: Private
- Repository URL: must not be stored

The section must:

- Render FlyingAVA using the approved information.
- Display industry, status and the live link.
- Link only to the live website.
- Never render a GitHub repository link.
- Never store or access a private repository URL.
- Reuse the shared project card pattern.
- Support additional freelance projects.
- Render no section when no freelance items exist.

Privacy restrictions:

- Do not access the private repository.
- Do not expose confidential client information.
- Do not invent metrics, testimonials, outcomes or responsibilities.
- Do not add client assets or screenshots without permission.

### 4.5 Social Links

Preserve GitHub, X and LinkedIn links and accessible external-link behavior.

### 4.6 Contact

- Preserve the professional email link.
- Preserve copy-to-clipboard behavior.
- Provide success and failure status feedback.
- Keep clipboard access browser-only and do not require a backend.

### 4.7 Footer

Preserve the concise footer content and placement.

## 5. Section Order

The exact page order is:

1. Profile and introduction
2. Resume
3. Personal projects
4. Freelance experience
5. Contact and social links
6. Footer

## 6. Technology Requirements

Approved:

- React
- JavaScript (JSX)
- Vite
- External CSS
- Native CSS animations
- Lucide React
- Oxlint
- Vercel
- Vercel Web Analytics
- Vercel Speed Insights

Excluded:

- Next.js
- TypeScript
- Tailwind CSS
- CSS-in-JS
- Motion or Framer Motion
- Redux
- Zustand
- Component libraries
- Databases
- Authentication
- Custom backend APIs

## 7. Accessibility and Responsive Behavior

- Mobile, tablet and desktop support
- No horizontal overflow
- Minimum 44px interactive targets
- Visible keyboard focus
- Semantic headings and navigation
- Accessible external-link labels
- Reduced-motion support
- Keyboard-operable contact copy action

## 8. Performance

Preserve the existing lightweight client-rendered build. Do not add dependencies or assets that regress page transfer size or runtime performance without explicit review.

## 9. Acceptance Criteria

Version 1.1.0 is complete when:

- `npm run lint` passes.
- `npm run build` passes.
- `git diff --check` reports no issues.
- Existing content and links remain available.
- Personal and freelance sections are separate and correctly ordered.
- FlyingAVA and all approved fields render correctly.
- Private repository links never render or appear in source data.
- The freelance section is hidden when empty.
- No new routes or redesign are introduced.
- Vercel analytics remain integrated once.
- Accessibility and responsive behavior are preserved.
