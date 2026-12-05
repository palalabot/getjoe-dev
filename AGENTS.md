# getjoe.dev

Personal portfolio site of Joe Palala, a senior full-stack engineer who works across the stack (most at home in Laravel, Next.js and Node.js; not tied to one tool). It shows selected projects and a one-page resume.

## Stack

Next.js 16 (App Router, `src/app`), React 19, Tailwind CSS 4, plain JavaScript with JSDoc types, checked by `tsc` (no `.ts` files). Lint with Biome, format with Prettier.

## Commands

- `pnpm dev`: dev server
- `pnpm build`: production build (run before committing)
- `pnpm lint`: Biome lint
- `pnpm typecheck`: `tsc` over the JSDoc types (strict, `checkJs`); run it with the build before committing
- `pnpm format`: Prettier (2-space indent); `pnpm format:check` to verify

## Layout

- `src/app/page.js`: homepage, project cards from `_data/projects.js`
- `src/app/resume/page.js`: one-page resume, rendered from `_data/resume.json`
- `src/app/resume.json/route.js`: serves the same JSON at `/resume.json`
- `src/app/ai-assisted-sdlc/page.js`: short summary of the AI-assisted SDLC approach, drawn from the Bayanihan page. Keep it consistent with that page and make no claims of results.
- `src/app/_components/`: shared components (`ProjectCard`, `TerminalBackdrop`)
- `src/app/globals.css`: theme tokens (light and dark) and print styles

## Conventions

- Content lives in `_data/`. Edit `resume.json` or `projects.js`, not the pages. Their shapes are typed in `_data/types.js`; `pnpm typecheck` fails if the content does not match.
- Add JSDoc types to new components, props and data (`@param`, `@type`, `@typedef`). Keep files as `.js`/`.jsx`.
- The "Download Resume" button at the top of `/experience` opens `/resume?download=1`, which triggers the browser print dialog (Save as PDF). Keep the resume print-friendly and on one page.
- Keep the design minimal and readable. Use the theme tokens in `globals.css`, not hard-coded colors, except on the resume page, which is intentionally plain white.
- No phone number or home address in `resume.json`. The file is served publicly.
- Commits: short single-line messages, no body.

## SEO

- Main target is the name "Joe Palala".
- Each page needs its own `metadata` (title under 60 chars, name first; description under 155) and one `<h1>`.
- New routes go in `src/app/sitemap.js`. JSON-LD lives in `page.js`; `robots.js` and `opengraph-image.js` are in `src/app`.
- Content comes from `_data/` only. Never invent employers, dates, titles, stats or rankings.
- Real HTML text, descriptive link text, no AI filler ("delve", "passionate"). No phone or address in JSON-LD either.
- The terminal backdrop is client-only (`public/terminal.json`) so it stays out of the indexed HTML. Keep decorative text out of SSR.

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
