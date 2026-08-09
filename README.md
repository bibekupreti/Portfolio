# Bibek Upreti — Portfolio

A modern, responsive portfolio website built to showcase my work, experience, and approach to building thoughtful iOS applications.

The project focuses on clean design, maintainable frontend architecture, smooth interactions, and a responsive experience across devices.

![Portfolio Preview](./public/portfolio-preview.png)

## Live Demo

🚀 [View the live portfolio](YOUR_DEPLOYED_URL)

## About

This portfolio is designed as a central place to explore my work as an iOS developer.

It includes:

- Selected projects and real-world application work
- Professional experience
- Technical skills and areas of expertise
- Information about my development approach
- Contact and social links

## Features

- Responsive design for desktop, tablet, and mobile
- Smooth section navigation with active navigation states
- Scroll-based navigation tracking
- Animated section reveals using Framer Motion
- Interactive mobile navigation
- Project cards linking directly to project destinations
- Experience timeline with key highlights
- Dedicated skills and about sections
- Clean, reusable component architecture
- Type-safe development with TypeScript
- Path aliases for cleaner imports
- Accessible semantic HTML and ARIA labels
- Reduced-motion support for improved accessibility

## Tech Stack

- React
- TypeScript
- Vite
- Framer Motion
- CSS Modules
- React Icons

## Project Structure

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
│   ├── reset.css
│   ├── variables.css
│   ├── typography.css
│   ├── layout.css
│   └── global.css
│
├── utils/
│   └── motion.ts
│
├── App.tsx
└── main.tsx

# Architecture

The project keeps content and presentation concerns separated.

Components

Reusable UI components are responsible for rendering and interaction.

Component
   ↓
Props
   ↓
UI
Data

Portfolio content is stored separately from UI components.

data/
├── projects.ts
├── experience.ts
├── skills.ts
├── profile.ts
└── nav.ts

This makes the portfolio easier to maintain and update. New projects, skills, or experience entries can be added without changing the core UI structure.

Hooks

Reusable behavior is isolated into custom hooks.

Examples:

useScrollSpy — tracks the active section for navigation
useScrolled — detects page scroll state for navbar styling
Getting Started
Prerequisites

Make sure you have Node.js installed.

node --version

Node.js 20 or later is recommended.

Installation

Clone the repository:

git clone https://github.com/bibekupreti/Portfolio.git

Navigate into the project:

cd YOUR_REPOSITORY

Install dependencies:

npm install

Start the development server:

npm run dev

Open the local URL shown in your terminal.

Available Scripts
Development
npm run dev

Starts the Vite development server.

Production Build
npm run build

Creates an optimized production build.

Preview Production Build
npm run preview

Runs the production build locally.

Lint
npm run lint

Runs the project's configured lint checks.

Customization

Most portfolio content can be updated from the src/data directory.

Profile information
src/data/profile.ts

Update your:

Name
Headline
Summary
Resume URL
Social links
Statistics
Projects
src/data/projects.ts

Add or update:

Project title
Description
Features
Project image
GitHub URL
App Store or project URL
Experience
src/data/experience.ts

Add your:

Role
Company
Employment period
Description
Key highlights
Skills
src/data/skills.ts

Update your technical skills and categories without changing the section UI.

# Design Principles

The portfolio was built around a few core principles:

Clarity over decoration — content should remain easy to scan.
Intentional motion — animations support hierarchy rather than distract.
Responsive by default — layouts adapt naturally across screen sizes.
Reusable components — repeated UI patterns are kept consistent.
Separation of content and presentation — portfolio data is not tightly coupled to component structure.
Accessibility — semantic HTML, labels, and reduced-motion support are considered throughout the interface.
Deployment

The project can be deployed to platforms such as:

Vercel
Netlify
GitHub Pages

Before deployment, create a production build:

npm run build

# Contact

If you'd like to discuss an iOS opportunity, collaboration, or project, feel free to connect with me.

Portfolio: YOUR_DEPLOYED_URL
LinkedIn: https://www.linkedin.com/in/bibeku/
GitHub: https://github.com/bibekupreti
Email: bibekupreti.dev@gmail.com