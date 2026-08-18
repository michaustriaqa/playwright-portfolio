# Contributing

## Adding a new UI scenario

1. Create a page object in `src/pages/<PageName>Page.ts` extending `BasePage`.
   Expose locators as readonly properties and interactions as methods; avoid
   putting assertions inside page objects.
2. Create a spec in `tests/ui/<kebab-case-name>.spec.ts` that drives the page
   object and asserts on real state (visible text, attribute values, counts).
3. Update `docs/UI_CHALLENGES.md` with the new page's row.

## Adding a new API scenario

1. Add any new endpoint methods to `src/api/RestfulBookerClient.ts`.
2. Add or extend request/response types in `src/api/types.ts`.
3. Add a spec in `tests/api/` using the `bookerClient`/`authToken` fixtures
   from `tests/api/fixtures.ts`. Clean up any data you create.

## Before committing

```bash
npm run typecheck
npm run lint
npm test
```

## Style

- Prefer role- and text-based locators (`getByRole`, `getByText`) over CSS
  selectors when the target has an accessible name; fall back to ids/CSS only
  when the page doesn't expose one.
- No fixed `page.waitForTimeout()` sleeps used as a substitute for waiting on
  a condition — poll or assert instead.
- Keep page objects free of `expect()` calls; assertions belong in specs.
