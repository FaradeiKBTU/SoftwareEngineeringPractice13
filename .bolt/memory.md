# Project memory

## Product intent & audience

- Room availability checker app: determines whether a room is available given booking/input data.
- Returns one of three verdicts: available, unavailable, or invalid.

## Brand personality & voice

- Not yet inferred from explicit user copy; tone defaults to clear, production-quality UI per global instructions.

## Visual design & UX direction

- Verdict results rendered via a colored banner component with icon + message per verdict type (`VerdictBanner`).
- UI should be production-grade and non-cookie-cutter per global instructions; specific palette/typography not yet decided.

## Decisions, constraints & rationale

- Core availability logic isolated in `src/roomChecker.ts` (`checkRoom`, `validateInput`, private `overlaps` helper).
- Result rendering delegated to `src/components/VerdictBanner.tsx` (`VerdictBanner` component).
- Tech stack: Vite + React (JSX), Tailwind CSS, Lucide React icons; Vitest for tests; ESLint for lint.
- Path alias `@/` → `src/`.
- `AGENTS.md` exists with project-specific engineering constraints for the room checker; no project-level `README.md`.
- npm scripts: `test` (vitest run), `build` (vite build), `lint` (eslint .), plus `dev`, `preview`, `typecheck`.
- Baseline health: tests 31/31 pass, build pass, lint pass.

## Open questions & assumptions

- No visual design specifics (palette, typography, layout) established yet.
- Business rules behind room availability (time ranges, overlap logic details) not fully documented in memory yet.