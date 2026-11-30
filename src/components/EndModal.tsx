import { AlertOctagon, CheckCircle2, RotateCcw } from 'lucide-react';

interface EndModalProps {
  outcome: 'won' | 'blackout';
  finalBatteryMWh: number;
  hoursSurvived: number;
  totalHours: number;
  blackoutReason: string | null;
  onRestart: () => void;
}

export function EndModal({
  outcome,
  finalBatteryMWh,
  hoursSurvived,
  totalHours,
  blackoutReason,
  onRestart,
}: EndModalProps) {
  const isWin = outcome === 'won';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-[#1E293B] p-6 shadow-2xl">
        <div className="flex items-start gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
              isWin
                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400'
                : 'border-red-500/40 bg-red-500/15 text-red-400'
            }`}
          >
            {isWin ? <CheckCircle2 className="h-5 w-5" /> : <AlertOctagon className="h-5 w-5" />}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-100">
              {isWin
                ? 'Grid Secured! You Kept the Lights On'
                : 'BLACKOUT — Welcome to Stage 6!'}
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              {isWin
                ? 'The Karoo town stayed powered through kickoff, halftime kettles, and bedtime.'
                : blackoutReason ?? 'Town demand went unmet.'}
            </p>
          </div>
        </div>

        {/* Mini scorecard */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-700/80 bg-slate-900/70 p-3.5">
            <p className="text-[11px] font-medium tracking-wider text-slate-400 uppercase">
              Final Battery
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-100">
              {finalBatteryMWh} <span className="text-xs font-normal text-slate-400">MWh</span>
            </p>
          </div>
          <div className="rounded-xl border border-slate-700/80 bg-slate-900/70 p-3.5">
            <p className="text-[11px] font-medium tracking-wider text-slate-400 uppercase">
              Hours Survived
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-100">
              {hoursSurvived} <span className="text-xs font-normal text-slate-400">/ {totalHours}</span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onRestart}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-white cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Play Again</span>
        </button>
      </div>
    </div>
  );
}
