# 🔐 The Knowledge Vault

> A premium, production-ready documentation hub built with **Next.js 16**, **Sanity CMS v5**, and **Tailwind CSS v4**.

![Next.js](https://img.shields.io/badge/Next.js-16.2-black?logo=next.js)
![Sanity](https://img.shields.io/badge/Sanity-5.20-F03E2F?logo=sanity)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38BDF8?logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)

---

## ✨ Features

- **Light / Dark Theme** — Warm paper light theme alongside the original dark theme, with a pill toggle in the header and sidebar. First visit follows your system preference (`prefers-color-scheme`); your choice is then remembered in `localStorage`, with no flash of the wrong theme on load. Code blocks use dual Shiki themes so syntax stays readable in both modes
- **⌘K Search Palette** — Instant full-text search across all articles with keyboard navigation
- **Dynamic Sidebar** — Auto-populated from Sanity CMS with active link highlighting
- **Rich Content Rendering** — Portable Text with Shiki syntax highlighting and custom callout blocks
- **Category Pages** — `/docs/[category]` lists all articles in a given collection
- **Prev / Next Navigation** — Navigate between articles in the same category
- **Reading Progress Bar** — Ambient amber bar tracks scroll position on article pages
- **Table of Contents** — Sticky, scroll-spy TOC auto-generated from article headings
- **Mobile Sidebar** — Fully responsive with a hamburger menu on small screens
- **Sanity Studio** — Embedded CMS at `/studio` for content management

---

## 🎨 Theming

The site ships two themes driven by CSS variables in `src/app/globals.css`, switched via a `data-theme` attribute on `<html>`:

- **Light** — warm paper background (`#faf7f1`), ink text, cream cards with soft borders, amber accents
- **Dark** — warm charcoal background (`#131110`), raised `#1c1815` cards with soft shadows, warm taupe muted text (`#c9c0b2` / `#a89f93`), amber accents — cleaned up from the original blue-black palette so both themes read as one family

Tailwind's `dark:` variant is bound to `[data-theme="dark"]` (see `@custom-variant` in `globals.css`), so utilities respond to the toggle rather than only the OS setting. An inline script in the root layout resolves the theme before first paint — stored choice first, then system preference — so there's no flash of the wrong theme. Shiki renders code with dual themes (custom amber light theme + Rose Pine Moon for dark).

---

## 🗂 Project Structure

```
project-amber-fence/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Homepage (latest articles)
│   │   ├── docs/
│   │   │   ├── layout.tsx              # Docs layout with sidebar
│   │   │   ├── page.tsx                # Docs landing (/docs)
│   │   │   └── [category]/
│   │   │       ├── page.tsx            # Category listing
│   │   │       └── [slug]/
│   │   │           └── page.tsx        # Individual article
│   │   └── studio/[[...index]]/
│   │       └── page.tsx                # Embedded Sanity Studio
│   ├── components/
│   │   ├── Sidebar.tsx                 # Server component sidebar
│   │   ├── SidebarShell.tsx            # Client shell (mobile + search)
│   │   ├── SidebarLink.tsx             # Active-aware nav links
│   │   ├── SearchPalette.tsx           # ⌘K search modal
│   │   ├── ThemeToggle.tsx             # Light/dark pill toggle
│   │   ├── PortableTextContent.tsx     # Rich text renderer (Shiki)
│   │   ├── ReadingProgress.tsx         # Scroll progress bar
│   │   └── TableOfContents.tsx        # Scroll-spy TOC
│   └── sanity/
│       ├── lib/client.ts               # Sanity client
│       └── schemaTypes/
│           ├── index.ts
│           ├── postType.ts             # Article schema
│           └── categoryType.ts         # Category schema
├── scripts/
│   ├── seed_content.ts                 # Seeding script (10 generic categories + articles)
│   └── seed_leap_content.ts            # LEAP sample + Demo Ideas seeding script
├── sanity.config.ts                    # Sanity Studio config
├── sanity.cli.ts                       # Sanity CLI config
└── .env.local                          # Environment variables (not committed)
```

---

## 🚀 Getting Started

### 1. Clone & install

```bash
git clone https://github.com/femisowems/project-amber-fence.git
cd project-amber-fence
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the root:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID="your_project_id"
NEXT_PUBLIC_SANITY_DATASET="production"
```

> Find your project ID at [manage.sanity.io](https://manage.sanity.io)

### 3. Authorize localhost CORS

```bash
npx sanity cors add http://localhost:3000 --credentials
```

### 4. Seed content (optional)

Generic placeholder content:

```bash
npm run seed
```

Or the LEAP sample knowledge base — 5 categories populated with public
information about LEAP Legal Software plus 5 clearly-labelled "Demo Ideas"
categories (concepts, not LEAP features). This replaces the generic seeded
content in the same run:

```bash
npx sanity login   # once, with the account that owns the project
npm run seed:leap
```

Both scripts are idempotent (deterministic IDs, `createOrReplace`). To revert
to the generic content, run `npm run seed` again and remove the LEAP
documents in Studio if needed.

### 5. Start the dev server

```bash
npm run dev
```

- **Home**: [http://localhost:3000](http://localhost:3000)
- **Docs Hub**: [http://localhost:3000/docs](http://localhost:3000/docs)
- **Sanity Studio**: [http://localhost:3000/studio](http://localhost:3000/studio)

---

## 📝 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local dev server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Run TypeScript compiler check |
| `npm run seed` | Populate Sanity with generic dummy content |
| `npm run seed:leap` | Populate Sanity with the LEAP sample + Demo Ideas content (replaces generic seed) |

---

## 🧩 Content Schema

### Category
| Field | Type | Description |
|---|---|---|
| `title` | string | Category name |
| `slug` | slug | URL-safe identifier |
| `description` | text | Short description |

### Article (Post)
| Field | Type | Description |
|---|---|---|
| `title` | string | Article title |
| `slug` | slug | URL-safe identifier |
| `category` | reference | Parent category |
| `body` | Portable Text | Rich content with code blocks and callouts |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router, RSC) |
| CMS | [Sanity v5](https://www.sanity.io/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| Rich Text | [@portabletext/react](https://github.com/portabletext/react-portabletext) |
| Syntax Highlighting | [Shiki](https://shiki.style/) |
| Language | TypeScript 5 |
| Runtime | Node.js 20+ |

---

## 📄 License

MIT © Project Amber Fence
