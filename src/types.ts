export type ReasonCode =
  | 'AVAILABLE'
  | 'OVERLAP'
  | 'ROOM_BLOCKED'
  | 'INVALID_START_FORMAT'
  | 'INVALID_START_PAST'
  | 'INVALID_DURATION';

export interface Booking {
  id: string;
  start: string; // ISO datetime string, e.g. "2026-12-15T10:00"
  end: string;
}

export interface AvailabilityResult {
  available: boolean;
  reasonCode: ReasonCode;
  message: string;
}
