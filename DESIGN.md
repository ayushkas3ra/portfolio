# Design Specification

Current release: v1.2.0.

## 1. Design Philosophy

Preserve the existing minimal, modern, professional portfolio without redesigning it.

Core principles:

- Content-first
- Monochrome dark visual identity
- Clear hierarchy
- Generous whitespace
- Mobile-first responsiveness
- Subtle native interactions
- Performance-first implementation

## 2. Color Palette

| Token | Value | Usage |
|---|---|---|
| Background | `#101010` | Page background |
| Surface | `#1B1B1B` | Project cards |
| Surface Hover | `#242424` | Interactive surfaces |
| Border | `#303030` | Card borders |
| Primary Text | `#FAFAFA` | Headings and primary button |
| Secondary Text | `#A3A3A3` | Descriptions and metadata |
| Button Text | `#101010` | Resume button text |
| Focus | `#93C5FD` | Keyboard focus |

The permanent dark theme remains unchanged.

## 3. Typography

Use the existing system-font stack. Do not introduce externally hosted fonts.

- Name: 32px, 700
- Professional title: 15px, 500
- Section headings: 12px, 600, uppercase
- Project titles: 16px, 600
- Project descriptions: 14px, 400
- Project metadata and availability label: 12px, 400
- Skill category labels: 12px, 600
- Footer: 12px, 400; last updated date: 11px, 400

Preserve fluid mobile name sizing and existing line heights.

## 4. Layout

- Single-column layout
- Horizontally centered container
- Maximum content width: 640px
- Minimum horizontal page padding: 20px
- Desktop top padding: 64px
- Mobile top padding: 40px
- Natural vertical scrolling
- No fixed navigation
- No horizontal overflow

## 5. Section Design

### 5.1 Profile

- Centered 112px rounded-square WebP image
- 16px border radius
- Thin neutral border
- Name, professional title and introduction
- High-priority image loading
- Static green availability dot with secondary-text label below the title
- No continuous animation

### 5.2 Resume

- Full-width 48px minimum-height button
- Light primary background and dark text
- Document icon and external-link arrow
- 10px radius
- 150ms hover transition and 100ms press transition

### 5.3 Personal Projects

- Uppercase "Featured projects" section heading
- Vertically stacked cards
- 12px card radius
- 16px internal padding
- Name, description, technology tags and conditional status
- Public repository and live links only
- Cards remain above Freelance Experience

### 5.4 Freelance Experience

- Dedicated section immediately below Personal Projects
- Reuse the existing project card visual language
- Heading: "Freelance experience"
- FlyingAVA project name
- Client industry
- Approved description
- Technology stack tags
- "Delivered and maintaining" status
- Live website link
- No repository link
- No empty section when the freelance list is empty

The existing visual identity must not be altered to make client work visually dominant.

### 5.5 Work Experience

- Dedicated section below Freelance Experience
- Reuse the existing project card visual language
- Role as the card title
- Period as the status pill
- Organization and type as muted metadata
- No invented responsibilities, achievements or company links
- No empty section when the list is empty

### 5.6 Technical Skills

- Compact grouped technology tags
- Category label above each tag group
- Reuse the existing technology tag styling
- No percentages, proficiency bars or external logos
- No empty section when the list is empty

### 5.7 Education

- Reuse the existing project card visual language
- Degree as the card title
- Graduation year as the status pill
- Major and university as muted metadata
- No invented dates, grades or achievements
- No empty section when the list is empty

### 5.8 Currently Building

- Reuse the existing project card visual language
- Project name, manually configured status and description
- No empty section when the list is empty

### 5.9 Social Links

- GitHub, X and LinkedIn
- Horizontally centered
- 44px square targets
- Accessible labels
- Subtle hover and press effects

### 5.10 Contact

- Professional email link
- Copy button
- Temporary status feedback
- 44px minimum target height
- No contact form

### 5.11 Footer

- Minimal muted text
- Existing footer note
- Subtle last updated date on a second line
- No decorative elements
- No dynamically generated current date

## 6. Spacing and Breakpoints

Spacing scale:

- 4px
- 8px
- 12px
- 16px
- 24px
- 32px
- 48px
- 64px

Breakpoints:

- Mobile: below 480px
- Tablet: 480px to 767px
- Desktop: 768px and above

No separate desktop layout should replace the single-column structure.

## 7. Interactions

- Profile entrance: 300ms
- Project card entrance: 250ms
- Button/card/link hover: 150ms
- Press feedback: 100ms
- No artificial loading delay
- No full-page loading screen
- Respect `prefers-reduced-motion`
- Reduced-motion rules must disable meaningful animation rather than require JavaScript detection

## 8. Accessibility

- Semantic header, main, sections, nav and footer
- Skip link
- Visible keyboard focus
- Descriptive image alternative text
- Accessible icon labels
- WCAG-compliant contrast
- Minimum 44px touch targets
- External links that communicate new-tab behavior
- Copy-email status announced politely

## 9. Assets

- Preserve the existing WebP profile image.
- Preserve the existing favicon.
- Use lightweight Lucide and SVG icons.
- Do not introduce external fonts or decorative media.

## 10. Restrictions

Do not introduce:

- Visual redesign
- Additional pages or routes
- Gradients or glass effects
- Animated particles
- Background video
- Skill bars
- Carousels
- Heavy UI libraries
- Tailwind CSS
- Motion or animation libraries

## 11. Definition of Done

- Existing visual identity remains consistent.
- All existing sections and links remain available.
- Freelance Experience follows Personal Projects.
- Work Experience, Technical Skills, Education and Currently Building follow Freelance Experience in the approved order.
- FlyingAVA uses only approved content.
- No private repository or unapproved client asset is displayed.
- Mobile, tablet and desktop layouts remain stable.
- Keyboard and reduced-motion behavior pass checks.
- Animations remain fast and non-blocking.
