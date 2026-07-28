# Amaze PMS — Premium Website Redesign

A modern, responsive and highly interactive redesign concept for **Amaze Property Management Solutions Pvt Ltd**, created for the Web Developer / UI Developer hiring assignment.

## Live concept highlights

- Premium glassmorphism navigation and conversion-focused hero
- Original SVG-based property operations illustration (no stock-image dependency)
- Pointer parallax, floating UI cards, animated KPIs and scroll-reveal effects
- Interactive service cards, operational-strength section and presence map
- Responsive layouts for desktop, tablet and mobile
- Accessible semantic structure and reduced-motion support
- Static export, ready for Vercel or Netlify
- Clean, reusable, component-based Next.js architecture

## Tech stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Modern CSS (custom properties, grid, animations, container-friendly layout)
- Native IntersectionObserver and requestAnimationFrame animation logic

No third-party animation package is required, which keeps the bundle lean and demonstrates custom JavaScript animation logic.

## Project structure

```text
amaze-pms-premium-redesign/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── contact-form.tsx
│   ├── count-up.tsx
│   ├── hero-visual.tsx
│   ├── icons.tsx
│   ├── logo.tsx
│   ├── navbar.tsx
│   └── reveal.tsx
├── data/
│   └── site.ts
├── public/
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
```

The project uses `output: "export"`, so the static production site is generated in the `out/` directory.

## Deployment

### Vercel

1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: **Next.js**.
4. Deploy. No additional environment variables are required.

### Netlify

1. Push the project to GitHub.
2. Import it in Netlify.
3. Build command: `npm run build`
4. Publish directory: `out`

## Design rationale

The original business purpose and core facts are retained, while the information architecture has been simplified into a premium one-page journey:

1. Brand promise and trust proof
2. Key operating scale metrics
3. Integrated-delivery positioning
4. Service ecosystem
5. Operating systems and strengths
6. Property sectors
7. Geographic presence
8. High-intent contact form

The visual direction uses deep navy, mint and cyan to communicate reliability, safety, technology and operational clarity. The graphics are original SVG/CSS compositions built directly in the codebase.

## Content source

Business facts and service categories were adapted from the current Amaze PMS website supplied in the assignment. Copy has been refined for clarity and presentation without changing the core business purpose.

## Important production note

The contact form currently demonstrates front-end interaction only. Connect it to a CRM, Formspree, Resend, an API route or another backend before accepting real submissions.
