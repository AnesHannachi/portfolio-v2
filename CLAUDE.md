# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is **npm** (`package-lock.json` is the source of truth, despite the README mentioning others and a `pnpm.overrides` block in `package.json`).

```bash
npm run dev     # start Next.js dev server at http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

- `npm run lint` **does not work**: `eslint.config.mjs` exists, but `eslint` and `eslint-config-next` are not installed.
- There is **no test framework**. Check changes with a production build and in the browser, on phone and desktop widths.

## Architecture

Single-page personal portfolio (French UI) for Anes Hannachi, built on **Next.js 16 App Router**. The codebase is **JavaScript** (`.jsx`/`.js`), not TypeScript: there is no `tsconfig`, only `jsconfig.json` for the `@/*` → `src/*` alias. Do not add type annotations; match the existing JS style.

### Routes (`src/app/`)
- `page.jsx`: the home page; composes the sections in order (Hero → About → Projects → Skills → Parcours → Footer).
- `projects/page.jsx`: the "Tous les projets" page. Server component that reads `?q=` and renders `<AllProjects initialQuery>`.
- `projects/[slug]/page.jsx`: server component that awaits `params` and passes `slug` to `<ProjectDetail />`. This page has no navbar and no contact window.
- `layout.js`: root layout; loads the fonts, sets `lang="fr"`, restores the saved theme before first paint, and holds the site metadata.

### Data (`src/data/`)
- `projects.js`: **single source for all projects**, used by the binder, the "Tous les projets" page and the detail pages. Also exports `getProject`, `searchProjects` and `projectsView`.
- `contact.js`: e-mail, GitHub and phone. Import these constants instead of retyping the values. `Footer.jsx` keeps its own links.

### Adding or editing a project
1. Edit the entry in `projects.js`; the header comment there explains the image fields. Null or empty fields are hidden on the site.
2. `stack` is the short list shown on cards and in the binder; `fullStack` is the full list on the detail page. Search looks at the title, category, type, description and both lists.
3. Give every new technology an icon in the `techIcons` map of `TechBadge.jsx`, otherwise its badge shows text only.
4. Add it to `webSkills` or `aiSkills` in `Skills.jsx` too, with **exactly the same name**: clicking a logo searches projects for that name.
5. Put screenshots in `public/projects/` as `.webp`. Without `image`, `ProjectVisual.jsx` draws the SVG registered for the slug in `illustrations`.

### Cross-cutting patterns (read these before editing)

**Technology links.** `page.jsx` holds `techFilter`. Clicking a technology in About or Skills sets it to a new `{ tech }` object, so clicking the same one twice still works; `Projects` then fills its search and scrolls to the binder. In `Skills.jsx`, `noLink: true` (Git, GitHub) keeps the hover colour but makes the logo non-clickable, because those tools are used in every project.

**Returning from a detail page.** `projectsView` in `projects.js` is a mutable in-memory object that remembers the open tab, the search and the page the visitor came from. It resets on reload. `/#projet-<slug>` opens the binder on that project.

**The contact window is state-lifted per page, not global.** `page.jsx` and `AllProjects.jsx` each own `isContactOpen`, render `<ContactModal isOpen onClose />` and pass `onContactClick` down. Adding it to another page means repeating this wiring.

**Contact messages go through Web3Forms.** `ContactModal` posts from the browser to their API with `WEB3FORMS_KEY` (`contact.js`), a public key tied to the owner's mailbox, and confirms in the same window. The visitor's address becomes the reply-to. There is no backend or API route. If sending fails, the visitor can still use Gmail, their mail app (`mailto:`) or copy the message; messages too long for a link must be pasted. In tests, intercept `api.web3forms.com` so that no real e-mail is sent.

**Navbar anchors adapt to the route.** `sectionHref(anchor)` prefixes anchors with `/` when not on the home page. Section ids: `hero`, `about`, `projects`, `skills`, `parcours`. There is no `#contact` section.

**View transitions.** The project image animates between card and detail page through React's `<ViewTransition>` (`experimental.viewTransition` in `next.config.mjs`), with the shared name `visuel-<slug>`.

### Styling
- **Tailwind CSS v4** via `@tailwindcss/postcss`, with **no `tailwind.config`**: theme and shared classes are in `src/app/globals.css`. Its custom classes are unlayered, so they **win over Tailwind utilities** (`.btn-primary` needs `!flex`, for example).
- **No gradients**: the owner wants solid colours.
- **The accent colour is chosen by the visitor** (`ColorPicker` in `Hero.jsx` sets the CSS variables). Never hardcode the brand blue; use:
  - `accent` (`text-accent`, `border-accent`): text, lines, outlines
  - `btn` (`bg-btn`): filled areas under white text
  - `deep`: hover state of filled areas
- **Dark and light themes.** Dark is the default; `ThemeToggle.jsx` (in the navbar) sets `data-theme="light"` on `<html>` and saves the choice in `localStorage`. The palette is a set of CSS variables in `globals.css`, one block per theme:
  - Use the tokens (`bg-page`, `text-ink`, `text-body`, `text-soft`, `text-muted`, `bg-panel`, `border-line`…), never `text-white` or a hex value, except on `bg-btn` areas and other surfaces that look the same in both themes.
  - A new token goes in both theme blocks and in `@theme inline`.
  - The light background is tinted from `--btn`, so it follows the colour chosen by the visitor. In light mode `--accent` takes the value of `--btn` for contrast.
  - The navbar (`.card-nav`), Skills (`.dark-band`) and technology badges stay dark in both themes. The binder pages look the same in both themes: pale paper tinted from `--btn` (`paper` tokens), with a `deep` cover.
  - Check every visual change in both themes and with the four colours.
- **Fonts are local** (`src/app/fonts/`, via `next/font/local`): Syne for headings (`font-display`), Nunito for the rest. The files are Latin only. Do not go back to `next/font/google`, which made builds fail intermittently.
- Icons: `react-icons` for brands, `lucide-react` for UI. Multicolour logos shown on hover in Skills are in `ColorLogos.jsx`.

### Responsive layout
- Use `.wrap` (92% wide, 80rem max) for every section so all edges line up with the navbar, plus `.section-y`, `.title-section` and `.title-page`.
- Size things in **rem**, percentages or `clamp()`, not fixed px: above 1920px the root font size grows, and px sizes would not follow.
- Keep touch targets around 44px high (`min-h-11`), and check phones in landscape as well.

### Animation
- Most animation is CSS (keyframes in `globals.css`) or the Web Animations API. **GSAP is used only by `Navbar.jsx`** for the mobile menu.
- Respect `prefers-reduced-motion`: `globals.css` disables CSS animations, but JavaScript-driven motion must check it itself.
- `TURN_DURATION` in `Projects.jsx` must match the `.binder-leaf` duration in `globals.css`.

## Gotchas

- **`MagicBento.jsx` and `BentoAbout.jsx` are unused**: no page imports them.
- **shadcn is configured but not used.** `components.json` points to folders that do not exist, and there is no `cn()` helper.
- **Images are unoptimized** (`images.unoptimized: true`): compress them before adding them.
- **Type errors do not fail the build** (`typescript.ignoreBuildErrors: true`).
- All user-facing copy is in **French**; keep new strings in French.
