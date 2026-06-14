# Aman Bharadwaj — 3D Web Developer Portfolio

A premium, award-worthy portfolio website built with Next.js 15, Three.js, React Three Fiber, Framer Motion, and GSAP.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production
```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── not-found.tsx       # 404 page
│   ├── about/page.tsx      # About page
│   ├── projects/page.tsx   # Projects page
│   ├── skills/page.tsx     # Skills & Services page
│   └── contact/page.tsx    # Contact page
├── components/
│   ├── 3d/
│   │   ├── HeroScene.tsx       # Interactive 3D hero with floating geometry
│   │   └── ParticleScene.tsx   # Footer particle system
│   ├── layout/
│   │   ├── Navbar.tsx          # Floating glassmorphism navbar
│   │   ├── Footer.tsx          # Animated footer
│   │   └── SmoothScroll.tsx    # Lenis smooth scroll wrapper
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── StatsSection.tsx
│   │   ├── FeaturedWork.tsx
│   │   ├── SkillsMarquee.tsx
│   │   ├── AboutHero.tsx
│   │   ├── Timeline.tsx
│   │   ├── ExpertiseCards.tsx
│   │   ├── TechStack.tsx
│   │   ├── Philosophy.tsx
│   │   ├── ProjectsHero.tsx
│   │   ├── ProjectsGrid.tsx
│   │   ├── SkillsHero.tsx
│   │   ├── ServicesGrid.tsx
│   │   ├── SkillsVisualization.tsx
│   │   ├── WorkflowSection.tsx
│   │   ├── ContactHero.tsx
│   │   └── ContactForm.tsx
│   └── ui/
│       ├── CustomCursor.tsx
│       ├── ScrollProgress.tsx
│       ├── RevealSection.tsx
│       ├── StaggerText.tsx
│       ├── TiltCard.tsx
│       ├── MagneticButton.tsx
│       └── LoadingScreen.tsx
├── hooks/
│   ├── useMousePosition.ts
│   └── useScrollProgress.ts
├── lib/
│   └── utils.ts
└── types/
    └── index.ts
```

---

## 🎨 Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| 3D | Three.js + React Three Fiber + Drei |
| Animation | Framer Motion + GSAP |
| Smooth Scroll | Lenis |
| Deployment | Vercel |

---

## 🌐 Deploy to Vercel

1. Push to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Click Deploy — zero config needed

---

## ✏️ Customization

- **Personal info**: Update name, email, phone in `ContactForm.tsx` and `layout.tsx` metadata
- **Projects**: Edit the `projects` array in `ProjectsGrid.tsx`
- **Skills**: Update levels in `SkillsVisualization.tsx` and `TechStack.tsx`
- **Colors**: Change accent colors in `tailwind.config.ts` and `globals.css`
- **Social links**: Update `href` values in `Footer.tsx` and `ContactForm.tsx`

---

## 📄 License

Built for Aman Bharadwaj. All rights reserved.
