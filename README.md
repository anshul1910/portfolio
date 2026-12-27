# Anshul Dhiman — Portfolio

A personal portfolio built with React 19, TypeScript, Vite, Tailwind CSS v4, and Framer Motion.

**Live site:** [anshuldhiman-dev.vercel.app](https://anshuldhiman-dev.vercel.app/)

---

## Features

- **Ledger-style design system** — paper-and-ballpoint-blue palette, Bricolage Grotesque / Instrument Sans / IBM Plex Mono, sticky left-rail section titles
- **Dark / light theme** — persisted to `localStorage`, no flash on load
- **Hero** — heavy condensed name, typing effect, and a tilted "Developer profile" sheet that straightens on hover, with count-up figures
- **About** — summary, fact list and an education/career timeline
- **Experience** — expandable role rows (native `<details>`, keyboard friendly)
- **Skills** — grouped by category
- **Projects** — cards with real light/dark screenshots, cursor spotlight, GitHub and live links
- **Contact** — form built with React Hook Form + Zod validation, wired to [EmailJS](https://emailjs.com) (falls back to a `mailto:` link if EmailJS isn't configured)
- **Accessible by default** — skip link, visible focus states, semantic markup, reduced-motion support
- **Route-based code splitting** for the 404 page

## Tech Stack

| Category           | Tools                      |
| ------------------ | -------------------------- |
| Framework          | React 19, TypeScript, Vite |
| Styling            | Tailwind CSS v4            |
| Animation          | Framer Motion              |
| Routing            | React Router               |
| Forms & Validation | React Hook Form, Zod       |
| Data Fetching      | TanStack Query             |
| Notifications      | Sonner                     |
| Email              | EmailJS                    |
| Icons              | Lucide React, React Icons  |

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/anshul1910/portfolio.git
cd portfolio
npm install
```

### Environment Variables

The contact form uses [EmailJS](https://emailjs.com) to send messages without a backend. Copy `.env.example` to `.env` and fill in your own credentials:

```bash
cp .env.example .env
```

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Get these from your [EmailJS dashboard](https://dashboard.emailjs.com/) — Email Services for the service ID, Email Templates for the template ID, and Account → General for the public key. Your EmailJS template should reference these variable names: `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`.

If left unset, the form still works — it falls back to opening the visitor's email client with a pre-filled message instead of sending directly.

### Run locally

```bash
npm run dev
```

### Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── layout/       # Navbar, Footer, MainLayout
│   ├── sections/      # One folder per page section (hero, about, experience, skills, projects, contact)
│   ├── shared/        # Section (ledger rail), CountUp, BrandIcons
│   └── ui/            # Reusable design-system primitives (Button, etc.)
├── contexts/           # ThemeProvider
├── data/               # All site content — profile.ts, experience.ts, projects.ts, skills.ts, about.ts
├── hooks/               # useActiveSection, useRotatingText, useTheme
├── pages/               # HomePage, NotFoundPage
├── services/            # contact.ts (EmailJS integration)
├── types/               # Shared TypeScript interfaces
└── utils/               # cn.ts, contactSchema.ts
```

To update site content — name, bio, work history, projects, skills — edit the files in `src/data/`. Nothing else needs to change; every section reads from there.

Other files to keep in sync when content changes:

- `public/Anshul_Dhiman_Resume.pdf` — the resume behind the Download buttons (path set in `profile.resumeUrl`)
- `public/projects/` — project screenshots (light and dark). Retake them if the UI they show changes
- `public/og-image.png` — social preview image (1200×630)

## Deployment

This project is a static Vite build and deploys cleanly to Vercel, Netlify, or any static host. Remember to set the `VITE_EMAILJS_*` environment variables in your hosting provider's dashboard, not just locally.

## License

This project is my personal portfolio and is not licensed for reuse. Feel free to look through the code for inspiration, but please don't copy the content or design wholesale.

## Contact

- Email: anshuldhiman1910@gmail.com
- LinkedIn: [linkedin.com/in/anshuldhiman19](https://linkedin.com/in/anshuldhiman19)
- GitHub: [@anshul1910](https://github.com/anshul1910)
