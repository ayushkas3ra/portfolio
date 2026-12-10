# Product Requirements Document

## 1. Project Overview

**Project Name:** Personal Developer Portfolio

**Version:** 2.0.0

**Product Type:** Single-page developer portfolio

Migrate the existing React, JavaScript and Vite portfolio to Next.js App Router and strict TypeScript while preserving the production domain, visual identity, content, functionality, responsive behavior and performance.

The migration also adds a dedicated Freelance Experience section featuring FlyingAVA.

## 2. Objectives

- Preserve all existing production content and personal projects.
- Preserve resume, social and contact functionality.
- Preserve the existing visual identity and 640px single-column design.
- Improve SEO, accessibility, performance and maintainability.
- Preserve Vercel Web Analytics and Speed Insights.
- Introduce strict TypeScript and automated quality gates.
- Present approved freelance work separately from personal projects.
- Keep the portfolio lightweight and statically prerenderable.

## 3. Target Audience

- Recruiters
- Software engineers
- Potential clients
- Professional collaborators
- Visitors from social media

## 4. Existing Requirements to Preserve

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

Personal projects must be centralized in typed portfolio data and continue to support:

- Unique identifier
- Name
- Description
- Technology stack
- Explicit status value: `completed`, `in-development` or `delivered-maintaining`
- Optional GitHub repository URL
- Optional live URL
- Explicit repository visibility: `public`, `private` or `none`

Descriptions are required when approved existing content provides them; do not invent missing descriptions. Render a repository link only when visibility is explicitly `public` and a public repository URL is present. Never store a private repository URL. Unavailable links must not be rendered. Existing personal project content must not be removed without explicit approval.

### 4.4 Freelance Experience

Add a dedicated Freelance Experience section below Personal Projects.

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
- Link only to the live website.
- Never render a GitHub repository link.
- Never store or access a private repository URL.
- Use a shared project model and card pattern where appropriate.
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

Social and contact may remain adjacent where existing styling permits.

## 6. Technology Requirements

Approved:

- Next.js App Router
- React
- Strict TypeScript
- External CSS
- Native CSS animations
- Lucide React
- ESLint
- Prettier
- Vitest
- React Testing Library
- Playwright
- GitHub Actions
- Vercel
- Vercel Web Analytics
- Vercel Speed Insights

Excluded:

- Tailwind CSS
- CSS-in-JS
- Motion or Framer Motion
- Redux
- Zustand
- Component libraries
- Databases
- Authentication
- Custom backend APIs
- Cloudflare-specific integration
- Static export as `output: "export"`

## 7. Rendering and SEO

- Use Server Components by default.
- Add Client Components only for browser-side interactivity.
- Prefer static prerendering.
- Use Next.js Metadata API.
- Preserve the production canonical URL and existing page metadata unless a future approved update changes it.
- Preserve the favicon and existing profile image.
- Add appropriate robots and sitemap configuration.
- Use semantic HTML and descriptive image alternative text.
- Preserve existing Open Graph and X metadata where technically applicable.

## 8. Accessibility and Responsive Behavior

- Mobile, tablet and desktop support
- No horizontal overflow
- Minimum 44px interactive targets
- Visible keyboard focus
- Semantic headings and navigation
- Accessible external-link labels
- Reduced-motion support
- Keyboard-operable contact copy action

## 9. Performance Baseline and Targets

Before migration, record numeric measurements for the current production Vite website. Compare the Next.js preview using the same Lighthouse version, device profile and network conditions. Record JavaScript and total page transfer sizes for both versions; compare these directly and investigate regressions. INP is measured only where field data is available.

Proposed targets:

- Lighthouse Performance: 95+
- Lighthouse Accessibility: 95+
- Lighthouse SEO: 95+
- Lighthouse Best Practices: 95+
- LCP: below 2.5 seconds
- CLS: below 0.1
- INP: below 200ms where field data is available
- TBT: below 200ms

## 10. Testing Requirements

### Unit and component tests

- Typed data validation
- Project categorization
- Optional link logic
- Private repository exclusion
- Personal and freelance rendering
- FlyingAVA content
- Empty category behavior
- Resume, social and contact behavior

### End-to-end tests

- Homepage load
- Section order
- FlyingAVA live-link destination
- No FlyingAVA repository link
- Resume and social destinations
- Copy-email behavior
- Desktop and mobile layouts
- Keyboard navigation
- Reduced motion
- Metadata
- Internal-link integrity
- Browser console errors

External client websites must not be required for CI availability.

## 11. Acceptance Criteria

The migration is complete when:

- Strict TypeScript production build passes.
- Existing content and links remain available.
- Personal and freelance sections are separate and correctly ordered.
- FlyingAVA and all approved fields render correctly.
- Private repository links never render.
- No new routes or redesign are introduced.
- Vercel analytics remain integrated once.
- Accessibility, metadata and responsive checks pass.
- Automated CI checks pass.
- Vercel preview and production deployments preserve the existing domain and DNS configuration.
