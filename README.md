<div align="center">
  <h1>Quick Mini Tools</h1>
  <p>
    A growing collection of free, fast, and no‑sign‑up online tools:<br />
    converters, calculators, generators, and diagnostics for development, science,<br />
    finance, health, construction, text, and more.
  </p>

  <p>
    <a href="https://quickminitools.vercel.app" target="_blank">🌐 Visit quickminitools.vercel.app</a>
  </p>

  <p>
    <img alt="Quick Mini Tools Landing" src="./public/samples/landing-page.avif" width="800" />
  </p>
</div>

---

## Table of Contents

- [Overview](#overview)
- [Core Concepts](#core-concepts)
- [Architecture](#architecture)
- [Tool Collections](#tool-collections)
- [Working With Tools as a Developer](#working-with-tools-as-a-developer)
- [Running the Project](#running-the-project)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Analytics and Ads](#analytics-and-ads)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

Quick Mini Tools is a Next.js 15 App Router project that bundles many small, focused tools into a single, discoverable experience. Each tool solves a concrete problem (e.g. “Base64 encode text”, “calculate loan EMI”, “DNS lookup”, “beta diversity calculator”) and is organized into a clear category/subcategory system.

The repo is designed to be:

- **A practical utility site** – something you can deploy and use immediately.
- **A learning resource** – showing how to structure a large multi‑tool Next.js app with good SEO, routing, and UI composition.
- **Extensible** – adding a new tool requires only metadata plus a small React component wired into the registries.

The live site uses the same code you see here, so the repo is a good reference for:

- category‑driven navigation,
- tool registration via metadata,
- SEO‑aware page generation, and
- reusable layout and interlinking patterns.

---

## Core Concepts

### Categories and Subcategories

All high‑level grouping of tools lives in [`components/constants.ts`](./components/constants.ts). The `categories` array defines:

- a **slug** used in URLs (for example `/finance`, `/physics`),
- a **human‑readable name**,
- a **description** shown in the UI and used in SEO metadata,
- an **icon**, and
- a list of **subcategories**.

Example (simplified):

```ts
export const categories: Category[] = [
  {
    name: "Finance Tools",
    slug: "finance",
    description: "Comprehensive financial calculators for loans, mortgages, investments, taxes, and retirement planning.",
    icon: "💰",
    subcategories: [
      { name: "Loans & Debt", slug: "loans-debt", icon: "💳" },
      { name: "Mortgage & Real Estate", slug: "mortgage-real-estate", icon: "🏠" }
    ]
  },
  // ...
];
```

The same file also re‑exports the category‑specific tool lists from `components/tools-categories/*-tools.js`.

### Tool Metadata

Each concrete tool is represented by a `Tool` object:

```ts
export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  subcategory?: string;
  ready?: boolean | null;
  updatedAt?: Date;
}
```

These tool definitions are stored in modular files like:

- `components/tools-categories/development-tools.js`
- `components/tools-categories/finance-tools.js`
- `components/tools-categories/network-tools.js`
- `components/tools-categories/physics-tools.js`
- `components/tools-categories/ecology-tools.js`
- and similar files for other domains.

The tools are aggregated via `components/tools-categories/index.js`, which provides helper functions like:

- `getToolById`
- `getToolsByCategory`
- `getToolsBySubcategory`
- `getToolCount` and `getToolCountsByCategory`

These helper functions are used throughout the UI for rendering listings, counts, and SEO content.

### SEO and Interlinking

The project places a strong emphasis on SEO:

- `app/layout.tsx` defines global metadata for the home page and site.
- `components/utils/metadataUtils.ts` generates metadata for:
  - individual tools via `generateToolMetadata`, and
  - categories via `generateCategoryMetadata`.
- `components/SEOInterlinkingSection.tsx` builds related‑tool and cross‑category links.

This gives you a working example of:

- how to generate SEO‑friendly titles and descriptions based on tool metadata,
- how to set Open Graph and Twitter tags in a reusable helper,
- how to build “related tools” and “popular tools” sections using the same metadata.

---

## Architecture

### App Router Layout

The app uses the Next.js 15 App Router (`app` directory):

- [`app/layout.tsx`](./app/layout.tsx) wraps all pages with:
  - `Header` and `Footer` components,
  - `GoogleAnalytics` injection,
  - global `<html>` and `<body>` configuration and theme.
- [`app/page.tsx`](./app/page.tsx) is the home page, which renders the `ToolGrid`.
- Dynamic routes in `app/[category]/[tool]/page.tsx` render individual tools with the shared `ToolPage` component.
- [`app/privacy/page.tsx`](./app/privacy/page.tsx) and [`app/terms/page.tsx`](./app/terms/page.tsx) host static content pages.

### Routing Model

The routing pattern is:

- `/` – Home page with category collections and links.
- `/[category]` – Category listing page implemented with `CategoryPage`.
- `/[category]/[tool]` – Specific tool page implemented with `ToolPage`.

The dynamic `[category]` and `[tool]` segments map to:

- `categorySlug` – must match a `Category.slug` from `components/constants.ts`.
- `toolSlug` – must match a `Tool.id` from the corresponding tools file.

On a tool page, [`components/ToolPage.tsx`](./components/ToolPage.tsx):

- resolves the tool via `getToolById`,
- gets the actual UI implementation via `getToolComponent`,
- optionally renders a dedicated “About” component via `getToolAboutComponent`,
- optionally renders a FAQ section via `getToolFaqData`,
- adds a `SEOInterlinkingSection` at the bottom,
- wraps left and right columns with `AdSlot` components for ad inventory.

If a tool cannot be found, `ToolPage` issues `notFound()` so Next.js renders a 404 page.

### UI Components

Key UI components for learners to explore:

- `components/Header.tsx`
  - Sticky header with logo, navigation links to the main categories.
  - Uses `next/link` and `next/image`.
- `components/HeroSection.tsx`
  - Compact “Essential Tools for Modern Work” hero with CTA to scroll to the tool grid.
  - Demonstrates simple in‑page scrolling behavior using DOM APIs.
- `components/ToolGrid.tsx`
  - Shows category “collections” such as Development, Finance, Network, Physics, etc.
  - Uses helpers like `getActualToolCount` and `getActualSubcategoryCount` to compute counts based on metadata.
- `components/CategoryPage.tsx`
  - Renders subcategory blocks, tool lists, and “Coming Soon” states when no tools are ready.
  - Example of building a responsive grid plus mobile‑friendly list view.
- `components/SEOInterlinkingSection.tsx`
  - Renders “Related tools”, “Popular tools from other categories”, and “Explore more categories” sections.
  - Great reference for building SEO‑oriented internal link blocks.

You can explore tool implementation examples under:

- `components/tools/development/*`
- `components/tools/ecology/*`
- `components/tools/...`

Each folder contains a main tool component plus an optional “About” component and FAQ data file.

---

## Tool Collections

This project aims to be a “toolbox of toolboxes”. A few highlights:

### Development Tools

Defined in `components/tools-categories/development-tools.js` and implemented under `components/tools/development`.

Includes tools such as:

- Base64 Encoder / Decoder
- Hash Generator
- JWT Debugger
- JSON Formatter
- JSON to CSV Converter
- Text Diff Checker
- URL Encoder / Decoder
- UUID Generator

These are useful examples of:

- handling text area input,
- displaying derivations (hashes, encodings),
- showing validation and error messages in a compact UI.

### Finance Tools

Defined in `components/tools-categories/finance-tools.js`.

Examples:

- EMI / loan calculators
- Mortgage and real estate tools
- Discount, GST, and tax calculators
- APY / AFR and other investment tools
- Retirement and savings tools

These demonstrate:

- numerical inputs and validation,
- derived outputs (interest, amortization, total cost),
- clear labeling and short explanations for non‑technical users.

### Network Tools

Defined in `components/tools-categories/network-tools.js`.

Examples:

- DNS lookup and domain tools
- Ping and latency utilities
- Browser User‑Agent parser
- HTTP header viewers and request method testers

These are useful for:

- demonstrating asynchronous calls and UI feedback,
- exposing environment and network details safely in the browser,
- building developer‑oriented diagnostics interfaces.

### Health Tools

Defined in `components/tools-categories/health-tools.js`.

Examples cover:

- body and fitness calculators (BMI, BMR, etc.),
- diet and nutrition planners,
- mental and lifestyle utilities,
- pregnancy and women’s health calculators,
- general medical monitoring helpers.

### Chemistry Tools

Defined in `components/tools-categories/chemistry-tools.js`.

Examples:

- stoichiometry and reaction calculators,
- mixtures and solutions,
- thermodynamics and phase changes,
- electrochemistry and physical chemistry,
- biochemistry and “other” calculators.

These provide good examples of:

- scientific calculator UI patterns,
- breaking down complex formulas into user‑friendly input/output.

### Physics Tools

Defined in `components/tools-categories/physics-tools.js`.

Grouped into subcategories like:

- Kinematics
- Dynamics and statics
- Energy, work, and power
- Rotational and periodic motion
- Waves and oscillations
- Thermodynamics, electromagnetism, optics, and modern physics

Each tool exposes one or more physics formulas with clear labels and result summaries.

### Biology Tools

Defined in `components/tools-categories/biology-tools.js`.

Includes:

- genetics and inheritance calculators,
- physiology and body systems tools,
- microbiology and biochemistry utilities,
- gardening and crop calculators (light, fertilizer, growing degree units).

### Ecology Tools

Defined in `components/tools-categories/ecology-tools.js` and implemented primarily under `components/tools/ecology/*`.

Examples:

- carbon footprint and carbon sequestration calculators,
- biodiversity and extinction risk tools,
- energy flow, bioaccumulation, and ecosystem services calculators,
- climate resilience, climate velocity, and climate refuge tools,
- environmental risk and environmental impact assessment,
- circular economy, waste, and resource use calculators.

These are some of the most academically rich tools in the project, and they show how to translate environmental science formulas into approachable UIs.

### Construction Tools

Defined in `components/tools-categories/construction-tools.js`.

Examples:

- area and volume calculators,
- concrete and material estimators,
- cost estimation tools,
- structural / electrical / plumbing calculators.

### Text, Data, and Productivity Tools

Defined in:

- `components/tools-categories/text-tools.js`
- `components/tools-categories/converter-tools.js`
- and other category files for data and productivity where present.

Examples:

- text processing (case, trimming, formatting),
- encryption and security (hashing, encoding),
- data conversion (JSON, CSV, units),
- random data/test data generators,
- time and task management helpers.

---

## Working With Tools as a Developer

This section is intended as a mini “how‑to” if you want to extend or learn from the project.

### Defining a New Tool

1. **Pick a category**  
   - Choose the closest existing category in `components/constants.ts` and ensure its `slug` matches your intended URL segment.

2. **Add tool metadata**  
   - Open the relevant `components/tools-categories/*-tools.js` file.
   - Append a new `Tool` object with:
     - a unique `id` (this becomes the `[tool]` segment in the URL),
     - `name`, `description`, and `icon`,
     - `category` (string matching the category slug),
     - optionally `subcategory`, `ready`, and `updatedAt`.

3. **Export / aggregation**  
   - Ensure the tool is part of the exported tools array and that the array is re‑exported in `components/tools-categories/index.js`.

At this point, your tool will show up in:

- the relevant category page,
- the `ToolGrid` statistics and counts,
- the SEO interlinking sections.

### Registering Components

To render a tool, you must register its React component:

1. **Create the main tool component**  
   - Example: `components/tools/development/MyNewTool.tsx`.

2. **Register in the tool registry**  
   - Look at the existing registry under `components/utils/toolListRegistry.ts` to see how tools are mapped.
   - Add an entry mapping your new `id` to your React component.

3. **Optional: About component**  
   - Create `MyNewToolAbout.tsx` in the same folder.
   - Register it in `components/utils/aboutRegistry.ts`.

4. **Optional: FAQ data**  
   - Create a `myNewToolFaqs.ts` file exporting a list of Q&A objects.
   - Register it in `components/utils/faqRegistry.ts`.

Once registered, `ToolPage` will automatically:

- render the main UI,
- render the About section (if present),
- render the FAQs (if present),
- include the tool in SEO metadata and interlinking.

### FAQs and Educational Content

Most complex tools (especially in ecology, physics, and finance) have an “About” component and a FAQ file:

- The “About” component explains core concepts, assumptions, and limitations.
- The FAQ file (`*Faqs.ts`) contains everyday questions, which are rendered with `GenericFAQ`.

This pattern is useful if you want your tools to be both **practical calculators** and **educational learning modules**.

---

## Running the Project

### Development

Install dependencies (you can use npm, pnpm, yarn, or bun):

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Then open http://localhost:3000 in your browser.

The main entry points are:

- [`app/page.tsx`](./app/page.tsx) – home page with `ToolGrid`.
- [`app/[category]/[tool]/page.tsx`](./app/[category]/[tool]/page.tsx) – dynamic tool pages.

### Building for Production

To build the production bundle:

```bash
npm run build
```

To run the production server:

```bash
npm start
```

### Linting

The project uses ESLint with `eslint-config-next`:

```bash
npm run lint
```

---

## Tech Stack

- **Framework**: Next.js 15 (App Router, TypeScript)
- **Language**: TypeScript + React 19
- **Styling**:
  - Tailwind CSS 4
  - DaisyUI components
- **Charts & Visualization**:
  - `chart.js`
  - `react-chartjs-2`
  - `recharts`
- **Utilities**:
  - `date-fns` for date/time operations
  - `crypto-js`, `js-base64`, `uuid`, `number-to-words`, `to-words`, `countries-list`, and others
- **Analytics**:
  - Google Analytics (`components/GoogleAnalytics.tsx`)
  - PostHog (`posthog-js`, `posthog-node`)
- **SEO & Sitemaps**:
  - `next-sitemap`
  - Custom metadata utilities in `components/utils/metadataUtils.ts`

---

## Project Structure

High‑level layout (simplified):

```text
app/
  [category]/
    [tool]/
      page.tsx          # Dynamic tool page using ToolPage
    page.tsx            # Category page using CategoryPage
  privacy/
    page.tsx            # Privacy policy
  terms/
    page.tsx            # Terms of use
  layout.tsx            # Root layout & metadata
  globals.css           # Global styles
  page.tsx              # Home page with ToolGrid

components/
  tools/
    development/        # Development tools (Base64, Hash, JWT, etc.)
    ecology/            # Ecology tools (carbon footprint, biodiversity, etc.)
    ...                 # Other domain-specific tool implementations
  tools-categories/
    development-tools.js
    finance-tools.js
    network-tools.js
    physics-tools.js
    biology-tools.js
    ecology-tools.js
    construction-tools.js
    converter-tools.js
    text-tools.js
    ...                 # Metadata lists per domain
    index.js            # Aggregates tools and helpers
  Header.tsx
  Footer.tsx
  HeroSection.tsx
  ToolGrid.tsx
  ToolPage.tsx
  CategoryPage.tsx
  SEOInterlinkingSection.tsx
  AdSlot.tsx
  GoogleAnalytics.tsx
  constants.ts          # Category definitions and re‑exports

public/
  samples/
    landing-page.avif
    category-list.avif
    tool-page.avif
  home.svg
  ...                   # Icons, sitemap, robots, etc.
```

You can use the screenshots under `public/samples` directly in this README or on GitHub:

- `./public/samples/landing-page.avif` – landing page overview.
- `./public/samples/category-list.avif` – category listing UI.
- `./public/samples/tool-page.avif` – individual tool page layout.

![Landing Page](./public/samples/landing-page.avif)
![Category List](./public/samples/category-list.avif)
![Tool Page](./public/samples/tool-page.avif)

---

## Analytics and Ads

The project includes basic hooks for analytics and ad placements:

- `components/GoogleAnalytics.tsx` – centralizes GA script insertion.
- `components/AdSlot.tsx` – generic ad container used on the sides of tool pages.

When learning from this repository:

- treat these as examples of how to integrate third‑party scripts and ad slots into an App Router layout,
- ensure you replace tracking IDs and ad code with your own if you fork/deploy.

---

## Contributing

Contributions are welcome. Ideas that fit well with the project:

- new tools in existing categories (e.g. more physics or ecology calculators),
- new categories of tools with clear educational or practical value,
- better explanations in About components and FAQs,
- accessibility and UX improvements,
- performance and SEO enhancements.

If you contribute a new tool, please:

- add metadata to the relevant `*‑tools.js` file,
- implement the corresponding React component under `components/tools/...`,
- add an About component and FAQ data if the domain is non‑trivial,
- ensure `npm run lint` passes.

---

## License

This project is licensed under the MIT License. See [LICENSE](./LICENSE) for details.
