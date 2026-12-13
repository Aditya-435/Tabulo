# Tabulo — Invoicing & Cash-Flow Dashboard

Tabulo is a frontend-only SaaS invoicing concept for independent studios and small businesses. It combines a public marketing website with a mock authenticated workspace for viewing business performance, managing invoices and updating account preferences.

The interface uses sample data and browser storage. **There is no backend or external database.** Authentication and persistence are demonstrations for this assessment, not production-secure services.

## Setup

### Requirements

- Node.js 18 or later
- npm
- A modern browser

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open the local URL printed by Vite in your terminal (normally `http://localhost:5173`).


## Pages and routes

| Route | Page | Description |
|---|---|---|
| `/` | Marketing landing page | Public product page with hero, social proof, features, how it works, testimonials, pricing, FAQ and final call to action. |
| `/login` | Login | Mock login form with field validation and password visibility control. |
| `/signup` | Sign up | Mock account creation with validation and password-strength feedback. |
| `/dashboard` | Overview | KPI cards, monthly revenue chart, invoices-sent chart and recent activity. Requires a local mock session. |
| `/dashboard/invoices` | Invoices | Invoice table with search, status filtering, column sorting, pagination, create/edit modal and delete confirmation. |
| `/dashboard/settings` | Settings | Profile editing, avatar preview, notification preferences, theme preference and demo error-state control. |
| `*` | Not found | Custom 404 page for unknown routes. |

Dashboard routes are protected. Logged-out visitors are redirected to Login; authenticated visitors are directed to the dashboard when they visit the guest-only authentication routes.

## Demo behaviour and data storage

- Landing-page content, dashboard metrics, chart series and initial invoice records are defined in `src/data/`.
- Invoice create, update and delete operations are handled by the mock API in `src/lib/api.js` and persisted in browser `localStorage`.
- Mock account/session information is managed by `src/context/AuthContext.jsx`.
- Theme preference is managed by `src/context/ThemeContext.jsx` and remembered in `localStorage`.
- Profile and notification preferences are stored locally by the Settings page.
- The Settings page includes a developer option to simulate request errors so that error and retry states can be reviewed.

This is demonstration authentication only. It does not provide server-side identity verification, secure password storage, authorization or multi-device synchronization. Do not use real credentials or sensitive information.

To reset the demo data, clear this site's local storage in your browser's Developer Tools and reload the app. This removes the locally saved mock session, invoices, theme and preferences.

## Technology stack

- React 18
- Vite 5
- React Router DOM 6
- CSS Modules and CSS custom properties
- Recharts
- Lucide React
- React Context API
- Browser `localStorage` for mock persistence

## Design tokens

The design tokens are defined in `src/styles/tokens.css`. The token reference for design handoff is also available in `docs/figma/tokens.json`.

### Typography

| Token | Value | Use |
|---|---|---|
| Display | Instrument Serif | Large marketing headlines, section headings and prominent KPI values. |
| Sans | Inter Tight | Interface text, body copy, forms, tables and navigation. |
| Mono | JetBrains Mono | Eyebrows, small labels, invoice identifiers and numeric details. |

Font sizes use a modular scale:

| Token | Size |
|---|---:|
| `--fs-xs` | 12px |
| `--fs-sm` | 14px |
| `--fs-base` | 16px |
| `--fs-md` | 18px |
| `--fs-lg` | 20px |
| `--fs-xl` | 24px |
| `--fs-2xl` | 32px |
| `--fs-3xl` | 40px |
| `--fs-4xl` | Fluid, approximately 40–56px |
| `--fs-5xl` | Fluid, approximately 48–88px |

Line heights: tight `1.05`, snug `1.25`, body `1.55`. Font weights: 400, 500, 600 and 700.

### Colour palette

The interface uses a Wordle-inspired palette of paper-like neutrals, charcoal, correct-answer green and present-letter yellow. These are the design-token values for the current palette.

**Light theme**

| Token | Value | Purpose |
|---|---|---|
| Background | `#F8F8F8` | Main page canvas |
| Surface | `#FFFFFF` | Cards and input surfaces |
| Surface 2 | `#F0F0F0` | Secondary surfaces and hover backgrounds |
| Surface 3 | `#E4E5E6` | Deeper neutral surface |
| Text | `#202124` | Primary text |
| Muted text | `#5F6368` | Secondary text |
| Subtle text | `#70757A` | Supporting labels |
| Border | `#D3D6DA` | Standard dividers and borders |
| Strong border | `#AEB3B8` | Emphasized borders |
| Accent / correct green | `#6AAA64` | Primary accent and positive feedback |
| Accent hover | `#5B9955` | Hover state |
| Accent soft | `#E5F0E3` | Soft green background |
| Yellow / present | `#C9B458` | Secondary highlight and chart bars |
| Danger | `#B45353` | Destructive/error feedback |
| Info | `#496B91` | Informational feedback |

**Dark theme**

| Token | Value | Purpose |
|---|---|---|
| Background | `#121213` | Main page canvas |
| Surface | `#1A1A1B` | Cards and input surfaces |
| Surface 2 | `#242426` | Secondary surfaces |
| Surface 3 | `#343436` | Deeper neutral surface |
| Text | `#F8F8F8` | Primary text |
| Muted text | `#C5C6C8` | Secondary text |
| Subtle text | `#A4A6A8` | Supporting labels |
| Border | `#3A3A3C` | Standard dividers and borders |
| Strong border | `#56585A` | Emphasized borders |
| Accent / correct green | `#6AAA64` | Primary accent and positive feedback |
| Accent hover | `#7FBD78` | Hover state |
| Accent soft | `#203321` | Soft green background |
| Yellow / present | `#C9B458` | Secondary highlight and chart bars |
| Danger | `#D47777` | Destructive/error feedback |
| Info | `#8DAAC8` | Informational feedback |

Status treatments also use labels and visual markers so meaning is not communicated by colour alone.

### Spacing

The layout follows an 8px spacing system, with a 4px half-step for small optical adjustments.

| Token | Value |
|---|---:|
| `--space-0-5` | 4px |
| `--space-1` | 8px |
| `--space-2` | 16px |
| `--space-3` | 24px |
| `--space-4` | 32px |
| `--space-5` | 40px |
| `--space-6` | 48px |
| `--space-8` | 64px |
| `--space-10` | 80px |
| `--space-12` | 96px |
| `--space-16` | 128px |

### Radius, layout and motion

- Border radius: 2px, 4px, 8px, 12px and pill (`999px`).
- Main content max width: `1200px`.
- Navigation height: `64px`.
- Sidebar width: `248px`; collapsed width: `72px`.
- Motion durations: `120ms`, `200ms` and `360ms`.
- Motion uses ease-out and ease-in-out timing curves and respects reduced-motion preferences.

### Shadows and charts

The interface uses restrained neutral shadows for elevation, plus small hard-offset shadows on selected tactile elements. Chart tokens define the green line, pale green fill, yellow bars, neutral gridlines and muted axis labels. Theme-specific values are defined in `src/styles/tokens.css`.

## Project structure

```text
Product_Dashboard/
├── public/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   ├── brand/
│   │   ├── dashboard/
│   │   ├── landing/
│   │   └── ui/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── layouts/
│   ├── lib/
│   ├── pages/
│   ├── routes/
│   └── styles/
├── index.html
├── package.json
└── vite.config.js
```

## Deployment

The project is configured for a Vite static build and includes a `vercel.json` configuration. Import the repository into Vercel, use the project root as the Root Directory if the repository contains this project folder, set the build command to `npm run build`, and set the output directory to `dist`.

No environment variables or database credentials are required for the current frontend-only demo.
