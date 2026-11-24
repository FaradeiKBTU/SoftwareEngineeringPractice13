import type { AvailabilityResult, Booking } from './types';
import { validateInput } from './validation';

function overlaps(aStart: number, aEnd: number, bStart: number, bEnd: number): boolean {
  // Adjacent intervals are allowed: strict inequalities.
  return aStart < bEnd && aEnd > bStart;
}

export function checkAvailability(
  start: string,
  durationMinutes: number,
  blocked: boolean,
  bookings: readonly Booking[],
  nowMs: number = Date.now(),
): AvailabilityResult {
  const v = validateInput(start, durationMinutes, nowMs);
  if (!v.valid) {
    return { available: false, reasonCode: v.reasonCode, message: v.message };
  }

  // Check order: blocked -> overlap (after validation).
  if (blocked) {
    return {
      available: false,
      reasonCode: 'ROOM_BLOCKED',
      message: 'Room A-101 is blocked and cannot be booked.',
    };
  }

  const startMs = Date.parse(`${start}:00`);
  const endMs = startMs + durationMinutes * 60_000;

  const conflicting = bookings.find((b) => {
    const bStart = Date.parse(`${b.start}:00`);
    const bEnd = Date.parse(`${b.end}:00`);
    return overlaps(startMs, endMs, bStart, bEnd);
  });

  if (conflicting) {
    return {
      available: false,
      reasonCode: 'OVERLAP',
      message: `Room A-101 overlaps an existing booking (${bStartLabel(conflicting)}).`,
    };
  }

  return {
    available: true,
    reasonCode: 'AVAILABLE',
    message: 'Room A-101 is available for the requested time.',
  };
}

function bStartLabel(b: Booking): string {
  const s = b.start.replace('T', ' ');
  const e = b.end.replace('T', ' ');
  return `${s} – ${e}`;
}
