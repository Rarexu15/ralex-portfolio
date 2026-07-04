# CLAUDE.md — Portfolio Site Context

## 🚀 Project Overview
* **Description:** Personal portfolio website showcasing projects, skills, and professional experience.
* **Target Audience:** Potential employers, clients, and technical recruiters.
* **Primary Goal:** High performance, pixel-perfect UI, and a bold futuristic visual identity that stands out from generic portfolio templates.

## 🛠 Tech Stack & Commands
* **Core:** Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion.
* **Package Manager:** `npm` (Do not use yarn or bun unless specified).
* **Build Command:** `npm run build`
* **Dev Command:** `npm run dev`
* **Linting/Formatting:** `npm run lint`

## 🗂 Key Directory Structure
* `src/app/` — Pages and routing (Home, Projects, Experience, Contact).
* `src/components/` — Reusable UI modules (Cards, Buttons, Navbar, Footer, GlowEffects).
* `src/data/` — Static JSON/TS data files for projects and work history (edit these to update content).
* `public/` — Assets, images, and resume PDF.

## 🎨 Design System — "Red Futuristic"
* **Theme:** Strict Dark Mode only. Deep green-tinted backgrounds with muted olive as the dominant accent — think HUD / sci-fi terminal, not "Christmas green."
* **Color Palette:**
  * Background base: `#273338`
  * Surface/card background: `#2B5748` with subtle `1px` border `#618764`
  * Primary accent: `#9CB080`
  * Secondary accent / glow: `#618764` (hover states)
  * Muted text: `#9CB080`
  * Primary text: `#F5F5F0`
  * Highlight accent: `#8B5E3C`
* **Visual Motifs:** Subtle grid/scanline backgrounds, glowing red borders on hover, thin animated underlines, gradient text on headings (red → white), occasional monospace accents for labels (e.g. tech stack tags) to reinforce the "futuristic/terminal" feel.
* **Typography:**
  * Headings: `Space Grotesk` or `Sora` (geometric, modern, slightly technical feel).
  * Body: `Inter`.
  * Tags/labels/code snippets: `JetBrains Mono` or `Fira Code`.
* **Responsiveness:** Mobile-first. All grids, navs, and hero sections must degrade gracefully to single-column mobile layouts.
* **Animations:** Framer Motion only, subtle and fast (duration: 0.2s–0.35s). Use fade-up on scroll, soft glow pulses on CTA buttons, and smooth page transitions. Avoid anything jarring, bouncy, or slow (>0.4s).
* **Accessibility:** Semantic HTML only (`<section>`, `<article>`, `<nav>`, `<header>`, `<footer>`). All images need meaningful `alt` text. Maintain WCAG-AA contrast even with the dark/red palette — never place red text directly on red backgrounds.

## ✍️ Identity & Voice Guardrails
* **Name:** [Your Name Here]
* **Role:** [e.g., Full-Stack Web Developer]
* **Bio Strategy:** Confident, data-driven, and human. Highlight measurable impact (e.g., "cut load times by 40%", "shipped 12 production features"). No vague buzzwords.
* **AI Tone Rules:** Never use generic AI fluff — banned phrases include "Delve into", "Revolutionize", "In today's digital landscape", "Unlock your potential", "Seamlessly". Keep all copy punchy, specific, and short.

## 🧩 Page Structure (default)
* **Home/Hero:** Name, role, one-line value statement, CTA buttons (View Projects / Download Resume), subtle animated red grid or particle background.
* **Projects:** Card grid pulled from `src/data/projects.ts` — each card has title, tech stack tags, short description, live link, repo link.
* **Experience:** Timeline layout, pulled from `src/data/experience.ts`.
* **Contact:** Simple form or direct links (email, GitHub, LinkedIn), no third-party tracking scripts.

## 🛠 Workflow & Rules for Claude
1. **Content Separation:** Never hardcode project or experience details inside page files. Always add/edit entries in `src/data/projects.ts` and `src/data/experience.ts`.
2. **Theme Consistency:** Any new component must use the existing Tailwind color tokens/CSS variables for the red/dark palette — never introduce a new accent color without updating this file first.
3. **Pre-flight Check:** Run `npm run lint` before completing any file modification or addition.
4. **No Placeholders:** Write production-ready content and copy. Never use "Lorem Ipsum" or `// TODO` tags for basic page structures — ask the user for real content if missing.
5. **Performance First:** Optimize images (use `next/image`), avoid heavy unused libraries, and keep Lighthouse performance score in mind for every UI decision.
