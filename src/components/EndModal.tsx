import { RotateCcw } from 'lucide-react';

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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-lg border border-[#262B34] bg-[#15181E] p-6 shadow-2xl">
        <p
          className={`font-mono text-[11px] font-medium tracking-wider uppercase ${
            isWin ? 'text-[#00C2A8]' : 'text-red-400'
          }`}
        >
          {isWin ? 'Shift Complete' : 'Grid Fault · Blackout'}
        </p>
        <h2 className="mt-1 text-lg font-semibold text-zinc-100">
          {isWin
            ? 'Grid Secured! You Kept the Lights On'
            : 'BLACKOUT — Grid Offline'}
        </h2>
        <p className="mt-1.5 text-sm text-zinc-300">
          {isWin
            ? 'Springbok Town stayed powered through kickoff, halftime kettles, and bedtime.'
            : blackoutReason ?? 'Town demand went unmet.'}
        </p>

        {/* Mini scorecard */}
        <div className="mt-5 grid grid-cols-2 divide-x divide-[#262B34] overflow-hidden rounded-md border border-[#262B34] bg-[#0D0F12]">
          <div className="p-3.5">
            <p className="font-mono text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
              Final Battery
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-zinc-100">
              {finalBatteryMWh} <span className="text-xs font-normal text-zinc-500">MWh</span>
            </p>
          </div>
          <div className="p-3.5">
            <p className="font-mono text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
              Hours Survived
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-zinc-100">
              {hoursSurvived} <span className="text-xs font-normal text-zinc-500">/ {totalHours}</span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onRestart}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-[#0D0F12] transition hover:bg-white cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Play Again</span>
        </button>
      </div>
    </div>
  );
}
