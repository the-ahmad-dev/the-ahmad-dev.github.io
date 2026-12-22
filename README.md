# Ahmad Ali — portfolio

Static portfolio site built with Next.js (App Router), TypeScript, Tailwind CSS 4, Motion and Lucide.
It is exported to plain HTML and served from GitHub Pages. There is no backend or database.

## Development

```bash
npm ci          # install exactly what package-lock.json specifies
npm run dev     # local development server
npm run lint
npm run typecheck
npm run build   # static export to ./out
npm run check:content   # scan source and ./out for disallowed content
npm run check:export    # verify the shape of ./out
```

Requires Node.js 20.9 or later.

## Structure

- `app/` routes and the root layout
- `components/` `ui/` (shared), `layout/` (shell), `home/` (homepage sections), `diagrams/` (illustrations)
- `content/` typed public content
- `lib/` small utilities; `styles/` design tokens; `scripts/` repository checks
