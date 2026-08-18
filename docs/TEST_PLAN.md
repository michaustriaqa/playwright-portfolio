# Test Plan

## Objective

Provide automated regression coverage for two public sandbox applications
that are commonly used to practice and demonstrate test automation skills:

1. **uitestingplayground.com** — a catalogue of UI pages, each one built
   around a specific automation challenge (dynamic ids, timing, hidden
   elements, dialogs, etc.).
2. **Restful Booker** — a REST API for managing hotel bookings, used here to
   demonstrate API test automation (auth, CRUD, negative/authorization
   cases).

## Scope

- **In scope:** functional UI checks against every top-level page listed on
  the UI Testing Playground homepage; functional and authorization checks
  against the Restful Booker booking and auth endpoints.
- **Out of scope:** visual regression/screenshot diffing, load/performance
  testing, accessibility auditing, and any page or endpoint not listed in
  this plan.

## Test approach

- **UI tests** use the Page Object Model. Each page under test has a
  corresponding class in `src/pages/`. Specs in `tests/ui/` instantiate a
  page object, drive the scenario, and assert on the resulting DOM state.
- **API tests** use a thin client wrapper (`src/api/RestfulBookerClient.ts`)
  around Playwright's `APIRequestContext`. Specs in `tests/api/` assert on
  HTTP status codes and response bodies.
- Tests avoid fixed `sleep`/`waitForTimeout` calls except where a value is
  genuinely changing over time and must be polled (e.g. a progress bar), and
  even then a small `expect.poll`/loop is preferred over a single timed wait.
- Every test includes assertions that fail if the feature under test
  regresses — not just "the page loaded" or "no exception was thrown".

## Environments

| Variable                              | Purpose                          | Default                                |
| ------------------------------------- | -------------------------------- | -------------------------------------- |
| `UI_BASE_URL`                         | Base URL for the UI suite        | `http://www.uitestingplayground.com`   |
| `API_BASE_URL`                        | Base URL for the API suite       | `https://restful-booker.herokuapp.com` |
| `BOOKER_USERNAME` / `BOOKER_PASSWORD` | Restful Booker admin credentials | `admin` / `password123`                |

## UI scenarios

See [`UI_CHALLENGES.md`](UI_CHALLENGES.md) for the full page-by-page list,
including which automation trap each page tests and how the corresponding
spec defeats it.

## API scenarios

| Area          | Spec file                            | Coverage                                                                                    |
| ------------- | ------------------------------------ | ------------------------------------------------------------------------------------------- |
| Health        | `tests/api/health-check.spec.ts`     | `GET /ping` returns 201                                                                     |
| Auth          | `tests/api/auth.spec.ts`             | Valid login returns a token; invalid login returns a `reason` with HTTP 200 (no token)      |
| Booking CRUD  | `tests/api/booking-crud.spec.ts`     | Create, read, update (PUT), partial update (PATCH), delete, and id lookup by name filter    |
| Authorization | `tests/api/booking-negative.spec.ts` | Unauthenticated PUT/DELETE are rejected; booking data is unaffected; unknown ids return 404 |

## Exit criteria

- All specs pass on Chromium, Firefox, and WebKit for the UI suite.
- All specs pass against the `api` project.
- `npm run typecheck` and `npm run lint` complete with zero errors.

## Risks / known flakiness sources

- uitestingplayground.com and Restful Booker are public, shared sandboxes
  with no SLA; occasional slowness or downtime is expected and handled with
  generous timeouts and CI retries rather than being treated as a defect.
- The Restful Booker API test data set is shared across all consumers of the
  sandbox; booking-CRUD tests generate unique payloads per run and clean up
  the bookings they create to minimise interference with other test runs.
