# Bibek Upreti — iOS Developer Portfolio

A modern, responsive portfolio website built to showcase my work, experience, and approach to building thoughtful iOS applications.

The project focuses on clean design, maintainable frontend architecture, smooth interactions, and a responsive experience across desktop, tablet, and mobile devices.

## Live Demo

🚀 **[View the live portfolio](YOUR_DEPLOYED_URL)**

> Replace `YOUR_DEPLOYED_URL` with your deployed portfolio URL after deployment.

---

## About

This portfolio is designed as a central place to explore my work as an iOS developer.

It includes:

- Selected projects and application work
- Professional experience and key contributions
- Technical skills and areas of expertise
- My approach to building reliable, maintainable applications
- Contact information and social links

---

## Features

- 📱 Responsive design for desktop, tablet, and mobile
- 🧭 Smooth section navigation with active navigation states
- 👀 Scroll-based navigation tracking using `IntersectionObserver`
- ✨ Animated section reveals with Framer Motion
- 📋 Interactive mobile navigation
- 🚀 Project cards linking directly to project destinations
- 💼 Experience section with key highlights
- 🛠 Dedicated skills section
- 👨‍💻 About and contact sections
- 🧩 Clean and reusable component architecture
- 🔒 Type-safe development with TypeScript
- 📁 Content separated from presentation through dedicated data files
- 🔗 Path aliases for cleaner and more maintainable imports
- ♿ Semantic HTML and ARIA labels
- 🧘 Reduced-motion support for improved accessibility

---

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React | Component-based user interface |
| TypeScript | Type-safe development |
| Vite | Fast development and production builds |
| Framer Motion | UI animations and transitions |
| CSS Modules | Scoped component styling |
| React Icons | Interface icons |
| IntersectionObserver | Scroll-based navigation tracking |

---

## Project Structure

```text
src/
├── assets/
│   └── images/
│
├── components/
│   ├── About/
│   ├── Button/
│   ├── Contact/
│   ├── Container/
│   ├── Experience/
│   ├── Hero/
│   ├── Navbar/
│   ├── Projects/
│   └── Shared/
│
├── data/
│   ├── experience.ts
│   ├── nav.ts
│   ├── profile.ts
│   ├── projects.ts
│   └── skills.ts
│
├── hooks/
│   ├── useScrolled.ts
│   └── useScrollSpy.ts
│
├── styles/
│   ├── global.css
│   ├── layout.css
│   ├── reset.css
│   ├── typography.css
│   └── variables.css
│
├── utils/
│   └── motion.ts
│
├── App.tsx
└── main.tsx
```

---

## Architecture

The project is structured to keep **content, presentation, and reusable behavior separated**.

### Components

Reusable components are responsible for rendering and user interaction.

```text
Data / Props
     ↓
 Component
     ↓
    UI
```

The component layer focuses on:

- Rendering content
- Handling user interactions
- Composing reusable UI
- Keeping visual concerns isolated with CSS Modules

---

### Data Layer

Portfolio content is stored separately from UI components.

```text
data/
├── projects.ts
├── experience.ts
├── skills.ts
├── profile.ts
└── nav.ts
```

This approach makes the portfolio easier to maintain and extend.

For example, new projects or experience entries can be added to the relevant data file without changing the core component structure.

```text
Data
  ↓
Component
  ↓
Rendered UI
```

---

### Custom Hooks

Reusable browser and UI behavior is isolated into custom hooks.

```text
hooks/
├── useScrolled.ts
└── useScrollSpy.ts
```

- **`useScrollSpy`** — Tracks the currently active section and updates navigation state.
- **`useScrolled`** — Detects page scroll state for navbar styling.

This keeps scroll-related behavior outside presentation components.

---

### Styling System

The portfolio uses a combination of global design tokens and CSS Modules.

```text
styles/
├── reset.css
├── variables.css
├── typography.css
├── layout.css
└── global.css
```

#### Global styles

- **`reset.css`** — Base browser style normalization
- **`variables.css`** — Design tokens for colors, spacing, typography, shadows, and radii
- **`typography.css`** — Global typography rules
- **`layout.css`** — Application-wide layout behavior
- **`global.css`** — Global stylesheet entry point

Component-specific styling is handled through CSS Modules to keep styles scoped and maintainable.

---

## Getting Started

### Prerequisites

Make sure you have Node.js installed.

```bash
node --version
```

Node.js 20 or later is recommended.

---

### Installation

#### 1. Clone the repository

```bash
git clone https://github.com/bibekupreti/Portfolio.git
```

#### 2. Navigate into the project

```bash
cd Portfolio
```

#### 3. Install dependencies

```bash
npm install
```

#### 4. Start the development server

```bash
npm run dev
```

Open the local URL shown in your terminal.

---

## Available Scripts

### Development

```bash
npm run dev
```

Starts the Vite development server with hot module replacement.

### Production Build

```bash
npm run build
```

Creates an optimized production build.

### Preview Production Build

```bash
npm run preview
```

Runs the production build locally.

### Lint

```bash
npm run lint
```

Runs the project's configured lint checks.

---

## Customization

Most portfolio content can be updated without changing the core UI.

### Profile Information

Update:

```text
src/data/profile.ts
```

You can modify:

- Name
- Headline
- Professional summary
- Resume URL
- Social links
- Hero statistics

---

### Projects

Update:

```text
src/data/projects.ts
```

Add or modify:

- Project title
- Tagline
- Description
- Project features
- Project image
- GitHub URL
- App Store or project destination

---

### Experience

Update:

```text
src/data/experience.ts
```

Add or modify:

- Role
- Company
- Employment period
- Employment type
- Description
- Key highlights
- Company URL

---

### Skills

Update:

```text
src/data/skills.ts
```

Technical skills and categories can be updated without changing the skills section UI.

---

### Navigation

Update:

```text
src/data/nav.ts
```

Navigation items are defined separately, making it easy to add or remove portfolio sections.

---

## Design Principles

The portfolio was built around a few core principles.

### Clarity Over Decoration

The interface prioritizes readable content and clear hierarchy over unnecessary visual complexity.

### Intentional Motion

Animations are used to support hierarchy, feedback, and transitions rather than distract from the content.

### Responsive by Default

Layouts are designed to adapt naturally across desktop, tablet, and mobile screen sizes.

### Reusable Components

Repeated UI patterns are built as reusable components to maintain consistency.

### Separation of Content and Presentation

Portfolio content is not tightly coupled to the UI structure, making future updates easier.

### Accessibility

The interface considers:

- Semantic HTML
- ARIA labels
- Keyboard-friendly interactions
- Reduced-motion preferences
- Clear visual hierarchy

---

## Future Improvements

Potential improvements for the portfolio include:

- [ ] Dark mode support
- [ ] Project detail pages
- [ ] Automated GitHub project statistics
- [ ] Blog or technical writing section
- [ ] Improved project case studies
- [ ] Automated deployment pipeline
- [ ] Additional accessibility testing

---

## Deployment

The project can be deployed to platforms such as:

- Vercel
- Netlify
- GitHub Pages

Before deployment, create a production build:

```bash
npm run build
```

---

## Contact

I'm always interested in discussing iOS opportunities, collaboration, and interesting projects.

- **Portfolio:** [YOUR_DEPLOYED_URL](YOUR_DEPLOYED_URL)
- **LinkedIn:** [linkedin.com/in/bibeku](https://www.linkedin.com/in/bibeku/)
- **GitHub:** [github.com/bibekupreti](https://github.com/bibekupreti)
- **Email:** [bibekupreti.dev@gmail.com](mailto:bibekupreti.dev@gmail.com)

---

<p align="center">
  Designed and built by <strong>Bibek Upreti</strong>.
</p>