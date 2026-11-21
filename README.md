# Futuristic Modern Developer Portfolio

A developer portfolio built for **Prajwal S A**, Software Developer & Java Full Stack Developer (B.Tech Computer Science student at REVA University).

Built with **React.js, Vite, Framer Motion, React Icons, and 100% Custom CSS** (no Tailwind, Bootstrap, or component UI libraries).

---

## 🌟 Key Features & Highlights

- **Aesthetic Direction**: Futuristic deep dark palette (`#040711`, `#080d1e`), electric cyan (`#00f0ff`) and purple (`#8b5cf6`) accents, glassmorphic cards with subtle ambient glow and reactive hover effects.
- **Micro-Interactions**: Ambient moving particle orbs, cyber grid overlay, interactive terminal mockup with Java syntax highlighting, smooth tab filtering, responsive drawer navigation.
- **Accessibility & Motion**: Respects `prefers-reduced-motion` settings, semantic HTML, and zero horizontal scroll.
- **Recruiter-Friendly Resume Engine**: Built-in interactive CV sheet with one-click print/download to PDF and clipboard copying.
- **Honest Communication**: Validated contact form triggering mail client with pre-filled content, direct copy email buttons, and verified profile links.

---

## 📂 Project Architecture

```
Portfolio/
├── public/
├── src/
│   ├── assets/              # Static assets & media
│   ├── components/          # Reusable UI components
│   │   ├── AmbientBackground.jsx  # Dynamic glowing lighting & cyber grid
│   │   ├── Button.jsx             # Cyber glass/gradient button variants
│   │   ├── Footer.jsx             # Comprehensive footer with status beacon
│   │   ├── GlassCard.jsx          # Glassmorphic card container with glow
│   │   ├── Navbar.jsx             # Glass nav with active spy & mobile drawer
│   │   ├── ScrollToTop.jsx        # Floating back-to-top button
│   │   └── SectionHeading.jsx     # Consistent section headings with pills
│   ├── data/
│   │   └── portfolioData.js       # Centralized single source of truth
│   ├── sections/            # 11 Main content sections
│   │   ├── Hero.jsx               # Entrance animations, terminal, CTA
│   │   ├── About.jsx              # Bento grid story & academic foundation
│   │   ├── TechnicalSkills.jsx    # Categorized skill cards with badges
│   │   ├── TechStack.jsx          # Interactive category filter tabs
│   │   ├── Projects.jsx           # Bento project cards with architecture
│   │   ├── Education.jsx          # REVA University B.Tech & PUC credentials
│   │   ├── Journey.jsx            # Vertical timeline with glowing nodes
│   │   ├── Certifications.jsx     # Coursework, verified certs & activities
│   │   ├── CodingProfiles.jsx     # LeetCode, GitHub, HackerRank, GFG
│   │   ├── Resume.jsx             # Printable CV sheet with download/copy
│   │   └── Contact.jsx            # Validated form & direct contact channels
│   ├── styles/              # Custom modular CSS3
│   │   ├── variables.css          # Color tokens, typography, radii, shadows
│   │   ├── index.css              # Reset, typography, glassmorphism utilities
│   │   └── [section].css          # Modular component & section styles
│   ├── utils/
│   │   └── motionVariants.js      # Framer Motion animation configurations
│   ├── App.jsx              # Root page orchestrator
│   └── main.jsx             # React entry point
├── index.html               # Semantic HTML5, Google Fonts & SEO tags
├── package.json
└── vite.config.js           # Vite development & build setup
```

---

## 🚀 Running the Project

### Development Server
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

---

## 🛠️ Customizing Content

All portfolio content is centralized in:
```
src/data/portfolioData.js
```
Update your social URLs, projects, or bio in one place without touching JSX or CSS.

