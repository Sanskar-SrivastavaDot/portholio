# Chhitiz Srivastava — Portfolio

Personal portfolio website for Chhitiz Srivastava, Pre-Final Year CSE Student, Google Student Ambassador, and Techkriti IIT Kanpur Hackathon Winner.

## Tech Stack

- **React 18** + **Vite 5** — Fast bundling and HMR
- **Tailwind CSS 3** — Utility-first styling
- **Framer Motion** — Animations (optional enhancement)
- **Lucide React** — Icons

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment on Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repo.
4. Vercel auto-detects Vite — click **Deploy**.
5. Set your custom domain in Project Settings → Domains.

### Environment (optional)

No environment variables are required for the base portfolio.

## Customization

- **Content**: Edit `src/data/portfolio.js` — all text, projects, links, and achievements live here.
- **Colors**: Edit `tailwind.config.js` → `theme.extend.colors`.
- **Resume**: Replace `public/Chhitiz_Resume.pdf` with your actual resume file.
- **Sections**: Each section is a self-contained component in `src/components/`.

## Folder Structure

```
chhitiz-portfolio/
├── public/
│   ├── favicon.svg
│   └── Chhitiz_Resume.pdf    ← Add your resume here
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── LoadingScreen.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolio.js      ← All content here
│   ├── hooks/
│   │   └── useScrollReveal.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## License

MIT — Use freely, attribution appreciated.
