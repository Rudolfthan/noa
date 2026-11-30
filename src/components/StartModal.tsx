import { Zap } from 'lucide-react';

interface StartModalProps {
  onStart: () => void;
}

export function StartModal({ onStart }: StartModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl border border-slate-700 bg-[#1E293B] p-6 shadow-2xl">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/15">
            <Zap className="h-5 w-5 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-100">
              Watts for Supper: Rugby Match Night
            </h2>
            <p className="text-xs text-slate-400">Karoo Clean-Energy Grid Control · 07:00–22:00</p>
          </div>
        </div>

        <div className="mt-5 space-y-2.5 rounded-xl border border-slate-700/80 bg-slate-900/60 p-4 text-sm leading-relaxed text-slate-300">
          <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
            How to Play
          </p>
          <p>
            1. Keep the Karoo town powered from <strong className="text-slate-100">07:00 to 22:00</strong> using Solar, Wind, and your <span className="font-mono tabular-nums text-emerald-400">200 MWh</span> Battery Bank.
          </p>
          <p>
            2. Select <strong className="text-emerald-400">CHARGE</strong> when renewables exceed demand, <strong className="text-sky-400">SWITCH</strong> to run directly on renewables, and <strong className="text-amber-400">SUPPLY</strong> to cover deficits.
          </p>
          <p>
            3. Store enough energy midday—when the big rugby match kicks off at <strong className="text-slate-100">18:00</strong>, the sun sets and the wind dies down!
          </p>
        </div>

        <div className="mt-6 flex items-center justify-end">
          <button
            type="button"
            onClick={onStart}
            className="w-full rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 cursor-pointer"
          >
            Start Shift
          </button>
        </div>
      </div>
    </div>
  );
}
