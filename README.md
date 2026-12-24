# 🚀 Turborepo starter with shared shadcn/ui components (Vite, Next.js). Tailwind 4 support.

[![Build](https://github.com/evgenius1424/turborepo-vite-shadcn-ui/actions/workflows/build.yml/badge.svg)](https://github.com/evgenius1424/turborepo-vite-shadcn-ui/actions/workflows/build.yml)
[![Update Dependencies](https://github.com/evgenius1424/turborepo-vite-shadcn-ui/actions/workflows/update-dependencies.yml/badge.svg)](https://github.com/evgenius1424/turborepo-vite-shadcn-ui/actions/workflows/update-dependencies.yml)

A [Turborepo](https://turborepo.dev) starter with a Next.js app and a Vite app that share the same [shadcn/ui](https://ui.shadcn.com) components from `@workspace/ui`. Dependencies are updated every week.

## ✨ 2027 structure

The layout follows what the official shadcn CLI generates with `init --monorepo`, combined into one repository with both apps:

- **Next.js 16** and **Vite 8** with **React 19**
- **shadcn/ui** `base-nova` style on **Base UI**, the current shadcn default
- **Tailwind CSS 4**, through `@tailwindcss/vite` in Vite and PostCSS in Next.js
- **TypeScript 7** and **ESLint 10** with shared configs
- **pnpm 12** and **Node.js 24+**

```text
apps
├── nextjs               Next.js app
└── vite                 Vite app
packages
├── ui                   shared shadcn/ui components, hooks, utils and styles
├── eslint-config        shared ESLint configs
└── typescript-config    shared TypeScript configs
```

## Getting started

You need [Node.js](https://nodejs.org/en/download) 24 or higher and [pnpm](https://pnpm.io/installation).

```bash
git clone https://github.com/evgenius1424/turborepo-vite-shadcn-ui.git
cd turborepo-vite-shadcn-ui
pnpm install
pnpm dev
```

Next.js runs on http://localhost:3000 and Vite on http://localhost:5173.

| Command          | What it does                       |
| ---------------- | ---------------------------------- |
| `pnpm dev`       | Start both apps                    |
| `pnpm build`     | Build both apps                    |
| `pnpm lint`      | Lint every workspace               |
| `pnpm typecheck` | Typecheck every workspace          |
| `pnpm format`    | Format every workspace             |
| `pnpm ui card`   | Add a component to the shared `ui` |

## Adding components

Add a [component](https://ui.shadcn.com/docs/components) to the shared package:

```bash
pnpm ui card
```

Then import it in either app:

```tsx
import { Card } from "@workspace/ui/components/card"
```

For a [block](https://ui.shadcn.com/blocks), target the app. Shared components go to `packages/ui` and the block itself goes to the app:

```bash
pnpm dlx shadcn@latest add login-01 -c apps/nextjs
```

## Create the same setup with the shadcn CLI

The shadcn CLI can scaffold a Turborepo monorepo on its own. If you need only one app, this is all it takes:

```bash
pnpm dlx shadcn@latest init --monorepo -t next -b base -p nova -n my-app
```

Use `-t vite` for Vite. The other templates are `start`, `react-router`, `laravel` and `astro`.

The CLI creates one app per monorepo, so for Next.js and Vite together, scaffold both and move the Vite app over:

1. Scaffold the two monorepos.

   ```bash
   pnpm dlx shadcn@latest init --monorepo -t next -b base -p nova -n my-app
   pnpm dlx shadcn@latest init --monorepo -t vite -b base -p nova -n my-app-vite
   ```

2. Combine them.

   ```bash
   rm -rf my-app-vite/apps/web/node_modules
   mv my-app/apps/web my-app/apps/nextjs
   mv my-app-vite/apps/web my-app/apps/vite
   rm -rf my-app-vite
   cd my-app
   (cd apps/nextjs && npm pkg set name=nextjs)
   (cd apps/vite && npm pkg set name=vite)
   ```

3. Install the font for Vite, and `cn`, which blocks import directly.

   ```bash
   pnpm --filter vite add @fontsource-variable/geist
   pnpm --filter nextjs --filter vite add cn
   ```

4. Create `apps/vite/src/index.css`. Next.js sets `--font-sans` through `next/font`, and Vite needs its own value.

   ```css
   @import "@workspace/ui/globals.css";
   @import "@fontsource-variable/geist";

   :root {
     --font-sans: "Geist Variable", sans-serif;
   }
   ```

5. In `apps/vite/src/main.tsx`, replace the `@workspace/ui/globals.css` import with `./index.css`.

6. In `turbo.json`, add `"dist/**"` to the `build` outputs.

7. Check that a shared component works in both apps.

   ```bash
   pnpm dlx shadcn@latest add card -c apps/vite
   pnpm build
   pnpm dev
   ```

On top of that output, this repository shares one ESLint setup between both apps, makes it cover `.ts` and `.tsx` files, and moves everything to the latest versions.

Feel free to raise a PR! 🎉
