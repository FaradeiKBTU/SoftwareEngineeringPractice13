import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import type { AvailabilityResult, ReasonCode } from '@/types';

interface VerdictBannerProps {
  result: AvailabilityResult | null;
}

const CONFIG: Record<ReasonCode, {
  icon: typeof CheckCircle2;
  ring: string;
  iconColor: string;
  title: string;
  titleColor: string;
}> = {
  AVAILABLE: {
    icon: CheckCircle2,
    ring: 'border-emerald-200 bg-emerald-50',
    iconColor: 'text-emerald-600',
    title: 'Available',
    titleColor: 'text-emerald-700',
  },
  OVERLAP: {
    icon: XCircle,
    ring: 'border-rose-200 bg-rose-50',
    iconColor: 'text-rose-600',
    title: 'Unavailable',
    titleColor: 'text-rose-700',
  },
  ROOM_BLOCKED: {
    icon: XCircle,
    ring: 'border-rose-200 bg-rose-50',
    iconColor: 'text-rose-600',
    title: 'Unavailable',
    titleColor: 'text-rose-700',
  },
  INVALID_START_FORMAT: {
    icon: AlertTriangle,
    ring: 'border-amber-200 bg-amber-50',
    iconColor: 'text-amber-600',
    title: 'Invalid input',
    titleColor: 'text-amber-700',
  },
  INVALID_START_PAST: {
    icon: AlertTriangle,
    ring: 'border-amber-200 bg-amber-50',
    iconColor: 'text-amber-600',
    title: 'Invalid input',
    titleColor: 'text-amber-700',
  },
  INVALID_DURATION: {
    icon: AlertTriangle,
    ring: 'border-amber-200 bg-amber-50',
    iconColor: 'text-amber-600',
    title: 'Invalid input',
    titleColor: 'text-amber-700',
  },
};

export function VerdictBanner({ result }: VerdictBannerProps) {
  if (!result) return null;

  const config = CONFIG[result.reasonCode];
  const Icon = config.icon;

  return (
    <div
      role="status"
      className={`rounded-2xl border-2 ${config.ring} p-4 flex items-start gap-3 animate-fadeIn`}
    >
      <Icon className={`w-6 h-6 shrink-0 mt-0.5 ${config.iconColor}`} />
      <div className="min-w-0">
        <p className={`font-semibold ${config.titleColor}`}>{config.title}</p>
        <p className="text-sm text-slate-700 mt-0.5">{result.message}</p>
        <p className="text-xs text-slate-500 mt-1">Reason code: {result.reasonCode}</p>
      </div>
    </div>
  );
}
