# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Travel Planner: a Next.js 16 site (app router, plain JavaScript) for urban exploration destinations and flights from Stockholm (ARN) and Copenhagen (CPH). `README.md` has the full description of the project.

## Commands

Bun installs packages and runs scripts. Next.js, Playwright and the Netlify CLI run on Node.js (22.13 or later).

| Command | What it does |
|---|---|
| `bun install` | Installs dependencies and Playwright's Chromium |
| `bun run build` | Builds locally; use it to catch errors before deploying |
| `bun run deploy` | Builds locally and publishes straight to production on Netlify |
| `bun run test` | Runs all Playwright tests against the live site |
| `bun run test tests/smoke.spec.js` | Runs one test file |
| `bun run test -g SMOKE-2` | Runs one test by name |

There is no linter and no development server script.

- **Never use `bun test`.** It starts Bun's own test runner instead of Playwright.
- **Tests run against the deployed site**, at `baseURL` in `playwright.config.js`. Local changes are not tested until they are deployed.
- **Never deploy with `--remote`** or connect the repository to Netlify builds: the site is built locally to save Netlify build minutes. Pushing to GitHub does not deploy.

## Architecture

- There is no database. JSON files in `data/` are imported by `lib/` (shared backend code), which the API routes in `app/api/` use. `GET /api/destinations` → `lib/travel.js` → `data/destinations.json` is the pattern to follow.
- Page components go in `components/`, which is created with the first one.

### Data

- **Treat `data/`, `knowledge/` and `public/images/` as read-only.** Specifications and tests refer to their IDs.
- `knowledge/<continent>/<country>/<id>.md` has one page per destination, and `data/destinations.json` holds the facts from those pages. The `id` links the two. Allowed values for category, access and transport are in `knowledge/index.md`.
- `data/flights.json` holds timetables, not single flights: a record applies on the weekdays in `days` between `valid_from` and `valid_to`. Read `wiki/system/data-flights.md` before writing any flight search. In particular:
  - Use `duration_min` for travel time; departure and arrival are local times in different time zones.
  - If `nearest_airport` has no flights, use `gateway_airport`.
  - Chernobyl has no flights at all.
- Show the author and licence from a destination's `image` field wherever its photo is shown. Most of the licences require it.

## Feature workflow

The site is built one feature at a time, with IDs in order: `TRIP-001`, `TRIP-002` and so on.

- **Specification:** `specs/<status>/<feature ID>-<name>/` contains `spec.md`, `flow.mmd` and, once work starts, `verification.md`. Move the folder between `backlog/`, `ongoing/` and `done/` as work progresses.
- **Requirements:** `TRIP-001-R1`, `TRIP-001-R2` and so on.
- **Tests:** one file per feature, `tests/<feature ID>-<name>.spec.js`, with each test named after the requirement it checks.
- **When a feature is finished:** update `specs/overview.md` and the wiki: `wiki/system/` (how it works), `wiki/manual/` (how to use it), the `index.md` pages and `wiki/log.md`.

Empty files in `specs/` and `wiki/` are placeholders: fill them in, and keep their names and locations.

`setup-claude.md` is a one-time setup guide. Its rules don't apply to other work.
