import type { Booking } from './types';

export const ROOM_NAME = 'A-101';

// Hardcoded fictional bookings for room A-101 on 2026-12-15.
// Do not change these ever.
const RAW_BOOKINGS: Booking[] = [
  { id: 'B1', start: '2026-12-15T10:00', end: '2026-12-15T11:00' },
  { id: 'B2', start: '2026-12-15T13:00', end: '2026-12-15T14:30' },
  { id: 'B3', start: '2026-12-15T16:00', end: '2026-12-15T17:00' },
];

export const BOOKINGS: readonly Booking[] = Object.freeze(
  RAW_BOOKINGS.map((b) => Object.freeze({ ...b })),
);
