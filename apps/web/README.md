# Web application

The web app uses TanStack Start, TanStack Router, Vite and Nitro.

## Development

From the repository root:

```bash
pnpm --filter web dev
```

The development server is available at http://localhost:3000.

## Validation

```bash
pnpm --filter web typecheck
pnpm --filter web test
pnpm --filter web build
```

The production server starts from the Nitro output:

```bash
pnpm --filter web start
```

`/design-system` is available in development and returns 404 in production.
