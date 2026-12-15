# CLAUDE.md

## All green lights

This is an all-green-lights project. Deploy: Railway (project "Portfolio") builds and deploys on push to main.

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Ecosystem

This repo is one of three that form the Tech with Seth product loop. They are separate GitHub repos (`sethdavis512/<name>`) checked out side by side under `~/repositories/`; a skill in one repo cannot invoke one in another, so each stage runs from its own repo.

| Repo | Role | Public? |
| --- | --- | --- |
| `tws-press` | Internal PDF press. Authors guides as MDX, exports Letter PDFs, publishes them to Polar. | **No.** Internal tool only. Never link to it, name it in nav, or present it as a site anywhere public. |
| `tech-with-seth` | Storefront at techwithseth.com. Lists products under `/digital-goods` with Polar checkout links. | Yes |
| `portfolio` | Seth's portfolio at sethdavis.tech. Points at techwithseth.com for anything for sale; sells nothing itself. | Yes |

**Flow:** `new-guide` -> `ship-guide` -> `sell-guide` (all in tws-press) -> `showcase-product` (in tech-with-seth) -> the portfolio links to the listing. A re-edition reruns `sell-guide` (same Polar product, same checkout link) and then `showcase-product` in refresh mode; the portfolio needs no change unless a slug it links to is archived.

**Source of truth per product:**

- Slug, Polar product and checkout URL, edition history: tws-press `published/polar/<slug>.json` (committed).
- Marketing copy, features, cover, and `status`: tech-with-seth `app/content/products/<slug>.mdx`. The product slug equals the guide slug.
- The portfolio holds no product data. It links to `https://techwithseth.com/digital-goods`, or to `/digital-goods/<slug>` only when that product is `PUBLISHED` there (`ARCHIVED` detail pages 404).

**Rules:**

- Links flow outward from the press and never back. PDFs and both sites may link to techwithseth.com and sethdavis.tech; nothing links to tws-press.
- Carry the slug, checkout URL, and `-web` cover across repos by hand (or from `published/polar/<slug>.json`); do not retype or invent them.
- When pushing either public site, fetch and rebase first, never force-push.

## Commands

```bash
# Development
bun run dev

# Type checking
bun run typecheck

# Tests (vitest)
bun run test

# Build
bun run build
```

## Architecture

React Router v7 app with SSR, served via Hono adapter. Content lives as local MDX and TypeScript data files.

- Config-based routing in `app/routes.ts`
- Routes in `app/routes/` wrapped by `wrapper.tsx` layout
- Content as MDX files in `app/content/work/`, `app/content/til/`, `app/content/slides/`
- Structured data as TypeScript files in `app/content/data/`
- Content loads through collections (`works`, `tils`, `decks` from `~/content`), all built on `createCollection` in `app/content/collection.ts`. See `GLOSSARY.md` for Collection, Draft and Moved slug
- Components use CVA (Class Variance Authority) with tailwind-merge configured in `app/cva.config.ts`

## Content Structure

```
app/content/
  work/*.mdx          # Work/project items (frontmatter + optional MDX body)
  til/*.mdx            # TIL posts (frontmatter + MDX body)
  data/about-facts.ts  # About page facts
  data/quotes.ts       # Motivational quotes
  data/values.ts       # How I Work values
  data/resume.ts       # Resume (verbatim copy from tws-press; see "Resume" below)
  data/testimonials.ts # Client testimonials
  types.ts             # TypeScript interfaces for content
  collection.ts        # Collection core: published(), bySlug(), paths(); drafts, sorting, slugs
  works.ts             # Work collection (MDX glob) + moved work slugs
  tils.ts              # TIL collection (MDX glob) + moved TIL slugs
  decks.ts             # Deck collection + slide navigation
  prerender-paths.ts   # Second adapter: raw MDX + yaml, used by react-router.config.ts
```

The slug is always the filename (or deck folder name); frontmatter has no `slug` field. A `status: "DRAFT"` item is left out of listings, the sitemap and prerendering, and 404s in production, but renders at its URL in `bun run dev`. `prerender-paths.test.ts` fails if the prerender adapter and the app collections disagree.

## Resume

The resume has one source of truth: `app/content/resume/resume.ts` in tws-press. That repo renders it to the PDF (`bun run resume:export`), which writes `~/Library/CloudStorage/Dropbox/resume/seth-davis-resume.pdf`; Dropbox syncs it to the shared link in `RESUME_URL` (`app/routes/resume.tsx`), so the link never changes.

- `/resume` on this site renders `app/content/data/resume.ts`, a verbatim copy of that file. Never edit the copy here: edit tws-press, export the PDF, then copy the file over (`cp ../tws-press/app/content/resume/resume.ts app/content/data/resume.ts`) so the site and the PDF always match.
- Past job titles are the official ones. Positioning (the target title) lives only in `headline` and `summary`, and `ContentStyles.CURRENT_JOB_TITLE` in `app/constants.ts` should match `headline`.
- The "Community & Ongoing Learning" block is site-only and stays in the route.
- Spell it "frontend" ("Frontend" in titles, as in "Senior Frontend Engineer"), never "front-end" or "front end". This applies to all site copy, not just the resume.

## Key Patterns

### Route Components (React Router 7)

```typescript
import type { Route } from './+types/routename';

export function loader({ request, params }: Route.LoaderArgs) {
    // Return serializable data only
    return { data };
}

export default function RouteComponent({ loaderData }: Route.ComponentProps) {
    // Access data via props, NOT useLoaderData hook
    return <div>{loaderData.data}</div>;
}
```

### MDX Content in Routes

MDX components cannot be returned from loaders (not serializable). Access them at module scope:

```typescript
import { works } from '~/content';
import { MdxContent } from '~/components/MdxContent';

export function loader({ params }: Route.LoaderArgs) {
    const lookup = works.bySlug(params.slug!);
    if (lookup.kind === 'moved') throw redirect(lookup.to, 301);
    if (lookup.kind === 'missing') throw new Response('Not Found', { status: 404 });
    return { work: { ...lookup.item.frontmatter, slug: lookup.item.slug } }; // serializable only
}

export default function WorkDetail({ loaderData }: Route.ComponentProps) {
    const lookup = works.bySlug(loaderData.work.slug); // get the MDX body at render time
    return lookup.kind === 'found' ? <MdxContent Component={lookup.item.body} /> : null;
}
```

### Component Variants (CVA)

```typescript
import { cva, cx } from '~/cva.config';

export const componentVariants = cva({
    base: 'base-classes',
    variants: { size: { sm: '...', md: '...' } },
    defaultVariants: { size: 'md' }
});
```

## Adding Content

### Adding a work item
1. Create `app/content/work/<slug>.mdx` with YAML frontmatter
2. Add Cloudinary image URLs to frontmatter (`heroImage`, `thumbnailImage`, `galleryImages`)
3. Set `status: "PUBLISHED"` and `sortOrder`
4. Optional: add MDX body for rich content, set `hasContent: true`
5. Deploy (content changes are code changes, so normal deploy flow)

### Placeholder images for work items
When a project photo is not immediately available, use these generic Cloudinary placeholders in frontmatter. Replace with project-specific images later.

| Use | Cloudinary URL |
|-----|----------------|
| CLI/terminal projects | `https://res.cloudinary.com/setholito/image/upload/c_scale,f_auto,q_90,w_1920/v1/portfolio/placeholder-terminal.png` |
| Browser/web projects | `https://res.cloudinary.com/setholito/image/upload/c_scale,f_auto,q_90,w_1920/v1/portfolio/placeholder-browser.png` |

Swap `w_1920` to `w_1280` for thumbnailImage.

### Adding a TIL post
1. Create `app/content/til/<slug>.mdx` with YAML frontmatter
2. Write content as MDX body
3. Set `status: "PUBLISHED"` and include `excerpt` in frontmatter

### Adding a slide deck

Decks live as **folders** under `app/content/slides/`. A folder is a deck. Each `*.mdx` file inside it is one slide.

**Steps:**
1. Create `app/content/slides/<deck-slug>/`. The folder name is the URL segment (e.g. `/slides/rr7-deep-dive`)
2. Add `deck.json` in that folder for listing metadata:
   ```json
   { "title": "Deck Title", "description": "Short summary.", "order": 1 }
   ```
   Missing fields fall back to sensible defaults (title → folder name). `order` controls position on `/slides`.
3. Add one `.mdx` file per slide. Each needs frontmatter:
   ```yaml
   ---
   title: Slide Title
   order: 1
   transition: fade   # depth (default) | fade | lift | zoom | flip | none
   ---
   ```
   `order` controls slide sequence within the deck. Pick transitions intentionally: `fade` for title/end slides, `depth` for content progression, `lift`/`zoom` for section breaks, `flip` sparingly.
4. Write the slide body as a single full-height JSX block. **Slides are designed components, not prose**: use `h-full flex ...` layouts and fluid typography. No `<MdxContent>` wrapper.
5. That's it. The deck auto-appears at `/slides`, the stage is auto-wired at `/slides/<deck-slug>/<slide-id>`, and prerendering picks it up automatically through `app/content/prerender-paths.ts`.

**Slide content conventions:**
- Use portfolio tokens only: `bg-zinc-950`, `text-white`, `text-zinc-400`, `text-primary-400`, etc. Never raw hex/rgb.
- Fluid typography via `clamp()`: headings `text-[clamp(2.5rem,5vw+0.5rem,6rem)]`, body `text-[clamp(1rem,1.3vw+0.25rem,1.5rem)]`.
- Go **big and bold**: `font-black`, tight leading (`leading-[0.9]`–`leading-[1]`), decisive color.
- Each slide's root element should be `h-full` + a flex layout so content fills the stage.
- See `app/content/slides/bun-cli/*.mdx` for reference layouts (title/subtitle, two-column, card grid, code, big-statement, thank-you).

**Code in slides:**

Slides use the presentation-tuned `SlideCode` component (`app/components/SlideCode.tsx`): Shiki-highlighted with `github-dark-default`, fluid font size, minimal chrome (language label only). **Different from TIL**: slides use `SlideCode`, TIL uses `CodeBlock` (which has macOS window chrome + a copy button, too busy for projection).

**Recommended pattern: explicit `<SlideCode>` with a string prop:**

```mdx
---
title: ...
order: 4
transition: depth
---

import { SlideCode } from '../../../components/SlideCode';

<div className="h-full flex flex-col justify-center gap-8">
    <div>
        <div className="uppercase tracking-[0.3em] text-xs text-primary-400 mb-4">Snippet</div>
        <h2 className="font-black ...">One deck = one folder.</h2>
    </div>
    <SlideCode
        language="ts"
        code={`// app/content/slides.ts
const slideModules = import.meta.glob<SlideModule>(
    './slides/*/*.mdx',
    { eager: true }
);`}
    />
    <div className="text-zinc-400 ...">Short caption about the snippet.</div>
</div>
```

**Why explicit over fenced markdown:**
- The stage DOES wire `pre`/`code` to `SlideCode` so fenced blocks (<code>\`\`\`ts</code>) technically work at the MDX top level, BUT mixing fenced blocks with JSX that has blank lines triggers MDX 3 "markdown flow" parsing, which wraps bare text in auto-`<p>` and can nest illegally inside explicit `<p>` tags. Hydration error.
- Explicit `<SlideCode>` + `<div>` prose containers sidestep all of that.

**MDX gotchas in slides (hard rules):**
- **Never use `<p>` as a prose container in slides. Use `<div>`.** When MDX sees a JSX opening tag followed by a newline, it enters block-mode for children and wraps the text content in a markdown `<p>`, which nests illegally inside your explicit `<p>` and breaks hydration. `<div>` can legally contain the auto-`<p>`, so it's safe. This rule applies to every slide, every time.
- Use relative imports (`../../../components/SlideCode`); the `~/` path alias does not resolve inside MDX files at build time.
- Avoid blank lines between JSX siblings inside a JSX block. They flip MDX into markdown-flow mode and can produce bare auto-`<p>` nodes in unexpected places.
- Fenced code blocks inside a nested JSX block are the highest-risk combination; always use `<SlideCode>` when the snippet lives inside a layout.

**Verifying a new slide is hydration-safe:**
After adding a slide, run `bun run build` then `grep -c '<p><p\|<p>[[:space:]]*<p' build/client/slides/<deck>/<slide>/index.html`; it should print `0 0`. Any non-zero count means you have nested `<p>` in the rendered HTML and the slide will hydration-error in the browser.

**Inline code** (single backticks) maps to a dark pill with primary-color text, good for keys, filenames, flags. Safe inside `<div>` but avoid inside multi-line `<p>` for the same reasons above. If you need an inline code pill inside prose, either keep the prose on one line or use a `<code className="px-2 py-0.5 rounded bg-zinc-800/80 border border-zinc-700 text-primary-300 font-mono text-[0.9em]">...</code>` span explicitly.

**Snippet sizing:** keep snippets to 8–12 lines max so they stay legible at projector scale. Trim imports and boilerplate; narrate the shape, don't ship the whole file.

**Supported languages** (via `normalizeLanguage` in `SlideCode`): `ts`, `tsx`, `js`, `jsx`, `bash`/`sh`/`zsh`, `json`, `yaml`, `css`, `html`, `md`. Add new aliases there if needed.

See `app/content/slides/bun-cli/mvc.mdx` for a reference pattern (heading + explicit `<SlideCode>` + short caption).

**Architecture (do not refactor without asking):**
- Loader: `app/content/decks.ts`, eager glob over `./slides/*/*.mdx` + `./slides/*/deck.json`, exposed as the `decks` collection
- Stage component: `app/components/SlideshowStage.tsx`: reusable, keyboard nav + view transitions
- Routes: `app/routes/slides-index.tsx` (listing, inside wrapper), `app/routes/slides-deck-index.tsx` (redirect), `app/routes/slides-deck-stage.tsx` (full-screen stage, **outside** wrapper layout in `app/routes.ts`)
- View transition CSS: `app/app.css` under "SLIDESHOW VIEW TRANSITIONS". Driven by `data-nav` + `data-transition` attributes on `<html>` set by the stage before navigation.
- Prerender: `react-router.config.ts` gets deck and slide paths from `app/content/prerender-paths.ts`.

**Mounting a deck at a custom path** (e.g. `/talks/my-talk/:slideId`):
Create a new route file that looks the deck up with `decks.bySlug('my-talk')` (use `lookup.item.body` when `kind === 'found'`), gets navigation from `decks.navigation(deck, slideId)`, and renders `<SlideshowStage deck={deck} slideId={...} navigation={...} basePath="/talks/my-talk" />`. The stage primitives are path-agnostic; no library changes needed. Place the route outside the wrapper layout in `app/routes.ts` for full-screen, and add a matching prerender entry if the deck should be statically generated.

## Important Notes

- Use `~/` prefix for absolute imports in app
- Pre-rendered routes defined in `react-router.config.ts` (static pages listed there; content paths from `app/content/prerender-paths.ts`)
- Avoid `useEffect` in React Router 7 routes, prefer loaders/actions
- Use classic `function` syntax over arrow functions
- MDX files must escape `<` characters outside code blocks (use `&lt;` or `≤`)

## Design Context

### Users
Mixed audience: hiring managers evaluating credibility, potential clients scoping collaboration, and developer peers browsing work and TILs. They arrive with different goals but all need to quickly understand who Seth is, what he builds, and why it matters. Design should serve fast scanning (recruiters) and deeper exploration (peers, clients) equally.

### Brand Personality
**Bold, creative, energetic.** This is not a quiet resume site. It should feel like the work of someone who ships ambitious things and enjoys the craft. Design choices should make a statement without tipping into gimmick territory.

### Aesthetic Direction
This site and techwithseth.com are siblings: a visitor should recognize the same designer on both, and still know which site they're on. When changing a shared trait here, check `../tech-with-seth/DESIGN.md`.

- **Shared with techwithseth.com**: Funnel Display and Funnel Sans (self-hosted in `app/fonts/`), very large tight headlines, the `shell`, `display-xl`, `display-lg`, and `display-md` utilities, solid full-width bands, square-cornered images with no frames, and plain underlined links.
- **Only here**: the ink-blue night palette (cool `zinc` scale with amber `primary`), dark for every visitor with no toggle, type a size down from the studio site, and `WorkIndex`, the list of project names that swaps a large preview. The studio site is sage and pine, has light and dark modes, and opens on a showreel. Don't copy those here.
- **Color**: amber is for the one action on a page and the active item, never a large area. Never pair it with brown: that combination reads as UPS. The `dark:` variant follows the `dark` class on `<html>`, which is always on.
- **Type**: JetBrains Mono is for code only.
- **Motion**: the work preview and videos. No entrance animations on page load.
- **Anti-reference**: no small uppercase labels above headings, numbered "01/02/03" sections, outlined or nested cards, single-edge accent borders, film grain, gradients, pills, or arrows on buttons and links. When a draft reaches for another stock default, add it here.

### Design Principles
1. **Show, don't decorate.** Every visual choice should reveal something about the work or the person. Ornament without purpose gets cut.
2. **Confidence over cleverness.** Bold typography, strong color, decisive layout. Avoid hedging with too many small elements competing for attention.
3. **Respect the scan.** Mixed audience means varied attention spans. Key information should land in seconds; depth should reward those who stay.
4. **Dark canvas, one accent.** The ink-blue background is the stage and the work supplies the color. Amber marks what to do next.
5. **WCAG AA minimum.** Contrast ratios, keyboard navigation, screen reader support, and focus indicators are non-negotiable. Test color combinations against AA thresholds.

## Project hub

This project's hub is `Projects/Portfolio.md` in the Second Brain vault (`~/Documents/second-brain`). Record decisions, direction changes, and open questions there, in its `## Decisions` section, not here. Git and Linear hold the changelog. See "Where things live" in `~/repositories/CLAUDE.md`.
