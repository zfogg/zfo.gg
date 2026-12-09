# zfo.gg

Zachary's personal website.

## Local builds

From the repository root, enable the Corepack pnpm shim and use the pnpm version
pinned in `package.json`. If your Node installation omits Corepack, install it
with `npm install --global corepack` first.

```sh
corepack enable pnpm
pnpm install --frozen-lockfile
pnpm build
```

Wireit caches the client checks and Vite bundle locally. The build publishes to
`client/dist` and skips identical files. Editing existing passthrough assets in
`client/public` copies only the changed assets. Changes to React, TypeScript, or
CSS that Vite bundles still run the shared build and can affect several outputs.

## Built With

- Bun
- Vite
- TypeScript
- Express
- CoffeeScript
- React
- React Router
- React Query
- Tailwind CSS
- Font Awesome

## Pages

- **Home** (`/`) - Landing page with featured projects
- **Gravity** (`/thing/gravity`) - Interactive 2D n-body physics simulation
- **Bitcoin** (`/bitcoin`) - Bitcoin donation page
- **404** (`/404`) - "not found" page
