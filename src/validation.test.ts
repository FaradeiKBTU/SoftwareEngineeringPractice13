import { describe, test, expect } from 'vitest';
import { BOOKINGS } from './data';
import { checkAvailability } from './availability';

const NOW_MS = Date.parse('2026-11-01T00:00:00');
const START = '2026-12-15T11:00';

function run(duration: number) {
  return checkAvailability(START, duration, false, BOOKINGS, NOW_MS);
}

describe('Duration limit regression', () => {
  test('121 minutes is rejected with a clear message', () => {
    const result = run(121);
    expect(result.available).toBe(false);
    expect(result.reasonCode).toBe('INVALID_DURATION');
    expect(result.message).toBe('Booking duration cannot exceed 120 minutes. You entered 121.');
  });

  test('120 minutes is still accepted', () => {
    expect(run(120).reasonCode).toBe('AVAILABLE');
  });

  test('0 minutes keeps the original message', () => {
    expect(run(0).message).toBe('Duration must be greater than 0 and at most 120 minutes.');
  });

  test('rejected request does not change bookings', () => {
    const before = JSON.stringify(BOOKINGS);
    run(121);
    expect(JSON.stringify(BOOKINGS)).toBe(before);
  });
});
