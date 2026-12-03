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
  shortcut: string;
  activeClass: string;
  iconClass: string;
  Icon: typeof BatteryCharging;
}[] = [
  {
    id: 'CHARGE',
    title: 'CHARGE',
    shortcut: '1',
    activeClass: 'border-[#00C2A8] bg-[#00C2A8]/12 text-zinc-100',
    iconClass: 'text-[#00C2A8]',
    Icon: BatteryCharging,
  },
  {
    id: 'DIRECT',
    title: 'DIRECT',
    shortcut: '2',
    activeClass: 'border-zinc-300 bg-zinc-100/12 text-zinc-100',
    iconClass: 'text-zinc-200',
    Icon: ArrowRightLeft,
  },
  {
    id: 'SUPPLY',
    title: 'SUPPLY',
    shortcut: '3',
    activeClass: 'border-amber-500 bg-amber-500/12 text-zinc-100',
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

        <div className="flex flex-col gap-3">
          {MODE_OPTIONS.map((option) => {
            const isActive = mode === option.id;
            const Icon = option.Icon;
            return (
              <button
                key={option.id}
                type="button"
                disabled={disabled}
                onClick={() => onSelectMode(option.id)}
                className={`group flex w-full items-center justify-between rounded-md border px-4 py-4 text-left transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${
                  isActive
                    ? option.activeClass
                    : 'border-[#262B34] bg-[#0D0F12]/70 text-zinc-400 hover:border-[#3A4250] hover:text-zinc-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 ${isActive ? option.iconClass : 'text-zinc-500'}`}
                  />
                  <span className="font-mono text-base font-semibold tracking-wider">
                    {option.title}
                  </span>
                </div>
                <span className="rounded border border-[#262B34] bg-[#15181E] px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                  {option.shortcut}
                </span>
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
