# Smart Campus Room Availability Checker

Checks whether room A-101 is available. Fictional data only; nothing is saved.

## Setup
Requires Node.js 18 or newer.

```bash
npm ci
npm run dev
```

## Tests and checks
```bash
npm test
npm run lint
npm run typecheck
npm run build
```

## Rules
- Start time must be a valid future datetime.
- Duration must be greater than 0 and at most 120 minutes.
- A blocked room is unavailable.
- Overlapping bookings are unavailable; touching endpoints are allowed.
- Existing bookings are never modified.
