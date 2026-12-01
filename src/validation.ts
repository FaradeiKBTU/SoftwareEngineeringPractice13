export type CheckResult =
  | { valid: false; reasonCode: 'INVALID_START_FORMAT' | 'INVALID_START_PAST' | 'INVALID_DURATION'; message: string }
  | { valid: true };

const MINUTE_MS = 60_000;
const MAX_DURATION_MIN = 120;

export function parseDatetime(value: string): number | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (trimmed.length === 0) return null;
  // datetime-local values look like "YYYY-MM-DDTHH:mm"
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(trimmed)) return null;
  const ms = Date.parse(`${trimmed}:00`);
  return Number.isNaN(ms) ? null : ms;
}

export function validateInput(start: string, durationMinutes: number, nowMs: number): CheckResult {
  // Check order: start format -> start in future -> duration
  const startMs = parseDatetime(start);
  if (startMs === null) {
    return {
      valid: false,
      reasonCode: 'INVALID_START_FORMAT',
      message: 'Start date/time is not a valid datetime (expected YYYY-MM-DDTHH:mm).',
    };
  }

  if (startMs <= nowMs) {
    return {
      valid: false,
      reasonCode: 'INVALID_START_PAST',
      message: 'Start time must be in the future.',
    };
  }

  if (!(durationMinutes > 0 && durationMinutes <= MAX_DURATION_MIN)) {
    const message =
      durationMinutes > MAX_DURATION_MIN
        ? `Booking duration cannot exceed ${MAX_DURATION_MIN} minutes. You entered ${durationMinutes}.`
        : `Duration must be greater than 0 and at most ${MAX_DURATION_MIN} minutes.`;
    return {
      valid: false,
      reasonCode: 'INVALID_DURATION',
      message,
    };
  }

  return { valid: true };
}

export const MINUTE_MS_EXPORT = MINUTE_MS;
export const MAX_DURATION_MINUTES = MAX_DURATION_MIN;
