# Om Ugale — Developer Portfolio

Production-ready personal engineering portfolio built for **Om Ugale** (Product Engineer at Tata Consultancy Services | Cloud & GenAI Engineer).

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite 5
- **Styling:** Tailwind CSS 3 (Dark default + Light theme switcher)
- **Motion & Icons:** Framer Motion, Lucide React
- **Deployment Target:** Vercel (`vercel.json` SPA rewrites & immutable asset caching)

## Project Structure

```text
om-ugale-portfolio/
├── portfolio-assets/
│   ├── certifications/        # Original unmodified PDF/PNG certificates + certifications.json
│   └── profile/               # Original portrait photo
├── public/
│   ├── favicon.svg            # Custom OU monogram favicon
│   └── assets/
│       ├── om-ugale.png       # Profile portrait
│       └── certifications/
│           ├── thumbs/        # Optimized WebP thumbnails (600px max)
│           └── full/          # Optimized WebP full-size modal images (1440px max)
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── CertificationsGallery.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── NotFound.tsx
│   │   ├── Projects.tsx
│   │   ├── ResumeModal.tsx
│   │   ├── ScrollProgress.tsx
│   │   └── Skills.tsx
│   ├── data/
│   │   ├── certifications.json # 30 deduplicated, verified certificate records
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   ├── types/
│   │   └── portfolio.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── vercel.json
└── package.json
```

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Environment Variables

No environment variables are required to build or deploy.

Optional:
- `VITE_CONTACT_EMAIL`: If set, displays a direct `mailto:` contact card in the Contact section.

## Deploying to Vercel

1. Push this directory to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Vite settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy — `vercel.json` handles SPA routing (including the custom 404 page) and long-lived asset cache headers automatically.
