# Practice 13 Report: Smart Campus Room Availability Checker

## Team
| Name, ID | Role | PR / commits |
|---|---|---|
| Zhutanov Farkhat, 24B031797 (GitHub: [FaradeiKBTU](https://github.com/FaradeiKBTU)) | Repository owner, author of fix (#1), reviewer of PR #4 | [PR #3](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/pull/3), [`34af42b`](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/commit/34af42bba92a898a447a336efede4be78f659442) |
| Serikbaiuly Serzhan, 24B032023 (GitHub: [Serzhan-web](https://github.com/Serzhan-web)) | Author of tests (#2), reviewer of PR #3 | [PR #4](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/pull/4), [`ad01058`](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/commit/ad0105835c03dd9a3b7366d48e48fa42158d972e) |

Class day and time: Tuesday 16:00-19:00
We had different implementations, so Student A's project (`FaradeiKBTU`) was used as the base.

## Repository
- URL: https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13
- Imported commit: [`1fa312e3fd3933d52fef7cc15c45d244bc8f6c15`](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/commit/1fa312e3fd3933d52fef7cc15c45d244bc8f6c15)
- Baseline commit (with README): [`0dc2bad2646f6938d6d44d1aa50aa61603a114ae`](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/commit/0dc2bad2646f6938d6d44d1aa50aa61603a114ae)
- Final commit: [`a85ba0db70cfb64a74f5c5f729178a73c0098aef`](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/commit/a85ba0db70cfb64a74f5c5f729178a73c0098aef)
- Live demo: N/A (not published)

## Traceability
| Issue | Owner | Branch | Commit | PR | Review | Tests | Merge |
|---|---|---|---|---|---|---|---|
| [#1 message](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/issues/1) | `FaradeiKBTU` (A) | `fix/duration-feedback` | [`34af42b`](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/commit/34af42bba92a898a447a336efede4be78f659442) | [PR #3](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/pull/3) | [Approved by Serzhan-web](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/pull/3#pullrequestreview-6136621346) (3 inline comments) | `npm test` 11/11, `lint`/`typecheck`/`build` pass | [`0203c82`](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/commit/0203c82a58908f02202cb980f0ee14a39a43e1a6) |
| [#2 tests](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/issues/2) | `Serzhan-web` (B) | `test/121-minutes` | [`ad01058`](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/commit/ad0105835c03dd9a3b7366d48e48fa42158d972e) | [PR #4](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/pull/4) | [Approved by FaradeiKBTU](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/pull/4#pullrequestreview-6137160203) (2 inline comments + replies) | `npm test` 15/15 (on baseline `validation.ts`: 1 fail / 14 pass), `lint`/`typecheck`/`build` pass | [`a85ba0d`](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/commit/a85ba0db70cfb64a74f5c5f729178a73c0098aef) |

## Test results
Command: `npm test` (`vitest run`), all observed from local runs.

| Case | Expected | Observed |
|---|---|---|
| Baseline suite | 11 pass | `11 passed (11)` (`src/acceptance.test.ts`, exit code 0) |
| Duration 0 | `INVALID_DURATION`, old message | `INVALID_DURATION`, `"Duration must be greater than 0 and at most 120 minutes."` (pass in `src/validation.test.ts` & T4) |
| Duration 120 | `AVAILABLE` (free slot) | `AVAILABLE` (pass in `src/validation.test.ts`) |
| Duration 121 | `INVALID_DURATION`, new message | `INVALID_DURATION`, `"Booking duration cannot exceed 120 minutes. You entered 121."` (pass in `src/validation.test.ts` & UI `after.png`) |
| Overlap (T2) | `OVERLAP` | `OVERLAP` (pass in `src/acceptance.test.ts`) |
| Blocked room (T3) | `ROOM_BLOCKED` | `ROOM_BLOCKED` (pass in `src/acceptance.test.ts`) |
| Adjacent interval (T7) | `AVAILABLE` | `AVAILABLE` (pass in `src/acceptance.test.ts`) |
| Bookings unchanged | identical | Identical JSON snapshot in `T8` and `src/validation.test.ts` (pass) |
| New tests on old code | 1 fail, 14 pass | `1 failed \| 14 passed (15)` (exit code 1; failed `121 minutes is rejected with a clear message` against `0dc2bad`) |
| Final suite | 15 pass | `15 passed (15)` (`src/validation.test.ts` 4 + `src/acceptance.test.ts` 11, exit code 0) |

## Human review
- **PR #3 (`fix/duration-feedback` -> `main`):** Reviewed and **APPROVED** by `Serzhan-web` ([review](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/pull/3#pullrequestreview-6136621346)) with 3 non-blocking inline comments on `src/validation.ts` ([line 40 hint](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/pull/3#discussion_r4758307895), [line 41 <= 120 message](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/pull/3#discussion_r4758307903), [line 40 120.5/Infinity](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/pull/3#discussion_r4758307915)). Merged after approval ([`0203c82`](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/commit/0203c82a58908f02202cb980f0ee14a39a43e1a6)).
- **PR #4 (`test/121-minutes` -> `main`):** Reviewed and **APPROVED** by `FaradeiKBTU` ([review](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/pull/4#pullrequestreview-6137160203)) with inline comments on `src/validation.test.ts` ([line 6](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/pull/4#discussion_r4758688681), [line 24](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/pull/4#discussion_r4758694468)) and follow-up discussion with `Serzhan-web`. Merged by `Serzhan-web` after approval ([`a85ba0d`](https://github.com/FaradeiKBTU/SoftwareEngineeringPractice13/commit/a85ba0db70cfb64a74f5c5f729178a73c0098aef)).

## AI tools used
- **Antigravity**, version/model: not recorded (repository workflow, local verification commands, report draft).
- **Claude Sonnet 5.5** (used by Student A: prepared the proposed validation message change, regression tests, README, step-by-step guide, report template initial AI review findings, verification of those findings and the reflection draft).

## AI review (read-only review of PR #3 and PR #4 diffs)
The AI assistants also helped author/prepare changes in the workflow, so this is not an independent review. Verdicts below come from a follow-up check by Claude Sonnet 5.5 on final commit `a85ba0d`; this is AI verification, not a separate human check.

| # | View | File & Line | Severity | Finding | How to verify | Verdict (AI-checked) |
|---|---|---|---|---|---|---|
| 1 | Security | `src/validation.ts:40`, `src/components/VerdictBanner.tsx:73` | Info | `${durationMinutes}` is formatted from a `number` and rendered as React text (`{result.message}`); no `dangerouslySetInnerHTML` or HTML injection path exists. | Inspect `src/validation.ts:40` and `src/components/VerdictBanner.tsx:73`. | confirmed (code search: no `dangerouslySetInnerHTML`) |
| 2 | Performance | `src/validation.ts:38-41` | Info | Adds one O(1) numeric comparison (`durationMinutes > MAX_DURATION_MIN`) on the rejected path only; negligible runtime cost. | Read `git show 34af42b`. | confirmed (code reading) |
| 3 | Tests | `src/validation.test.ts:13-26` | Low | Covers `121`, `120`, `0`, and `BOOKINGS` immutability (`lines 28-32`), but lacks message checks for negative, fractional (e.g. `120.5`), `NaN`, or `Infinity` durations. | Read `src/validation.test.ts`. | confirmed (test file reading) |
| 4 | Tests | `src/validation.test.ts:6, 20-22` | Info | Uses `START = '2026-12-15T11:00'`, which touches booking `B1` (`10:00–11:00`) at the endpoint; passes because touching endpoints are allowed, though a non-adjacent time would decouple the tests. | Compare `src/validation.test.ts:6` with `src/data.ts`. | confirmed (compared with `src/data.ts`; the 120-minute slot also touches B2 at 13:00) |
| 5 | Security / UX | `src/App.tsx:78-86, 108` | Low | `<input type="number" max={120}>` does not block typing `121` because the button uses `type="button"`; `src/validation.ts:37-40` enforces the limit. | Enter `121` in the UI and click Check availability. | confirmed by code reading |
| 6 | UX | `src/validation.ts:40` | Low | Very large numbers render in JS exponential notation (e.g. `1e21` -> `1e+21`) in `${durationMinutes}`. | Call `validateInput('2026-12-15T11:30', 1e21, 0)`. | confirmed (executed: message shows `1e+21`) |
| 7 | Security (outside diff) | `package-lock.json` | Needs triage | `npm ci` reported 25 vulnerabilities (2 low, 7 moderate, 13 high, 3 critical); untouched by PR #3 and PR #4. | Run `npm audit`. | unverified (`npm audit` reports vulnerabilities; impact not triaged) |

## Background-agent task (plan only, not executed)
- Task: add a regression test for a 121-minute request (Issue #2).
- Allowed files: read the repository; edit only `src/validation.test.ts`.
- Allowed commands: `npm ci`, `npm test`, `npm run lint`, `npm run typecheck`.
- Limits: max runtime 15 minutes, isolated sandbox, fictional data only; network allowed only for installing locked npm dependencies.
- Forbidden: secrets/credentials, production access, deployment, direct push or merge to `main`, weakening or deleting existing assertions.
- Deliverables: feature branch (`test/121-minutes`), diff, test logs, pull request linking Issue #2.
- Approval: human reviews the diff and test logs; merge only after human Approve and passing tests.
- Rollback: close the PR before merge; if merged, run `git revert <merge_commit_sha>` via a new PR.

## Merge decision
**MERGE** — Both PR #3 (fix in `src/validation.ts`) and PR #4 (regression tests in `src/validation.test.ts`) were reviewed and approved by the teammate, introduced minimal scoped changes without modifying booking logic or hardcoded data, and passed `npm test` (15/15), `npm run lint`, `npm run typecheck`, and `npm run build` (plus verified failure of the new 121-minute test against baseline `src/validation.ts`).

## Reflection
Working through issues, separate branches and pull requests kept each change small and traceable: one PR changed the validation message and the other added its tests. Review raised questions about boundary and unusual values such as 120, 120.5, Infinity and negative durations before or during merging. Running the new test against the old code showed that it really detects the previous message.
