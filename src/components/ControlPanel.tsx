import { ArrowRightLeft, BatteryCharging, Zap } from 'lucide-react';
import { calculateGridBalance } from '../engine/gridMath';
import type { GridMode, HourlySlot } from '../types';

interface ControlPanelProps {
  mode: GridMode;
  slot: HourlySlot;
  onSelectMode: (mode: GridMode) => void;
  disabled: boolean;
}

const MODE_OPTIONS: {
  id: GridMode;
  title: string;
  description: string;
  shortcut: string;
  activeClass: string;
  iconClass: string;
  Icon: typeof BatteryCharging;
}[] = [
  {
    id: 'CHARGE',
    title: 'CHARGE',
    description: 'Store surplus renewables into battery (needs surplus).',
    shortcut: '1',
    activeClass: 'border-[#00C2A8] bg-[#00C2A8]/10 text-zinc-100',
    iconClass: 'text-[#00C2A8]',
    Icon: BatteryCharging,
  },
  {
    id: 'SWITCH',
    title: 'SWITCH',
    description: 'Hold battery at 0 MW. Town runs directly on Solar + Wind.',
    shortcut: '2',
    activeClass: 'border-zinc-300 bg-zinc-100/10 text-zinc-100',
    iconClass: 'text-zinc-200',
    Icon: ArrowRightLeft,
  },
  {
    id: 'SUPPLY',
    title: 'SUPPLY',
    description: 'Discharge battery to cover any renewable deficit.',
    shortcut: '3',
    activeClass: 'border-amber-500 bg-amber-500/10 text-zinc-100',
    iconClass: 'text-amber-400',
    Icon: Zap,
  },
];

export function ControlPanel({ mode, slot, onSelectMode, disabled }: ControlPanelProps) {
  const { netBalance } = calculateGridBalance(slot.solar, slot.wind, slot.demand);

  return (
    <aside className="flex h-full flex-col justify-between bg-[#15181E] p-4">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-mono text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
            Grid Dispatch
          </h2>
          <span className="font-mono text-[11px] text-zinc-500">Keys 1–3</span>
        </div>

        <div className="flex flex-col gap-2.5">
          {MODE_OPTIONS.map((option) => {
            const isActive = mode === option.id;
            const Icon = option.Icon;
            return (
              <button
                key={option.id}
                type="button"
                disabled={disabled}
                onClick={() => onSelectMode(option.id)}
                className={`group flex w-full flex-col rounded-md border p-3.5 text-left transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${
                  isActive
                    ? option.activeClass
                    : 'border-[#262B34] bg-[#0D0F12]/70 text-zinc-400 hover:border-[#3A4250] hover:text-zinc-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon
                      className={`h-4 w-4 ${isActive ? option.iconClass : 'text-zinc-500'}`}
                    />
                    <span className="font-mono text-sm font-semibold tracking-wide">
                      {option.title}
                    </span>
                  </div>
                  <span className="rounded border border-[#262B34] bg-[#15181E] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                    {option.shortcut}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {option.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Concise live hourly balance readout */}
      <div className="mt-4 rounded-md border border-[#262B34] bg-[#0D0F12] px-3 py-2.5">
        <p className="font-mono text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
          Hourly Balance
        </p>
        <p className="mt-1 font-mono text-xs tabular-nums">
          {netBalance > 0 ? (
            <span className="text-[#00C2A8]">+{netBalance} MW Surplus</span>
          ) : netBalance < 0 ? (
            <span className="text-amber-400">{netBalance} MW Deficit</span>
          ) : (
            <span className="text-zinc-300">0 MW Balanced</span>
          )}
        </p>
      </div>
    </aside>
  );
}
