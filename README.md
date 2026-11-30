# Prajwal S A — Developer Portfolio

A developer portfolio for **Prajwal S A**, Software Developer & Java Full Stack Developer (B.Tech Computer Science student at REVA University, Bengaluru).

**Live site:** https://prajwalangadi45.vercel.app

Built using **React.js, Vite, Framer Motion, React Icons, and 100% Custom CSS** (zero Tailwind, Bootstrap, or component UI libraries).

---

## 🌟 Key Features & Systems

- **Aesthetic Direction**: Futuristic deep dark palette (`#040711`, `#080d1e`), neon cyan (`#00f0ff`) and purple (`#8b5cf6`) accents, glassmorphic cards with subtle ambient glow and reactive hover effects.
- **Micro-Interactions & Animation**:
  - **Custom Cursor**: Dual-element glowing cursor on desktop with contextual hover expansions (disabled on touch devices).
  - **Ambient Spotlight**: Throttled mouse-following radial lighting effect across the background.
  - **Scroll Progress**: Fixed neon gradient progress bar at the top of the viewport.
  - **Magnetic Buttons**: CTAs subtly pull toward cursor pointer on desktop.
  - **Subtle 3D Card Tilt**: Spatial perspective tilting on `GlassCard` desktop hover.
  - **Lightweight CSS Particles**: Zero-JS ambient drifting particle layer.
  - **Animated Gradient Text**: Continuous shimmer along highlighted heading text.
- **Verified Repositories & Real-Time Stats**:
  - Live GitHub API integration fetching public repos, followers, and bio with graceful fallback.
  - Languages breakdown visualizer across verified public repos.
  - 6 verified projects directly from `github.com/Prajwal-S-45` with interactive architecture deep dive modals.
- **Recruiter-Friendly Resume Engine**:
  - Clean recruiter CV preview card.
  - Instant one-click browser print / save-as-PDF (`@media print` styled without navbars or dark backgrounds).
  - Copy structured plain-text resume to clipboard.
- **Honest Communication Architecture**:
  - Client-side validated contact form (name, email, subject, min 10-char message).
  - Direct `mailto:` transmission without simulating fake backends.
  - Plug-and-play connection guide and config in `src/services/contactService.js` for EmailJS, Formspree, Web3Forms, or custom REST APIs.
- **Performance & SEO**:
  - Below-the-fold sections are code-split and prefetched in idle time; vendor libraries ship as separate cacheable chunks.
  - Canonical URL, Open Graph / Twitter share image, JSON-LD `Person` schema, `robots.txt` and `sitemap.xml`.
- **Accessibility & Responsiveness**:
  - Skip-to-content link and visible keyboard focus rings.
  - Full support for `prefers-reduced-motion: reduce`.
  - Tested across 360px, 390px, 768px, 1024px, 1440px, and 1920px viewports with zero horizontal overflow.

---

## 📂 Project Architecture

```
prajwal-portfolio/
├── public/
│   ├── favicon.svg          # Cyber SVG monogram favicon
│   ├── og-image.png         # 1200x630 social share preview
│   ├── robots.txt           # SEO robots configuration
│   └── sitemap.xml          # Sitemap for search engines
├── src/
│   ├── components/          # Reusable UI & interaction components
│   │   ├── AmbientBackground.jsx  # Moving orbs, spotlight & CSS particles
│   │   ├── Button.jsx             # Magnetic button variants & hover shine
│   │   ├── CustomCursor.jsx       # Desktop glowing dot & follower ring
│   │   ├── ErrorBoundary.jsx      # Safe fallback rendering boundary
│   │   ├── Footer.jsx             # Footer with status beacon & quick links
│   │   ├── GlassCard.jsx          # Glassmorphic card container with 3D tilt
│   │   ├── Navbar.jsx             # Floating pill nav with active spy & drawer
│   │   ├── ScrollProgress.jsx     # Top viewport neon progress bar
│   │   ├── ScrollToTop.jsx        # Floating back-to-top button
│   │   └── SectionHeading.jsx     # Section headers with badge pills & gradients
│   ├── data/
│   │   └── portfolioData.js       # Centralized single source of truth
│   ├── sections/            # 11 Modular sections
│   │   ├── Hero.jsx               # Entrance animations, avatar showcase, CTA
│   │   ├── About.jsx              # Bento grid story & academic foundation
│   │   ├── TechnicalSkills.jsx    # Clean categorized skill cards (names only)
│   │   ├── TechStack.jsx          # Interactive category filter tabs
│   │   ├── Projects.jsx           # Bento project cards with deep-dive modal
│   │   ├── Education.jsx          # REVA University B.Tech & PUC credentials
│   │   ├── Journey.jsx            # Vertical timeline with luminous spine
│   │   ├── Certifications.jsx     # Coursework, verified certs & activities
│   │   ├── CodingProfiles.jsx     # Live GitHub metrics & LeetCode patterns
│   │   ├── Resume.jsx             # Printable CV sheet with download/copy
│   │   └── Contact.jsx            # Validated form & verified contact channels
│   ├── services/
│   │   └── contactService.js      # Form validation & EmailJS/Formspree adapters
│   ├── styles/              # 100% Custom Modular CSS3
│   │   ├── variables.css          # Design tokens (colors, fonts, radii, shadows)
│   │   ├── index.css              # Global reset, typography, utilities
│   │   └── [component].css        # Companion component styles
│   ├── utils/
│   │   └── motionVariants.js      # Framer Motion animation configurations
│   ├── App.jsx              # Root page orchestrator
│   └── main.jsx             # React entry point
├── index.html               # Semantic HTML5, Google Fonts, OpenGraph & Favicon
├── package.json
└── vite.config.js           # Vite development & build setup
```

---

## 🚀 Running Locally

### 1. Prerequisites
- Node.js (v18 or higher recommended)
- npm or pnpm

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### 4. Build for Production
```bash
npm run build
```
Creates an optimized, minified production build in the `dist/` directory.

### 5. Preview Production Build
```bash
npm run preview
```

---

## 🚢 Deployment Guide

### Deploying to Vercel (Recommended)
1. Push your repository to GitHub.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import `Prajwal-S-45/prajwal-portfolio`.
4. Framework Preset: **Vite**.
5. Click **Deploy**.

### Deploying to Netlify
1. Sign in to [Netlify](https://www.netlify.com/).
2. Select **Add new site > Import an existing project**.
3. Link your GitHub repository.
4. Build command: `npm run build`.
5. Publish directory: `dist`.
6. Click **Deploy Site**.

### Deploying to GitHub Pages
1. In `vite.config.js`, set `base: '/prajwal-portfolio/'` (matching your repo name).
2. Run `npm run build`.
3. Use `gh-pages` or GitHub Actions to publish the `dist` folder.

---

## 🛠️ Centralized Content Customization

To customize personal details, skills, projects, or credentials, edit:
```
src/data/portfolioData.js
```
No JSX or CSS changes are required for updating projects, bio, skills, or links.
