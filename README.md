# Turbopack `export * as X from "."` Reproduction

This is a minimal reproduction for a Turbopack build error that occurs when using self-referential namespace exports (`export * as X from "."`).

## The Issue

When a module uses the pattern `export * as X from "."` to create a namespace export, Turbopack fails during production build with:

```
Error: Module XXXXX was instantiated because it was required from module YYYYY, but the module factory is not available.
```

## Steps to Reproduce

1. Clone this repository
2. Install dependencies: `npm install` or `bun install`
3. Build with Turbopack: `npm run build` or `bun run build`

## Expected Behavior

The build should complete successfully, as it does with Webpack (non-Turbopack builds).

## Actual Behavior

The build fails with the module instantiation error shown above.

## Key Files

- `src/lib/user/index.ts` - Contains the problematic `export * as User from "."` pattern
- `src/app/api/customer/from-session/route.ts` - API route that imports from the User module

## Workaround

Replace the `export * as X from "."` pattern with TypeScript namespaces:

```typescript
// Instead of:
export * as User from "."
export function fromSession() { ... }

// Use:
export namespace User {
  export function fromSession() { ... }
}
```

## Environment

- Next.js: 16.1.1
- Node.js: 22.x
- Platform: macOS/Linux
