# Satoshi's Portfolio

A personal portfolio site built with **React 19 + TypeScript + Vite**, styled with TailwindCSS and deployed on Vercel.

> 🔗 **Live site:** [portfolio-kappa-puce-61.vercel.app](https://shaun-portfolio-5054.vercel.app/)

---

## Features

- Component-driven UI with React 19 and TypeScript
- Fast HMR development via Vite
- TailwindCSS styling with custom configuration
- Data-driven Projects and Skills sections — easy to update without touching components
- Production-ready static build deployable to any CDN/hosting

---

## Tech Stack

| Layer | Tool |
|---|---|
| Framework | React 19 |
| Language | TypeScript |
| Bundler | Vite |
| Styling | TailwindCSS |
| Linting | ESLint |
| Hosting | Vercel |

---

## Project Structure

```
Portfolio/
├── public/                  # Static assets
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── Skills.tsx
│   │   ├── Resume.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   ├── projects.ts      # ← Edit your projects here
│   │   └── skills.ts        # ← Edit your skills here
│   ├── types/
│   │   └── project.ts
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── vite.config.ts
└── tailwind.config.*
```

---

## Getting Started

**Prerequisites:** Node.js 18+ and npm

```bash
# Clone the repo
git clone https://github.com/Satoshi5054/Portfolio.git
cd Portfolio

# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev
```

### Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

---

## Customizing Content

**Projects** — edit `src/data/projects.ts`:
```ts
export const projects: Project[] = [
  {
    title: "My Project",
    description: "What it does",
    tech: ["React", "Node.js"],
    github: "https://github.com/...",
    live: "https://...",
  },
];
```

**Skills** — edit `src/data/skills.ts` to add, remove, or reorder skills.

**Types** — if you add fields to a project (e.g. `thumbnail`), update `src/types/project.ts` first, then adjust usages in `src/data/projects.ts` and `src/components/ProjectCard.tsx`.

---

## Deployment

Build the static site:
```bash
npm run build
# Output is in dist/
```

**Vercel (recommended):** Connect the repo — Vercel auto-detects Vite. Build command: `npm run build`, output dir: `dist`.

**Netlify:** Set build command to `npm run build`, publish directory to `dist`.

**GitHub Pages:** Use the [`vite-plugin-gh-pages`](https://github.com/nichitaa/vite-plugin-gh-pages) plugin or deploy `dist/` with a GitHub Actions workflow.
