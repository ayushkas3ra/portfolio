# Technical Architecture

## 1. Architecture Overview

The target architecture is a lightweight Next.js App Router application deployed through standard Vercel hosting. Portfolio content is statically prerendered where possible. Server Components are the default; browser interactivity is isolated to a Client Component only when required.

The application will not use static export, a database, CMS, backend API, authentication or server-side state.

## 2. Repository Inspection Findings

The existing application contains:

- Vite with React 19 and JavaScript entry points
- `src/App.jsx` composing profile, resume, projects, social links, contact and footer
- `src/main.jsx` mounting the React application
- Centralized data in `src/data/portfolio.js`
- External CSS in `src/styles/global.css` and `src/styles/components.css`
- Public WebP profile image and ICO favicon
- Lucide React dependencies and custom SVG brand icons
- Vercel Analytics and Speed Insights root integrations
- Oxlint configuration and script
- npm lockfile
- No existing test suite or CI workflow
- No environment variable usage or repository-specific agent instructions found

Migration risks include JavaScript-to-TypeScript boundary conversion, metadata migration from `index.html`, client interaction boundaries, SVG/icon portability, analytics duplication, responsive CSS preservation and ensuring that private project data cannot produce repository links.

## 3. Target Technology Stack

- Next.js App Router
- React
- Strict TypeScript
- External global or component-specific CSS
- Native CSS animations
- Lucide React
- ESLint
- Prettier
- Vitest
- React Testing Library
- Playwright
- GitHub Actions
- Vercel Web Analytics
- Vercel Speed Insights

## 4. Proposed Project Structure

Standardize the implementation around this structure:

```text
portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── Profile.tsx
│   │   ├── ResumeButton.tsx
│   │   ├── Projects.tsx
│   │   ├── FreelanceExperience.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── SocialLinks.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   └── portfolio.ts
│   ├── types/
│   │   └── portfolio.ts
│   └── styles/
│       └── components.css
├── public/
│   ├── profile-picture.webp
│   └── favicon.ico
├── tests/
│   ├── unit/
│   ├── components/
│   └── e2e/
├── .github/workflows/ci.yml
├── eslint.config.*
├── .prettierrc.*
├── next.config.ts
├── tsconfig.json
├── vitest.config.ts
├── playwright.config.ts
├── package.json
└── package-lock.json
```

Next.js App Router files live under `src/app`; shared components, typed data, types and external styles remain in their corresponding `src/` directories. Tests and configuration are explicit parts of the target structure. This is a migration proposal, not a current implementation state.

## 5. Component Architecture

- `Profile`: Server Component rendering identity and introduction.
- `ResumeButton`: Server Component for an external destination.
- `Projects`: Server Component rendering personal projects only.
- `FreelanceExperience`: Server Component that conditionally renders when freelance projects exist.
- `ProjectCard`: Shared card for personal and freelance project models.
- `SocialLinks`: Server Component rendering available social destinations.
- `Contact`: Client Component because copying to the clipboard uses browser APIs.
- `Footer`: Server Component.
- `layout.tsx`: Document shell, metadata and analytics.
- `page.tsx`: Server Component composing the page in approved section order.

The existing external CSS may be moved into the Next.js app stylesheet structure. CSS Modules are not required; external global/component CSS is the preferred initial approach because it minimizes migration risk and preserves the existing design system.

## 6. Typed Data Model

Centralize content in a typed portfolio module.

```ts
type ProjectCategory = 'personal' | 'freelance'
type ProjectStatus = 'completed' | 'in-development' | 'delivered-maintaining'
type RepositoryVisibility = 'public' | 'private' | 'none'

interface ProjectDetails {
  id: string
  name: string
  description: string
  category: ProjectCategory
  technologies: readonly string[]
  status: ProjectStatus
  clientIndustry?: string
  liveUrl?: string
}

type Project = ProjectDetails &
  (
    | { repositoryVisibility: 'public'; repositoryUrl: string }
    | { repositoryVisibility: 'private' | 'none'; repositoryUrl?: never }
  )
```

Rules:

- Every project has a stable unique ID.
- Descriptions are required for projects with approved existing descriptions; do not invent missing descriptions.
- Status is required and uses one of the explicit values above; render a user-facing label for each value.
- Personal projects and freelance projects are filtered by category.
- Render a repository link only when visibility is explicitly `public` and a public repository URL is present.
- Never store a private repository URL. FlyingAVA uses `repositoryVisibility: 'private'` and has no `repositoryUrl` field.
- Link labels and URLs are conditional.
- Empty category arrays render no cards and no empty freelance section.
- Typed constants replace the existing JavaScript object shape.

## 7. Rendering Strategy

`src/app/page.tsx` will compose the sections as Server Components. Only `Contact` should require `'use client'` for clipboard state. If no other browser interaction is introduced, other components remain server-rendered.

Static prerendering is preferred. The site should use standard Next.js server deployment on Vercel rather than static export.

## 8. Styling Strategy

Preserve:

- Dark palette
- 640px maximum width
- 40px/52px/64px responsive top spacing
- 12px project card radius
- Existing typography and spacing
- Native entrance and interaction animations
- Reduced-motion behavior
- 44px minimum targets

Use external CSS and CSS custom properties. Avoid CSS Modules unless a concrete maintainability issue justifies migration. Do not add inline styles, Tailwind or CSS-in-JS.

## 9. Asset Strategy

Preserve `public/profile-picture.webp` and `public/favicon.ico`.

Use Next.js `Image` for the profile image when the metadata and layout remain unchanged. Preserve width, height and high fetch priority where appropriate. Do not introduce fonts or decorative assets. Evaluate an approved dedicated social preview image only after migration planning has confirmed asset availability.

## 10. Metadata and SEO

Move metadata from `index.html` to `src/app/layout.tsx` using Next.js Metadata API:

- Page title
- Meta description
- Canonical URL
- Open Graph title, description, URL and image
- X/Twitter card metadata
- Favicon
- Robots configuration
- Sitemap
- Existing structured data, if present

Preserve `https://www.ayushkasera.com/` and existing approved metadata. Do not invent unconfirmed personal or business information.

## 11. Analytics

Use the Next.js-specific integrations: import `Analytics` from `@vercel/analytics/next` and `SpeedInsights` from `@vercel/speed-insights/next`, and render each once in the application layout. Verify that the selected package versions support the chosen Next.js and React versions before implementation. Do not install or duplicate analytics providers. Preserve aggregate, privacy-conscious usage.

Custom analytics events for resume, project, social or contact actions should remain deferred unless a later approved implementation supports them.

## 12. Performance Baseline and Targets

Measure the current production Vite website before migration and measure the Next.js preview using the same Lighthouse version, device profile and network conditions. Record the numeric baseline for Lighthouse Performance, Accessibility, SEO and Best Practices; LCP, CLS and TBT; and JavaScript and total page transfer sizes. Record INP when field data is available.

Proposed acceptance targets:

- Lighthouse Performance: 95+
- Lighthouse Accessibility: 95+
- Lighthouse SEO: 95+
- Lighthouse Best Practices: 95+
- LCP: below 2.5 seconds
- CLS: below 0.1
- INP: below 200ms where field data is available
- TBT: below 200ms
- JavaScript and total page transfer sizes: compare directly against the measured Vite baseline and do not regress without explicit review

## 13. Testing Architecture

Vitest provides unit tests for data, categorization and link logic. React Testing Library covers user-visible component behavior. Playwright covers complete Next.js behavior, including section order and metadata.

Server Component behavior is tested through the complete application when browser rendering is required. Tests use stable accessible names and roles rather than brittle implementation selectors.

Playwright must cover:

- Homepage
- Desktop and mobile layouts
- Personal/Freelance section order
- FlyingAVA live link
- Private repository exclusion
- Resume and social links
- Contact interaction
- Keyboard navigation
- Reduced motion
- Metadata
- Broken internal links
- Console errors

External services must not block CI.

## 14. GitHub Actions

Run on pull requests and appropriate pushes:

1. npm CI dependency installation
2. ESLint
3. Prettier verification
4. TypeScript checking
5. Vitest
6. React Testing Library tests
7. Next.js production build
8. Playwright tests

Use the same maintained Node.js LTS release used by local development and Vercel. Keep browser binaries cacheable and isolate Playwright from unrelated external website availability.

## 15. Dependency Policy

Do not select versions based on unverified guesses. During implementation, choose a mutually compatible stable Next.js, React, TypeScript, linting and testing set, verify peer requirements, then commit `package.json` and `package-lock.json`.

No dependency installation occurs during this planning phase.

## 16. Vercel Migration and Deployment

Preserve the existing Vercel project, GitHub deployment flow, production domain and GoDaddy DNS records. Do not create a replacement project or change DNS.

For the migration branch:

- Change the Vercel Framework Preset from Vite to Next.js.
- Change the build command from the Vite build to `npm run build` (which runs `next build`).
- Remove the Vite `dist` output-directory override; let Vercel use the Next.js-managed build output.
- Review Development Command, Install Command, Root Directory and other project-level overrides. Keep only values required by the existing project; do not set a static export or custom output directory.
- Confirm Vercel preview deployments build and serve the Next.js app using the existing project before production promotion.
- Document the previous Vite project settings before changing them. If preview verification fails, restore the previous Vite Framework Preset and recorded build/output overrides, then redeploy the unchanged Vite revision. Do not alter the domain or DNS as part of rollback.

After parity verification, remove obsolete Vite and Oxlint artifacts from the migration branch before final production release: Vite configuration and plugin, Vite-only dependencies/scripts, Oxlint configuration/dependency/script, and superseded JavaScript application sources. Preserve the original implementation through Git history; do not rewrite or discard that history.

Production promotion follows successful preview, quality-gate and performance verification.
