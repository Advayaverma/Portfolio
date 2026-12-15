# Advaya Verma — Portfolio Passport

A tactile archival-passport developer portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**. It adapts automatically between a mobile story-style passport booklet and a widescreen scrollable desktop portfolio while keeping all content grounded in a single data module.

## Modes & Features

- **Automatic Device Detection (`src/hooks/useDeviceMode.ts`)**
  - Detects viewport width (`max-width: 767px`) and primary input (`pointer: coarse`) to render the dedicated mobile or desktop experience automatically, with a header toggle (`Passport Story` ↔ `Desktop view`) to switch anytime.
- **Mobile Story Passport (`src/components/mobile/MobileStoryView.tsx`)**
  - **9-Chapter Story Flow:** Segmented top progress bar, keyboard (`ArrowLeft` / `ArrowRight` / `Space`) and tap navigation, and a floating bottom pill footer.
  - **Interactive Leather Cover & 3D Spine Flips:** Espresso leather passport cover with a radial sunburst, guilloche rosette, and tilt-to-open transition into a two-page booklet featuring CSS 3D `rotateX` page flips.
  - **Flagship Archway & 13 Passport Stamps:** Gold portal archway with 5 floating milestone cards, 13 vector rubber-ink stamps (10 shipped projects + 3 certifications), experience/education spread, MRZ summary footer, and light astrolabe contact page.
  - **All Sections View (`ArchiveHubView.tsx`):** Quick switch to a single-page readable archive of all bio, skills, projects, experience, education, certifications, and resume download.
- **Widescreen Desktop Portfolio (`src/components/desktop/DesktopPortfolioView.tsx`)**
  - **Scroll Progress & Keyboard Navigation:** Top scroll-progress hairline, sticky section navigation (`1`–`6` key shortcuts), and scroll-reveal transitions respecting `prefers-reduced-motion`.
  - **Asymmetric Identity Hero:** Bio, links, and resume CTA alongside an interactive passport card that toggles between open identity/summary pages and the closed leather cover.
  - **Archway + Live Dossier Inspector:** Select any of the 5 flagship archway cards to preview its full engineering highlights and stack live.
  - **Capabilities Ledger, Filterable Stamp Grid & Open-Book Track Record:** 6 skill domains, filterable 13-stamp matrix (`All`, `Projects`, `Certifications`), side-by-side experience & academic ledger, and light astrolabe contact footer.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6** — development server and production bundling
- **Tailwind CSS v4** (`@tailwindcss/vite`) — styling and design tokens
- **Framer Motion** — 3D page flips, drawers, and scroll transitions
- **Lucide React** — line iconography
- **Vitest** + **Testing Library** + **ESLint** — unit/integration tests and linting

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)

### Install & Run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Scripts

```bash
npm run dev      # start local Vite dev server
npm run build    # type-check and build production bundle to dist/
npm run lint     # run ESLint with zero warnings allowed
npm test         # run Vitest test suite
npm run preview  # preview production build locally
```

## Project Structure

```text
public/
├── Advaya_Verma_resume.pdf       # Resume PDF served at /Advaya_Verma_resume.pdf
└── favicon.svg                   # Passport seal favicon

src/
├── components/
│   ├── archive/                  # ArchiveHubView (single-page reader)
│   ├── artwork/                  # PassportCoverArt, PassportStampSvg, ArchwayHighlights, AstrolabeOutro, PortraitAndSeals
│   ├── desktop/                  # DesktopPortfolioView (widescreen scrollable UI)
│   ├── mobile/                   # MobileStoryView (9-chapter story UI)
│   ├── modals/                   # DetailDrawer (projects, skills, bio, experience, education, certs)
│   └── passport/                 # PassportBooklet (3D flip engine) & PassportSpreads
├── data/
│   ├── portfolio.ts              # Canonical personal, project, skill, experience, education & cert data
│   └── passportMapping.ts        # Maps portfolio.ts into archway highlights, 12 stamps & chapters
├── hooks/
│   └── useDeviceMode.ts          # Automatic mobile vs. desktop detection hook
├── App.tsx                       # Dual-view router
├── App.test.tsx                  # Mobile & desktop integration tests
└── index.css                     # Archival paper/leather tokens, typography & 3D helpers
```

## Updating Content

All portfolio copy, links, projects, skills, experience, education, and certifications live in **`src/data/portfolio.ts`**, with presentation metadata (stamp shapes/inks and archway rankings) in **`src/data/passportMapping.ts`**. To update the downloadable resume, replace `public/Advaya_Verma_resume.pdf` or update `profile.resumeFile` in `src/data/portfolio.ts`.
