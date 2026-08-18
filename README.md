# Playwright TypeScript Test Portfolio

An end-to-end and API test automation portfolio built with
[Playwright](https://playwright.dev/) and TypeScript. It demonstrates a
Page Object Model for UI testing and a lightweight API client layer for REST
testing, following common automation testing best practices: independent
tests, explicit and meaningful assertions, no hard-coded sleeps, and a clean
separation between test scenarios and interaction logic.

## What's covered

| Suite | Target                                                                   | Scenarios                                                          |
| ----- | ------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| UI    | [uitestingplayground.com](http://www.uitestingplayground.com/)           | 22 challenge pages (23 test files, 90 total tests across browsers) |
| API   | [Restful Booker](https://restful-booker.herokuapp.com/apidoc/index.html) | Health check, auth, booking CRUD, authorization failures           |

See [`docs/TEST_PLAN.md`](docs/TEST_PLAN.md) for the full scenario-by-scenario
breakdown and [`docs/UI_CHALLENGES.md`](docs/UI_CHALLENGES.md) for a mapping
of every UI Testing Playground page to its spec and page object.

## Project structure

```
src/
  pages/        Page Object classes for each UI Testing Playground page
  api/           API client + type definitions for Restful Booker
tests/
  ui/            UI specs (Chromium, Firefox, WebKit)
  api/           API specs (fixtures + HTTP-only scenarios)
test-data/       Static fixtures used by tests (e.g. file upload sample)
docs/            Test plan and reference documentation
.github/workflows/playwright.yml   CI pipeline
```

## Getting started

```bash
npm install
npx playwright install --with-deps   # first time only, downloads browsers
```

## Running tests

```bash
npm test                # everything: UI (3 browsers) + API
npm run test:web        # UI suite only, all browsers
npm run test:chromium   # UI suite, Chromium only
npm run test:firefox    # UI suite, Firefox only
npm run test:webkit     # UI suite, WebKit only
npm run test:api        # API suite only
npm run test:headed     # UI suite with a visible browser window
npm run test:ui-mode    # Playwright's interactive UI mode
npm run test:debug      # step-through debugging
npm run report          # open the last HTML report
```

Useful environment variables (see `playwright.config.ts`):

- `UI_BASE_URL` — override the UI Testing Playground base URL (defaults to
  `http://www.uitestingplayground.com`)
- `API_BASE_URL` — override the Restful Booker base URL (defaults to
  `https://restful-booker.herokuapp.com`)
- `BOOKER_USERNAME` / `BOOKER_PASSWORD` — override the Restful Booker admin
  credentials used to obtain an auth token (default to the public sandbox
  credentials `admin` / `password123`)

## Code quality

```bash
npm run typecheck   # tsc --noEmit
npm run lint         # eslint
npm run format        # prettier --write
```

## Design principles applied

- **Page Object Model** — every UI page's locators and interactions live in
  `src/pages/*.ts`; specs only orchestrate scenarios and assert outcomes.
- **API client layer** — `RestfulBookerClient` centralises request shapes so
  API specs read as business scenarios, not raw HTTP calls.
- **Real assertions, not just "it didn't throw"** — every test asserts on
  actual state (visible text, attribute values, HTTP status codes, response
  bodies) so a regression in the app under test fails the test.
- **No arbitrary sleeps** — waits rely on Playwright's built-in
  auto-waiting and locator-based polling (`expect.poll`, `waitForTimeout`
  only when genuinely polling a changing value like a progress bar).
- **Independent, isolatable tests** — API tests create their own fixtures and
  clean up after themselves; UI tests navigate fresh on every run and don't
  depend on execution order.
- **Cross-browser coverage** — the UI suite runs against Chromium, Firefox,
  and WebKit via Playwright projects.
- **CI-ready** — GitHub Actions workflow runs type checking, linting, and
  the full test suite, publishing the HTML report as a build artifact.

## Notes on the UI Testing Playground selectors

uitestingplayground.com is designed to contain deliberate automation traps
(dynamic ids, non-breaking spaces, overlapping elements, delayed content,
etc.). Each page object's locator strategy is chosen specifically to defeat
the trap that page is built around — see the comments in `src/pages/*.ts`
and `docs/UI_CHALLENGES.md` for the reasoning behind each one.
