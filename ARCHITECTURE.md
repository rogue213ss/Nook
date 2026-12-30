# Architecture

## Layout

```
src/
  app/                 Expo Router routes only. Thin files that render feature screens.
  features/<name>/     One folder per product feature.
    screens/           Screens.
    index.ts           The feature's public API.
  shared/
    config/            Environment and product constants.
    lib/supabase/      The only place that will create a Supabase client.
    theme/             Colors and spacing.
    ui/                Reusable presentational components.
__tests__/             Jest tests.
```

A feature adds `components/`, `hooks/`, `api/`, or `types.ts` only when it needs them.

## Dependency rules

- `app` imports from `features` and `shared`.
- `features` imports from `shared`, and from another feature only through its `index.ts`.
- `shared` never imports from `features` or `app`.
- Use the `@/` alias for imports across folders.

These rules are conventions; lint does not enforce them yet.

## Environment variables

All access goes through `src/shared/config/env.ts`. Expo inlines `EXPO_PUBLIC_` variables only when referenced statically, so do not read them dynamically. Missing Supabase values are valid and yield `null`.

## Backend plan (not implemented)

When work begins: install `@supabase/supabase-js` with `npx expo install`, choose secure session storage, create the client only in `shared/lib/supabase`, keep schema changes in versioned migrations, and enable Row Level Security on every table. Authorization and age rules must be enforced on the server; client checks are for user experience only.

## Age policy

The minimum signup age is **18** (`MINIMUM_SIGNUP_AGE`). This is a self-declared age gate only (`docs/ARCHITECTURE_DECISIONS.md`, ADR-006). No signup flow exists yet. When it is built:

- The user enters their age. 18 or older continues; under 18 is rejected.
- The server validates the value and rejects missing, negative, non-integer, or invalid ages. Client checks are not sufficient.
- Never require ID documents, identity numbers, selfies, facial recognition, third-party age services, uploads, or any other proof of age. No hidden checks. No date of birth without separate approval.
- A self-declared age does not prove age. This limitation is accepted.
- Platform and legal obligations, including open conflicts, are in `docs/LEGAL_AND_PLATFORM_OBLIGATIONS.md`.

## Quality conventions

- TypeScript strict mode, including `noUncheckedIndexedAccess`.
- `npm run check` must pass before each commit. No CI is configured yet.
- Unit-test logic in `__tests__`. Component testing tools will be added with the first interactive UI.
- Never commit secrets, `.env`, `node_modules`, or signing keys.
