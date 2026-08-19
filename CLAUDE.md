# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is **npm** (`package-lock.json` is the source of truth, despite the README mentioning others and a `pnpm.overrides` block in `package.json`).

```bash
npm run dev     # start Next.js dev server at http://localhost:3000
npm run build   # production build
npm start       # serve the production build
npm run lint    # ESLint (flat config, next/core-web-vitals)
```

There is **no test framework** configured — no test runner, no test files.

## Architecture

Single-page personal portfolio (French UI) for Anes Hannachi, built on **Next.js 16 App Router**. The codebase is **JavaScript** (`.jsx`/`.js`), not TypeScript — `tsconfig` does not exist (only `jsconfig.json` for the `@/*` → `src/*` path alias), and `next.config.mjs` sets `typescript.ignoreBuildErrors: true`. Do not add type annotations; match the existing JS style.

### Routes (`src/app/`)
- `page.jsx` — the home page; composes every section component in order (Hero → About → Projects → Skills → Parcours → Footer).
- `projects/page.jsx` — a standalone "all projects" page that reuses `<Projects />`.
- `projects/[slug]/page.jsx` — server component that awaits `params` and passes `slug` to `<ProjectDetail />`.
- `layout.js` — root layout; loads the Nunito font as `--font-nunito`, hardcodes the dark theme (`lang="fr"`, `bg-[#05050f]`, `text-[#e2e8f0]`), and holds site metadata.

### Cross-cutting patterns (read these before editing)

**Contact modal is state-lifted per page, not global.** Every page that shows the navbar owns its own `const [isContactOpen, setIsContactOpen] = useState(false)`, renders `<ContactModal isOpen={...} onClose={...} />` itself, and passes `onContactClick` down to `<Navbar>` (and `<About>`). This is duplicated in `page.jsx`, `projects/page.jsx`, and `ProjectDetail.jsx` — adding the modal to a new page means repeating this wiring.

**The contact form does not send anything.** `ContactModal.handleSubmit` only sets local `submitted` state, clears the fields, and auto-closes after 2.5s — there is no backend, API route, or email service. Real contact happens through the `mailto:na_hannachi@esi.dz` and GitHub links inside the modal.

**Project data lives in two places and must be kept in sync.** The card list is a `projects` array in `Projects.jsx`; the detail-page content is a separate `projectData` object in `ProjectDetail.jsx`. Both are keyed by the same `slug`. The `techIcons` map (tech name → `{ icon, color }`) is also **duplicated** in both files (the `ProjectDetail` copy has extra entries). Editing a project usually means touching both files.

**Navbar anchor links adapt to the current route.** `Navbar` uses `usePathname()` and a `sectionHref(anchor)` helper that prefixes anchors with `/` when not on the home page (`#about` → `/#about`), so in-page links still work from sub-pages. Section anchors are defined as `id="..."` on each section component: `hero`, `about`, `projects`, `skills`, `parcours`. There is no `#contact` section — "Contact" is the modal.

### Styling
- **Tailwind CSS v4** via `@tailwindcss/postcss`. There is **no `tailwind.config`** — theme + globals are defined in `src/app/globals.css` using `@import "tailwindcss"` and `@theme inline`.
- Reusable custom classes live in `globals.css`: `.gradient-text`, `.btn-primary`, `.btn-secondary`, `.glass`, `.card-hover`, `.timeline-line`, plus `.animate-float` / `.animate-pulse-glow` / `.animate-scroll-left` keyframe animations. Prefer these over re-inventing styles.
- Brand palette (frequently written as arbitrary values like `bg-[#05050f]`): background `#05050f`, foreground `#e2e8f0`, and the signature blue→purple gradient `#3B82F6 → #8B5CF6`.
- Icons: `react-icons` (Si/Fa/Tb/Go families) for tech badges and social links; `lucide-react` (mainly `ArrowUpRight`) for UI chrome.

### Animation
GSAP is imported directly (`import { gsap } from 'gsap'`) and driven imperatively via refs + `useEffect` — see `About.jsx` (particle/tilt/spotlight/magnetism card effects) and `Navbar.jsx` (mobile menu expand/collapse). All interactive components are `'use client'`.

## Gotchas

- **`MagicBento.jsx` and `BentoAbout.jsx` are unused** — nothing imports them. `About.jsx` reimplements the MagicBento particle effect inline. Don't assume they're wired in.
- **shadcn is configured but not used.** `components.json` defines aliases (`@/components/ui`, `@/lib/utils`, `@/components/ui`) and `iconLibrary: lucide`, but none of those directories exist and there is no `cn()` helper. If you add shadcn components you'll need to create `src/lib/utils` and install the missing deps first.
- **Images are unoptimized** (`next.config.mjs` → `images.unoptimized: true`); `next/image` optimization is off. Some `<img>` tags reference public assets with a relative `./` path (e.g. `./aneslogo.png` in `Navbar.jsx`).
- All user-facing copy is in **French** — keep new strings in French.
