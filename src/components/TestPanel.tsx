import { useState } from 'react';
import { FlaskConical, Play, CheckCircle2, XCircle } from 'lucide-react';
import type { TestResult } from '@/acceptanceTests';

interface TestPanelProps {
  results: TestResult[] | null;
  snapshotPassed: boolean | null;
  onRun: () => void;
  running: boolean;
}

export function TestPanel({ results, snapshotPassed, onRun, running }: TestPanelProps) {
  const [open, setOpen] = useState(false);

  return (
    <section className="rounded-2xl border-2 border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <FlaskConical className="w-5 h-5 text-teal-600" />
          <h3 className="text-sm font-semibold text-slate-700">Run tests</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRun}
            disabled={running}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3 py-1.5 text-sm font-medium text-white
              hover:bg-teal-700 active:scale-[0.98] transition-all disabled:opacity-60"
          >
            <Play className="w-4 h-4" />
            {results ? 'Re-run' : 'Run 8 tests'}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="text-xs text-slate-500 hover:text-slate-700"
          >
            {open ? 'Hide' : 'Details'}
          </button>
        </div>
      </div>

      {results && (
        <ul className="mt-3 space-y-1.5">
          {results.map((t) => (
            <li
              key={t.id}
              className="flex items-start gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm"
            >
              {t.passed ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
              ) : (
                <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
              )}
              <div className="min-w-0">
                <span className={`font-medium ${t.passed ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {t.id} {t.passed ? 'PASS' : 'FAIL'}
                </span>
                <span className="text-slate-600"> — {t.name}</span>
                {!t.passed && (
                  <p className="text-xs text-rose-600 mt-0.5">
                    Expected {t.expected}, got {t.actual}
                  </p>
                )}
              </div>
            </li>
          ))}
          {/* T8 snapshot */}
          <li className="flex items-start gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm">
            {snapshotPassed ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
            ) : (
              <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
            )}
            <div className="min-w-0">
              <span className={`font-medium ${snapshotPassed ? 'text-emerald-700' : 'text-rose-700'}`}>
                T8 {snapshotPassed ? 'PASS' : 'FAIL'}
              </span>
              <span className="text-slate-600"> — bookings unchanged (JSON snapshot)</span>
              {!snapshotPassed && (
                <p className="text-xs text-rose-600 mt-0.5">Bookings JSON changed during checks.</p>
              )}
            </div>
          </li>
        </ul>
      )}

      {open && (
        <div className="mt-3 rounded-lg bg-slate-50 p-3 text-xs text-slate-500 space-y-1">
          <p className="font-medium text-slate-600">Check order &amp; overlap rule</p>
          <p>Validation: start format → start in future → duration. Then: blocked → overlap.</p>
          <p>Overlap = newStart &lt; bookingEnd AND newEnd &gt; bookingStart (adjacent allowed).</p>
          <p>Bookings are Object.freeze'd and never mutated by checks.</p>
        </div>
      )}
    </section>
  );
}
