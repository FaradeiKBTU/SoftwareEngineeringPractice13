import { describe, test, expect } from 'vitest';
import { BOOKINGS } from './data';
import { checkAvailability } from './availability';

const NOW_MS = Date.parse('2026-11-01T00:00:00');

function run(start: string, duration: number, blocked: boolean) {
  return checkAvailability(start, duration, blocked, BOOKINGS, NOW_MS);
}

describe('Acceptance tests T1-T8', () => {
  test('T1 11:30/60 -> AVAILABLE', () => {
    expect(run('2026-12-15T11:30', 60, false).reasonCode).toBe('AVAILABLE');
  });
  test('T2 10:30/60 -> OVERLAP', () => {
    expect(run('2026-12-15T10:30', 60, false).reasonCode).toBe('OVERLAP');
  });
  test('T3 11:30/30 blocked -> ROOM_BLOCKED', () => {
    expect(run('2026-12-15T11:30', 30, true).reasonCode).toBe('ROOM_BLOCKED');
  });
  test('T4 duration 0 -> INVALID_DURATION', () => {
    expect(run('2026-12-15T11:30', 0, false).reasonCode).toBe('INVALID_DURATION');
  });
  test('T5 duration 121 -> INVALID_DURATION', () => {
    expect(run('2026-12-15T11:30', 121, false).reasonCode).toBe('INVALID_DURATION');
  });
  test('T6 2025-01-01 09:00/60 -> INVALID_START_PAST', () => {
    expect(run('2025-01-01T09:00', 60, false).reasonCode).toBe('INVALID_START_PAST');
  });
  test('T7 11:00/60 -> AVAILABLE', () => {
    expect(run('2026-12-15T11:00', 60, false).reasonCode).toBe('AVAILABLE');
  });
  test('T8 bookings unchanged after all checks (JSON snapshot)', () => {
    const before = JSON.stringify(BOOKINGS);
    run('2026-12-15T11:30', 60, false);
    run('2026-12-15T10:30', 60, false);
    run('2026-12-15T11:30', 30, true);
    run('2026-12-15T11:30', 0, false);
    run('2026-12-15T11:30', 121, false);
    run('2025-01-01T09:00', 60, false);
    run('2026-12-15T11:00', 60, false);
    expect(JSON.stringify(BOOKINGS)).toBe(before);
  });
});

describe('Check order', () => {
  test('invalid start format is caught before past check', () => {
    expect(run('not-a-date', 60, false).reasonCode).toBe('INVALID_START_FORMAT');
  });
  test('past start is caught before duration check', () => {
    expect(run('2020-01-01T08:00', 0, false).reasonCode).toBe('INVALID_START_PAST');
  });
  test('blocked is evaluated after validation passes', () => {
    expect(run('2026-12-15T09:00', 0, true).reasonCode).toBe('INVALID_DURATION');
    expect(run('2026-12-15T11:30', 30, true).reasonCode).toBe('ROOM_BLOCKED');
  });
});
