# 🚀 Turborepo starter with shared shadcn/ui components (Vite, Next.js). Tailwind 4 support.

[![Build](https://github.com/evgenius1424/turborepo-vite-shadcn-ui/actions/workflows/build.yml/badge.svg)](https://github.com/evgenius1424/turborepo-vite-shadcn-ui/actions/workflows/build.yml)
[![Update Dependencies](https://github.com/evgenius1424/turborepo-vite-shadcn-ui/actions/workflows/update-dependencies.yml/badge.svg)](https://github.com/evgenius1424/turborepo-vite-shadcn-ui/actions/workflows/update-dependencies.yml)

A [Turborepo](https://turborepo.dev) starter with a Next.js app and a Vite app that share the same [shadcn/ui](https://ui.shadcn.com) components from `@workspace/ui`. The lockfile is updated every week within the version ranges shadcn uses.

## ✨ 2027 structure

Every file in `apps` and `packages`, and the workspace config, is exactly what the official shadcn CLI generates with `init --monorepo`, versions included. The Next.js app and the shared packages come from the `next` template, and the Vite app comes from the `vite` template. Having both apps in one repository needs four changes:

- The apps are named `nextjs` and `vite` instead of `web`.
- `packages/ui/src/styles/globals.css` is the version from the `vite` template, which loads the Geist font for both apps.
- `packages/ui/package.json` has the `@fontsource-variable/geist` dependency that this stylesheet imports.
- `turbo.json` also caches `dist/**`, the Vite build output.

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

You need [Node.js](https://nodejs.org/en/download) 22 or higher and [pnpm](https://pnpm.io/installation).

```bash
git clone https://github.com/evgenius1424/turborepo-vite-shadcn-ui.git
cd turborepo-vite-shadcn-ui
pnpm install
pnpm dev
```

Next.js runs on http://localhost:3000 and Vite on http://localhost:5173.

| Command          | What it does              |
| ---------------- | ------------------------- |
| `pnpm dev`       | Start both apps           |
| `pnpm build`     | Build both apps           |
| `pnpm lint`      | Lint every workspace      |
| `pnpm typecheck` | Typecheck every workspace |
| `pnpm format`    | Format every workspace    |

## Adding components

Add a [component](https://ui.shadcn.com/docs/components) through either app, and it goes to the shared package:

```bash
pnpm dlx shadcn@latest add card -c apps/vite
```

Then import it in either app:

```tsx
import { Card } from "@workspace/ui/components/card"
```

For a [block](https://ui.shadcn.com/blocks), target the app. Shared components go to `packages/ui` and the block itself goes to the app:

```bash
pnpm dlx shadcn@latest add login-01 -c apps/nextjs
```

Blocks import `cn` directly, and the CLI does not add it to the app yet. Install it once:

```bash
pnpm --filter nextjs --filter vite add cn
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
   cd my-app
   (cd apps/nextjs && npm pkg set name=nextjs)
   (cd apps/vite && npm pkg set name=vite)
   ```

3. Use the stylesheet from the Vite template, which loads the font for both apps.

   ```bash
   mv ../my-app-vite/packages/ui/src/styles/globals.css packages/ui/src/styles/globals.css
   rm -rf ../my-app-vite
   pnpm --filter @workspace/ui add @fontsource-variable/geist
   ```

4. In `turbo.json`, add `"dist/**"` to the `build` outputs.

5. Check that a shared component works in both apps.

   ```bash
   pnpm dlx shadcn@latest add card -c apps/vite
   pnpm build
   pnpm dev
   ```

Feel free to raise a PR! 🎉
