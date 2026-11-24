import { useState } from 'react';
import { Search, Building2, Info, Lock } from 'lucide-react';
import { BOOKINGS, ROOM_NAME } from '@/data';
import { checkAvailability } from '@/availability';
import type { AvailabilityResult } from '@/types';
import { VerdictBanner } from '@/components/VerdictBanner';
import { TestPanel } from '@/components/TestPanel';
import { runAcceptanceTests, runSnapshotTest, type TestResult } from '@/acceptanceTests';

function fmtBooking(b: { id: string; start: string; end: string }): string {
  return `${b.start.replace('T', ' ')} – ${b.end.replace('T', ' ')}`;
}

export default function App() {
  const [start, setStart] = useState('2026-12-15T11:30');
  const [duration, setDuration] = useState('60');
  const [blocked, setBlocked] = useState(false);
  const [result, setResult] = useState<AvailabilityResult | null>(null);

  const [testResults, setTestResults] = useState<TestResult[] | null>(null);
  const [snapshotPassed, setSnapshotPassed] = useState<boolean | null>(null);
  const [running, setRunning] = useState(false);

  const handleCheck = () => {
    const dur = Number(duration);
    const r = checkAvailability(start, Number.isNaN(dur) ? -1 : dur, blocked, BOOKINGS);
    setResult(r);
  };

  const handleRunTests = () => {
    setRunning(true);
    const results = runAcceptanceTests();
    const snapshot = runSnapshotTest();
    setTestResults(results);
    setSnapshotPassed(snapshot.passed);
    setRunning(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-slate-100 text-slate-900">
      <header className="border-b border-slate-200/70 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-4 flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-teal-600 text-white">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight">Smart Campus Room Availability Checker</h1>
            <p className="text-xs text-slate-500 hidden sm:block">Room {ROOM_NAME} · Fictional data only</p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: form + result */}
          <div className="space-y-6">
            <section className="rounded-2xl border-2 border-slate-200 bg-white p-5 space-y-4">
              <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Request a slot</h2>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="start" className="text-sm font-medium text-slate-700">
                  Start date &amp; time
                </label>
                <input
                  id="start"
                  type="datetime-local"
                  value={start}
                  onChange={(e) => setStart(e.target.value)}
                  className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-2.5 text-slate-900
                    focus:border-teal-500 focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="duration" className="text-sm font-medium text-slate-700">
                  Duration (minutes, max 120)
                </label>
                <input
                  id="duration"
                  type="number"
                  min={0}
                  max={120}
                  step={1}
                  inputMode="numeric"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="e.g. 60"
                  className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-2.5 text-slate-900 placeholder:text-slate-400
                    focus:border-teal-500 focus:outline-none transition-colors"
                />
              </div>

              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  id="blocked"
                  type="checkbox"
                  checked={blocked}
                  onChange={(e) => setBlocked(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                />
                <span className="text-sm text-slate-700 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-slate-400" />
                  Mark room as blocked
                </span>
              </label>

              <button
                type="button"
                onClick={handleCheck}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3 font-semibold text-white
                  hover:bg-teal-700 active:scale-[0.98] transition-all shadow-sm"
              >
                <Search className="w-5 h-5" />
                Check availability
              </button>
            </section>

            <VerdictBanner result={result} />
          </div>

          {/* Right: info + bookings + test panel */}
          <div className="space-y-6">
            <section className="rounded-2xl border-2 border-slate-200 bg-white p-4">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 shrink-0 mt-0.5 text-teal-600" />
                <div className="text-sm text-slate-600 space-y-1.5">
                  <p className="font-semibold text-slate-800">How it works</p>
                  <ul className="list-disc list-inside space-y-1 text-slate-500">
                    <li>Start must be a valid datetime in the future.</li>
                    <li>Duration must be greater than 0 and at most 120 minutes.</li>
                    <li>A blocked room is always unavailable.</li>
                    <li>Overlaps an existing booking → unavailable (touching at edges is allowed).</li>
                    <li>Nothing is saved or modified — bookings are frozen.</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border-2 border-slate-200 bg-slate-50/50 p-4">
              <h3 className="text-sm font-semibold text-slate-700 mb-3">
                Hardcoded bookings for room {ROOM_NAME} (2026-12-15)
              </h3>
              <ul className="space-y-2">
                {BOOKINGS.map((b) => (
                  <li
                    key={b.id}
                    className="flex items-center justify-between rounded-lg bg-white px-3 py-2 border border-slate-100"
                  >
                    <span className="text-sm font-medium text-slate-700">{b.id}</span>
                    <span className="text-sm text-slate-600">{fmtBooking(b)}</span>
                  </li>
                ))}
              </ul>
            </section>

            <TestPanel
              results={testResults}
              snapshotPassed={snapshotPassed}
              onRun={handleRunTests}
              running={running}
            />
          </div>
        </div>
      </main>

      <footer className="mx-auto max-w-5xl px-4 sm:px-6 pb-8">
        <p className="text-center text-xs text-slate-400">
          Fictional data only. Nothing is saved. No login, no payment, no real database.
        </p>
      </footer>
    </div>
  );
}
