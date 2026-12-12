# Product Requirements Document

## 1. Project Overview

**Project Name:** Personal Developer Portfolio

**Version:** 1.2.0

**Product Type:** Single-page developer portfolio

Maintain the existing React, JavaScript and Vite portfolio. The planned Next.js and TypeScript migration is cancelled. Preserve the production domain, visual identity, content, functionality, responsive behavior and performance.

Version 1.1.0 added a dedicated Freelance Experience section featuring FlyingAVA. Version 1.2.0 adds an availability indicator, work experience, technical skills, education, currently building entries and a static last updated date.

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
- Availability indicator below the title with a static green dot
- Availability visibility and text configurable in `src/data/portfolio.js`
- No continuous animation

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

### 4.5 Work Experience

Expose work experience in a dedicated section with role, organization, period and type. Support additional entries and render nothing when empty. Do not invent responsibilities, achievements, company URLs or technologies.

### 4.6 Technical Skills

Show compact grouped technology tags in these categories:

- Frontend: HTML, CSS, JavaScript, TypeScript, React, Next.js
- Backend: Python, Django, Django REST Framework
- Databases: MySQL, PostgreSQL, SQLite, ChromaDB
- AI & LLM: Ollama, Embeddings, Semantic Search
- Testing: Django Testing, Vitest
- Developer Tools: Git, GitHub, Vite, Vercel, Postman
- AI-assisted Development: OpenCode, GitHub Copilot

Do not include FastAPI or Playwright. Do not add percentages, proficiency bars or external technology logos.

### 4.7 Education

- Degree: Bachelor of Technology (B.Tech)
- Major: Computer Science and Engineering
- University: Dr. A.P.J. Abdul Kalam Technical University, Lucknow
- Graduation year: 2026

Do not invent academic dates, grades or achievements. Render nothing when empty.

### 4.8 Currently Building

- ChatPersona: status "In development", description "AI-powered conversational personas using semantic retrieval and persistent memory."
- Countdown to Secret Wars: status "Preparing for launch", description "A cinematic countdown website for Avengers: Secret Wars."

Statuses are manually configurable in `src/data/portfolio.js`. Render nothing when empty.

### 4.9 Social Links

Preserve GitHub, X and LinkedIn links and accessible external-link behavior.

### 4.10 Contact

- Preserve the professional email link.
- Preserve copy-to-clipboard behavior.
- Provide success and failure status feedback.
- Keep clipboard access browser-only and do not require a backend.

### 4.11 Footer

Preserve the concise footer content and placement. Add a subtle last updated date stored as an ISO date string in `src/data/portfolio.js` and displayed in a readable format. Do not display the current date dynamically on each visit.

## 5. Section Order

The exact page order is:

1. Profile with availability indicator
2. Resume
3. Personal projects
4. Freelance experience
5. Work experience
6. Technical skills
7. Education
8. Currently building
9. Contact and social links
10. Footer with last updated date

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

Version 1.2.0 is complete when:

- `npm run lint` passes.
- `npm run build` passes.
- `git diff --check` reports no issues.
- Existing content and links remain available.
- Personal and freelance sections are separate and correctly ordered.
- FlyingAVA and all approved fields render correctly.
- Private repository links never render or appear in source data.
- The freelance section is hidden when empty.
- No new routes or redesign are introduced.
- Profile availability, work experience, skills, education, currently building and footer date render correctly.
- New sections are hidden when their data is empty.
- Vercel analytics remain integrated once.
- Accessibility and responsive behavior are preserved.
