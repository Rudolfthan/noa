interface StartModalProps {
  onStart: () => void;
}

export function StartModal({ onStart }: StartModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-lg border border-[#262B34] bg-[#15181E] p-6 shadow-2xl">
        <p className="font-mono text-[11px] font-medium tracking-wider text-[#00C2A8] uppercase">
          Springbok Town Microgrid · Shift Briefing
        </p>
        <h2 className="mt-1 text-lg font-semibold text-zinc-100">
          Watts for Supper: Rugby Match Night
        </h2>

        <div className="mt-5 space-y-2.5 rounded-md border border-[#262B34] bg-[#0D0F12] p-4 text-sm leading-relaxed text-zinc-300">
          <p className="font-mono text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
            How to Play
          </p>
          <p>
            1. Keep Springbok Town powered from <strong className="text-zinc-100">07:00 to 22:00</strong> using Solar, Wind, and your <span className="font-mono tabular-nums text-[#00C2A8]">200 MWh</span> Battery Bank.
          </p>
          <p>
            2. Select <strong className="text-[#00C2A8]">CHARGE</strong> when renewables exceed demand, <strong className="text-zinc-100">DIRECT</strong> to run directly on renewables, and <strong className="text-amber-400">SUPPLY</strong> to cover deficits.
          </p>
          <p>
            3. Store enough energy midday—when the big rugby match kicks off at <strong className="text-zinc-100">18:00</strong>, the sun sets and the wind dies down.
          </p>
        </div>

        <button
          type="button"
          onClick={onStart}
          className="mt-6 w-full rounded-md bg-[#00C2A8] px-5 py-2.5 text-sm font-semibold text-[#0D0F12] transition hover:bg-[#00D6B9] cursor-pointer"
        >
          Start Shift
        </button>
      </div>
    </div>
  );
}
