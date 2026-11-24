## Project
Smart Campus room availability checker; one room, fictional data.

## Constraints
Preserve AC1-AC6; no backend, login, database, or booking creation. Do not wire in the Supabase dependency.
AC1: reject start >= end and past requests.
AC2: reject durations longer than 120 minutes.
AC3: reject a blocked room.
AC4: reject overlaps; allow bookings touching only at endpoints.
AC5-AC6: do not mutate booking data; keep clear desktop/mobile feedback.
- No secrets or credentials in code, config, or environment files.
- No external deployments, network calls, or outbound fetch.

## Engineering rules
Prefer pure functions and minimal changes; use at most 2 justified patterns.
Do not mutate booking fixtures; keep responsive UI feedback.
Avoid Singleton, Factory and unnecessary class hierarchies.

## Verification
Run existing tests (npm test) and add focused regression tests; tests must pass before proposing acceptance.
Do not weaken or delete existing assertions.

## Reporting
Report changed files, rationale and test evidence.