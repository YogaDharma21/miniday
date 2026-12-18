# MiniDay

Monorepo for the MiniDay daily timeline planner (`apps/web`, `apps/mobile`, `packages/core`, `packages/ui`).

## Apps & Packages

- `apps/web`: Next.js web application with Clerk auth and Convex backend
- `apps/mobile`: Expo React Native mobile app
- `packages/core`: Shared domain types, date utilities, and validation rules (`@workspace/core`)
- `packages/ui`: Shared shadcn/ui components (`@workspace/ui`)

## Adding UI components

To add components to `packages/ui`, run from the repository root:

```bash
pnpm dlx shadcn@latest add button -c apps/web
```

Import shared components in `apps/web`:

```tsx
import { Button } from "@workspace/ui/components/button";
```
