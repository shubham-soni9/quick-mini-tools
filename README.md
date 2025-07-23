# 🚀 Quick Mini Tools - Astro + React + Svelte

A modern web application built with **Astro**, **React**, and **Svelte** that provides a collection of useful online tools, calculators, and converters.

## ✨ Features

- **Multi-Framework Support**: Seamlessly use React, Svelte, and Astro components together
- **Server-Side Rendering**: Fast initial page loads with Astro's SSR
- **Interactive Components**: Client-side hydration for React and Svelte components
- **Modern UI**: Beautiful interface with DaisyUI and Tailwind CSS
- **TypeScript**: Full TypeScript support across all frameworks
- **Responsive Design**: Mobile-first responsive design
- **SEO Optimized**: Built-in SEO features with Astro

## 🏗️ Architecture

This project demonstrates how to use three different frameworks together:

- **Astro** (.astro files) - Server-rendered pages and layouts
- **React** (.tsx files) - Interactive components with hooks
- **Svelte** (.svelte files) - Reactive components with minimal overhead

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd tiny-tools

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/           # Reusable components
│   ├── ReactExample.tsx     # React component example
│   ├── SvelteExample.svelte # Svelte component example
│   ├── Header.astro         # Astro component
│   ├── Footer.astro         # Astro component
│   └── tools/               # Tool-specific components
├── layouts/             # Page layouts
│   └── Layout.astro     # Main layout with DaisyUI
├── pages/               # Astro pages (routes)
│   ├── index.astro      # Home page
│   ├── demo.astro       # Demo page showing all frameworks
│   └── [category]/      # Dynamic routes
├── util/                # Utility functions
└── styles/              # Global styles
```

## 🎯 Using React Components

### Creating a React Component

```tsx
// src/components/MyReactComponent.tsx
import React, { useState } from 'react';

interface MyReactComponentProps {
  title?: string;
}

export default function MyReactComponent({ title = "Default Title" }: MyReactComponentProps) {
  const [count, setCount] = useState(0);

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>Count: {count}</p>
        <button 
          className="btn btn-primary" 
          onClick={() => setCount(count + 1)}
        >
          Increment
        </button>
      </div>
    </div>
  );
}
```

### Using React Components in Astro

```astro
---
// src/pages/my-page.astro
import Layout from '../layouts/Layout.astro';
import MyReactComponent from '../components/MyReactComponent';
---

<Layout title="My Page">
  <main>
    <MyReactComponent title="Custom Title" />
  </main>
</Layout>
```

## 🎯 Using Svelte Components

### Creating a Svelte Component

```svelte
<!-- src/components/MySvelteComponent.svelte -->
<script lang="ts">
  export let title: string = "Default Title";
  let count = 0;

  function increment() {
    count += 1;
  }
</script>

<div class="card bg-base-100 shadow-xl">
  <div class="card-body">
    <h2 class="card-title">{title}</h2>
    <p>Count: {count}</p>
    <button class="btn btn-primary" on:click={increment}>
      Increment
    </button>
  </div>
</div>
```

### Using Svelte Components in Astro

```astro
---
// src/pages/my-page.astro
import Layout from '../layouts/Layout.astro';
import MySvelteComponent from '../components/MySvelteComponent.svelte';
---

<Layout title="My Page">
  <main>
    <MySvelteComponent title="Custom Title" />
  </main>
</Layout>
```

## 🎯 Using Astro Components

### Creating an Astro Component

```astro
---
// src/components/MyAstroComponent.astro
export interface Props {
  title: string;
  items: string[];
}

const { title, items } = Astro.props;
---

<div class="card bg-base-100 shadow-xl">
  <div class="card-body">
    <h2 class="card-title">{title}</h2>
    <ul>
      {items.map(item => <li>{item}</li>)}
    </ul>
  </div>
</div>
```

### Using Astro Components

```astro
---
// src/pages/my-page.astro
import Layout from '../layouts/Layout.astro';
import MyAstroComponent from '../components/MyAstroComponent.astro';

const items = ["Item 1", "Item 2", "Item 3"];
---

<Layout title="My Page">
  <main>
    <MyAstroComponent title="My List" items={items} />
  </main>
</Layout>
```

## 🔧 Configuration

### Astro Configuration

The project is configured in `astro.config.mjs`:

```javascript
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import svelte from '@astrojs/svelte';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [
    react(),    // Enable React support
    svelte(),   // Enable Svelte support
    tailwind({  // Configure Tailwind CSS
      config: {
        content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
        plugins: [],
        daisyui: {
          themes: ['light', 'dark', 'corporate'],
        },
      },
    }),
  ],
  output: 'static',
});
```

### TypeScript Configuration

The project uses TypeScript for type safety across all frameworks:

- React components: `.tsx` files
- Svelte components: `.svelte` files with `<script lang="ts">`
- Astro components: TypeScript interfaces in the frontmatter

## 🎨 Styling

### DaisyUI + Tailwind CSS

The project uses DaisyUI components with Tailwind CSS utilities:

```astro
<!-- DaisyUI components -->
<div class="card bg-base-100 shadow-xl">
  <div class="card-body">
    <h2 class="card-title">Title</h2>
    <p>Content</p>
    <div class="card-actions justify-end">
      <button class="btn btn-primary">Action</button>
    </div>
  </div>
</div>
```

### Themes

Three themes are available:
- `light` - Light theme
- `dark` - Dark theme  
- `corporate` - Professional theme

## 🚀 Performance

### Hydration Strategies

Astro provides different hydration strategies for interactive components:

- `client:load` - Hydrate immediately
- `client:idle` - Hydrate when browser is idle
- `client:visible` - Hydrate when component becomes visible
- `client:media` - Hydrate based on media query

```astro
<!-- Example with hydration strategy -->
<ReactComponent client:visible />
<SvelteComponent client:idle />
```

### Bundle Optimization

- React and Svelte components are automatically code-split
- Astro content is server-rendered for optimal performance
- Only interactive components send JavaScript to the client

## 🧪 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Adding New Tools

1. Create a new component in `src/components/tools/[category]/`
2. Add the tool to the appropriate category file in `src/components/tools-categories/`
3. Update the constants in `src/components/constants.ts`

## 🌟 Demo

Visit `/demo` to see React and Svelte components working together in Astro!

## 📚 Learn More

- [Astro Documentation](https://docs.astro.build/)
- [React Documentation](https://react.dev/)
- [Svelte Documentation](https://svelte.dev/docs)
- [DaisyUI Documentation](https://daisyui.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

**Built with ❤️ using Astro, React, and Svelte**