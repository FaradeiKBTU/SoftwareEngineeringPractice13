import { BOOKINGS } from './data';
import { checkAvailability } from './availability';
import type { ReasonCode } from './types';

export interface TestResult {
  id: string;
  name: string;
  passed: boolean;
  expected: ReasonCode;
  actual: ReasonCode;
  detail: string;
}

export interface SnapshotResult {
  passed: boolean;
  before: string;
  after: string;
}

// Fixed "now" so tests are deterministic: before the 2026-12-15 booking day.
const NOW_MS = Date.parse('2026-11-01T00:00:00');

interface Case {
  id: string;
  name: string;
  start: string;
  duration: number;
  blocked: boolean;
  expected: ReasonCode;
}

const CASES: Case[] = [
  { id: 'T1', name: '11:30/60 free slot -> AVAILABLE', start: '2026-12-15T11:30', duration: 60, blocked: false, expected: 'AVAILABLE' },
  { id: 'T2', name: '10:30/60 overlaps B1 -> OVERLAP', start: '2026-12-15T10:30', duration: 60, blocked: false, expected: 'OVERLAP' },
  { id: 'T3', name: '11:30/30 blocked -> ROOM_BLOCKED', start: '2026-12-15T11:30', duration: 30, blocked: true, expected: 'ROOM_BLOCKED' },
  { id: 'T4', name: 'duration 0 -> INVALID_DURATION', start: '2026-12-15T11:30', duration: 0, blocked: false, expected: 'INVALID_DURATION' },
  { id: 'T5', name: 'duration 121 -> INVALID_DURATION', start: '2026-12-15T11:30', duration: 121, blocked: false, expected: 'INVALID_DURATION' },
  { id: 'T6', name: '2025-01-01 09:00/60 past -> INVALID_START_PAST', start: '2025-01-01T09:00', duration: 60, blocked: false, expected: 'INVALID_START_PAST' },
  { id: 'T7', name: '11:00/60 adjacent to B1 -> AVAILABLE', start: '2026-12-15T11:00', duration: 60, blocked: false, expected: 'AVAILABLE' },
];

export function runAcceptanceTests(): TestResult[] {
  return CASES.map((c) => {
    const result = checkAvailability(c.start, c.duration, c.blocked, BOOKINGS, NOW_MS);
    const passed = result.reasonCode === c.expected;
    return {
      id: c.id,
      name: c.name,
      passed,
      expected: c.expected,
      actual: result.reasonCode,
      detail: result.message,
    };
  });
}

export function runSnapshotTest(): SnapshotResult {
  const before = JSON.stringify(BOOKINGS);
  // Run all checks (they must never mutate bookings).
  CASES.forEach((c) => checkAvailability(c.start, c.duration, c.blocked, BOOKINGS, NOW_MS));
  const after = JSON.stringify(BOOKINGS);
  return { passed: before === after, before, after };
}
