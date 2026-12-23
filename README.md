# Console Portfolio

An interactive, **mobile-first** personal portfolio inspired by handheld Nintendo consoles (**Nintendo Switch** and **SNES Retro**). Built 100% with code using React, TypeScript, Tailwind CSS v4, and Framer Motion — with zero external hardware sprites or audio files.

---

## Features

- **3 Live Console Skins:** Toggle seamlessly between **Switch Dark**, **Switch Light**, and **SNES Retro** themes with synchronized color tokens, typography, and controller hardware styling.
- **Responsive Mobile-First Architecture:**
  - **Mobile (`< 768px`):** Full-viewport handheld screen with a top HUD bar and bottom touch dock.
  - **Tablet & Desktop (`>= 768px`):** Interactive side controllers (Joy-Con / SNES shell) with clickable D-Pad and `A / B / X / Y` buttons, plus full keyboard navigation (`← →`, `T`, `F`, `Esc`).
- **TV / Extended Screen Mode:** Expanding the screen animates the side controllers detaching and sliding off-screen while the display expands smoothly; contracting snaps the controllers back into place.
- **Interactive Sections:**
  - **Profile:** Flippable 3D avatar card and quick overview stats.
  - **Experience:** Centered horizontal swipeable carousel in Console mode, and a no-scroll paginated grid in TV mode.
  - **Tech Stack:** Filterable inventory grid by technology category.
  - **Education, Certifications, Languages & Contact:** Clean, structured views inside the console OS.
- **Synthesized Retro Audio (Web Audio API):** Built-in console SFX (navigation, selection, skin switch, controller attach/detach) with a one-click mute toggle and zero audio file overhead.
- **Konami Code Easter Egg:** Try entering `↑ ↑ ↓ ↓ ← → ← → B A` via keyboard or the on-screen controller buttons.

---

## Tech Stack

- **Framework:** [React 19](https://react.dev/) + [TypeScript 5.9](https://www.typescriptlang.org/)
- **Bundler:** [Vite 7](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)
- **Package Manager:** [pnpm](https://pnpm.io/) (with strict supply-chain build script allowlisting via `pnpm-workspace.yaml`)

---

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD pipeline (pnpm)
├── public/                        # Static assets & robots.txt
├── src/
│   ├── components/
│   │   ├── console/
│   │   │   └── ConsoleShell.tsx   # Responsive console shell, HUD, controls & TV mode
│   │   ├── sections/              # Hero, Experience, Skills, Education, Certifications, Languages, Contact
│   │   └── ThemeProvider.tsx      # Console skin & audio state context
│   ├── data/
│   │   └── info.ts                # Centralized portfolio content & links
│   ├── hooks/
│   │   └── useKonamiCode.ts       # Keyboard & PAD Konami code detector
│   ├── lib/
│   │   ├── consoleAudio.ts        # Web Audio API retro SFX synthesizer
│   │   └── utils.ts               # Utility helpers
│   ├── App.tsx                    # Section routing inside ConsoleShell
│   └── index.css                  # Theme CSS variables & utility styles
├── index.html                     # SEO, Open Graph, Twitter Card & font preconnects
├── package.json
├── pnpm-workspace.yaml            # Restricts postinstall scripts to esbuild only
└── vite.config.ts                 # Path aliases & manual chunk splitting
```

---

## Local Development

### Prerequisites

- **Node.js** `>= 22.22.0`
- **pnpm** `11.x` (install via `corepack enable` or `npm install -g pnpm`)

### Setup & Run

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Start the local dev server:**
   ```bash
   pnpm run dev
   ```
   Open the local URL printed by Vite (typically `http://localhost:5173`).

### Available Scripts

| Command | Description |
| :--- | :--- |
| `pnpm run dev` | Starts the Vite development server with HMR. |
| `pnpm run build` | Runs TypeScript type-checking (`tsc -b`) and builds the production bundle to `dist/`. |
| `pnpm run preview` | Serves the production build locally for final inspection. |
| `pnpm run lint` | Runs ESLint across the codebase. |

---

## Customization

All portfolio data (name, role, bio, experience, education, certifications, skills, languages, and social links) is centralized in `src/data/info.ts`. Update that file and replace the images in `public/` to adapt the template to your own profile.

---

## Security & Deployment

- **Supply-Chain Hardening:** Dependency build scripts are blocked by default via `pnpm-workspace.yaml`, explicitly allowing only `esbuild`.
- **Automated Deployment:** Pushing to `main` triggers `.github/workflows/deploy.yml`, which installs dependencies using `pnpm install --frozen-lockfile`, builds the static bundle, and deploys to GitHub Pages.

---

## License

This repository uses a split license to keep the code open source while protecting personal media:

- **Source Code (`src/`, config, styles, build scripts):** Licensed under the [MIT License](./LICENSE). You are free to use, modify, and adapt the code as a template for your own portfolio.
- **Personal Images & Media (`public/original/*`, `public/avatares/*`, including `profile.webp`):** **All Rights Reserved** — see [`public/LICENSE`](./public/LICENSE). These assets are **not** covered by the MIT License and may not be copied, redistributed, or reused without explicit written permission. If you fork this template, please replace all images and personal data in `src/data/info.ts` with your own.
