# Technical Architecture

## 1. Architecture Overview

The portfolio is a lightweight, client-rendered single-page application built with React, JavaScript (JSX) and Vite. It is deployed as static assets through the existing Vercel project.

The application does not use a database, CMS, backend API, authentication or server-side state. The Next.js and TypeScript migration is cancelled; do not reintroduce it.

Current release: v1.2.0.

## 2. Technology Stack

- React
- JavaScript (JSX)
- Vite
- External CSS stylesheets
- Native CSS animations
- Lucide React and custom SVG icons
- Oxlint
- Vercel Web Analytics
- Vercel Speed Insights

## 3. Project Structure

```text
portfolio/
├── public/
│   ├── profile-picture.webp
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Profile.jsx
│   │   ├── ResumeButton.jsx
│   │   ├── Projects.jsx
│   │   ├── FreelanceExperience.jsx
│   │   ├── WorkExperience.jsx
│   │   ├── Skills.jsx
│   │   ├── Education.jsx
│   │   ├── CurrentlyBuilding.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── SocialLinks.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolio.js
│   ├── styles/
│   │   ├── global.css
│   │   └── components.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── .oxlintrc.json
├── package.json
└── package-lock.json
```

## 4. Component Architecture

- `App`: Composes the page in the approved section order and mounts analytics.
- `Profile`: Renders identity, title, introduction, profile image and the configurable availability indicator.
- `ResumeButton`: Renders the external resume destination.
- `Projects`: Renders personal projects only.
- `FreelanceExperience`: Renders freelance projects and returns `null` when the list is empty.
- `WorkExperience`: Renders work experience entries and returns `null` when the list is empty.
- `Skills`: Renders grouped technology tags and returns `null` when no groups exist.
- `Education`: Renders education entries and returns `null` when the list is empty.
- `CurrentlyBuilding`: Renders currently building entries through `ProjectCard` and returns `null` when the list is empty.
- `ProjectCard`: Shared card for personal, freelance and currently building data.
- `SocialLinks`: Renders the available social destinations.
- `Contact`: Handles the email link and browser-only clipboard copy interaction.
- `Footer`: Renders the footer note and the static last updated date.

The composed order is Profile, Resume, Personal Projects, Freelance Experience, Work Experience, Technical Skills, Education, Currently Building, Social Links and Contact, Footer.

## 5. Data Model

Content is centralized in `src/data/portfolio.js` and passed to components through props. The `portfolio` object contains `profile`, `resumeUrl`, `projects`, `freelance`, `workExperience`, `skills`, `education`, `currentlyBuilding`, `socialLinks`, `contact` and `footer`.

Profile fields include `name`, `title`, `introduction`, `image`, `imageAlt` and `availability`. Availability has a `visible` boolean and a `text` string; the indicator renders only when both are present.

Work experience entries contain `role`, `organization`, `period` and `type`.

Skills groups contain a `category` and an `items` array of technology names.

Education entries contain `degree`, `major`, `university` and `graduationYear`.

Currently building entries contain `name`, `status` and `description`.

`footer` contains `note` and a static `lastUpdated` ISO date string. The footer formats that date for display and never substitutes the current date.

Project fields:

- `name`
- `description`
- `technologies`
- `status`
- `repositoryUrl` for public repositories only
- `demoUrl`
- Optional `demoLabel`, defaulting to "Live demo"
- Optional `clientIndustry`

Rules:

- Never store a private repository URL. FlyingAVA sets `repositoryVisibility: 'private'` and has no `repositoryUrl`.
- A repository link renders only when `repositoryUrl` is a non-empty string.
- A live link renders only when `demoUrl` is a non-empty string.
- The Freelance Experience, Work Experience, Education and Currently Building sections render only when their `items` array is non-empty.
- The Technical Skills section renders only when `skills.groups` is non-empty.
- `CurrentlyBuilding` reuses `ProjectCard`; entries may omit `technologies`, and the card renders the tag list only when technologies are present.

## 6. Rendering

`src/main.jsx` mounts the application. `src/App.jsx` composes the sections and includes `Analytics` and `SpeedInsights` once each. The application is statically built with Vite.

## 7. Styling

- External CSS only, in `src/styles/global.css` and `src/styles/components.css`
- CSS custom properties for the dark palette
- 640px maximum content width
- Responsive top spacing of 40px, 52px and 64px
- 12px project card radius and 16px internal padding
- Work experience, education and currently building reuse the project card styles
- Skill tags reuse the existing technology tag styles
- Static green availability dot with no continuous animation
- Native entrance, hover and press animations
- Reduced-motion support
- Minimum 44px interactive targets

Do not add Tailwind, CSS-in-JS, inline styles or animation libraries.

## 8. Assets

Preserve `public/profile-picture.webp` and `public/favicon.ico`. Use lightweight Lucide and SVG icons. Do not introduce external fonts or decorative media.

## 9. Metadata and SEO

Metadata is defined in `index.html`, including title, description, canonical URL, Open Graph and X/Twitter card data, and the favicon. Preserve the production canonical URL `https://www.ayushkasera.com/` and existing metadata.

## 10. Analytics

`Analytics` from `@vercel/analytics/react` and `SpeedInsights` from `@vercel/speed-insights/react` are mounted once in `src/App.jsx`. Do not duplicate analytics providers.

## 11. Testing and Quality

There is no automated test suite. Before completion, run:

- `npm run lint` (Oxlint)
- `npm run build` (Vite production build)
- `git diff --check`

Do not add test tooling, dependencies or CI changes without explicit approval.

## 12. Dependency Policy

No new dependencies without approval. Keep the existing React, Vite, Lucide React, Vercel analytics and Oxlint set. Commit lockfile changes only when dependencies intentionally change.

## 13. Deployment

Deployment uses the existing Vercel project and configuration. Do not change production Vercel settings, domains or DNS as part of application changes.
