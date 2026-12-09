# Kitameraki Home Monorepo

Monorepo managed with **Turborepo** and **pnpm workspaces**.

## Repository Layout

```text
kitameraki-home/
├── apps/
│   ├── api/            # @kitameraki/api — Azure Functions v4 + Cosmos DB + Vitest
│   └── web/            # @kitameraki/web — React 18 + Vite + Fluent UI + MSAL + TanStack Query
├── packages/
│   ├── shared/         # @kitameraki/shared — Shared Task & FormSetting types, DTOs, and Zod schemas
│   └── tsconfig/       # @kitameraki/tsconfig — Shared base TypeScript configuration
├── package.json        # Root scripts & packageManager
├── pnpm-workspace.yaml # Workspace package globs
└── turbo.json          # Turborepo task pipeline & caching config
```

## Prerequisites

- **Node.js** `>= 24.0.0`
- **pnpm** `12.26.0` (managed via Corepack)
- **Azure Functions Core Tools v4** (`func`) for running the API locally

Enable `pnpm` via Corepack (run in an elevated terminal on Windows if needed):

```bash
corepack enable
pnpm -v
```

## Installation

Install all workspace dependencies from the repository root:

```bash
pnpm install
```

## Environment Setup

Copy the example environment files before running the apps locally. **Do not commit** `.env` or `local.settings.json` (both are git-ignored).

- **Web (`apps/web`):**
  Copy `apps/web/.env.example` to `apps/web/.env` and fill in your values:
  - `VITE_API_BASE_URL`
  - `VITE_DEFAULT_ORG_ID`
  - `VITE_API_SCOPE`
- **API (`apps/api`):**
  Copy `apps/api/local.settings.json.example` to `apps/api/local.settings.json` and configure your Azure Cosmos DB, MSAL, and Microsoft Graph settings.

## Common Commands

Run from the repository root:

```bash
# Run web + api dev servers together
pnpm dev

# Build all packages and apps (builds @kitameraki/shared first)
pnpm build

# Lint all workspaces
pnpm lint

# Run all tests
pnpm test
```

Target a single app or package with `--filter`:

```bash
# Run Azure Functions host directly (builds & runs func start)
pnpm --filter @kitameraki/api start

# Run only web dev server
pnpm --filter @kitameraki/web dev

# Run only API unit tests
pnpm --filter @kitameraki/api test

# Rebuild only shared package
pnpm --filter @kitameraki/shared build
```

## Adding a New Package

1. Create a new folder under `packages/<name>/` (for example, `packages/my-pkg/`).
2. Add a `packages/<name>/package.json` with `"name": "@kitameraki/<name>"` and `"private": true` (plus `"exports"`, `"types"`, and `"build"` script if it compiles with `tsc`).
3. Extend `@kitameraki/tsconfig/base.json` in `packages/<name>/tsconfig.json` if it uses TypeScript.
4. Link it to an app or another package from the root:

   ```bash
   pnpm add @kitameraki/<name> --workspace --filter @kitameraki/web
   ```

5. Run `pnpm turbo run build` from root so Turborepo updates the dependency graph and builds it in order.
