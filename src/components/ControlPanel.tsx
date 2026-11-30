import { BatteryCharging, ArrowRightLeft, Zap } from 'lucide-react';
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
    activeClass: 'border-emerald-500 bg-emerald-500/15 text-emerald-100',
    iconClass: 'text-emerald-400',
    Icon: BatteryCharging,
  },
  {
    id: 'SWITCH',
    title: 'SWITCH',
    description: 'Hold battery at 0 MW. Town runs directly on Solar + Wind.',
    shortcut: '2',
    activeClass: 'border-sky-500 bg-sky-500/15 text-sky-100',
    iconClass: 'text-sky-400',
    Icon: ArrowRightLeft,
  },
  {
    id: 'SUPPLY',
    title: 'SUPPLY',
    description: 'Discharge battery to cover any renewable deficit.',
    shortcut: '3',
    activeClass: 'border-amber-500 bg-amber-500/15 text-amber-100',
    iconClass: 'text-amber-400',
    Icon: Zap,
  },
];

export function ControlPanel({ mode, slot, onSelectMode, disabled }: ControlPanelProps) {
  const { netBalance } = calculateGridBalance(slot.solar, slot.wind, slot.demand);

  return (
    <aside className="flex flex-col justify-between rounded-xl border border-slate-700/80 bg-[#1E293B] p-4">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
            Grid Dispatch
          </h2>
          <span className="text-[11px] text-slate-400">Keys 1–3</span>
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
                className={`group flex w-full flex-col rounded-xl border p-3.5 text-left transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${
                  isActive
                    ? option.activeClass
                    : 'border-slate-700 bg-slate-900/60 text-slate-300 hover:border-slate-600 hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon
                      className={`h-4 w-4 ${isActive ? option.iconClass : 'text-slate-400'}`}
                    />
                    <span className="text-sm font-semibold tracking-wide">{option.title}</span>
                  </div>
                  <span className="rounded border border-slate-700 bg-slate-950/60 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                    {option.shortcut}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {option.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Concise live dispatch advisor line */}
      <div className="mt-4 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-2.5">
        <p className="text-[11px] font-medium tracking-wider text-slate-400 uppercase">
          Hourly Balance
        </p>
        <p className="mt-1 font-mono text-xs tabular-nums">
          {netBalance > 0 ? (
            <span className="text-emerald-400">+{netBalance} MW Surplus · Safe to CHARGE</span>
          ) : netBalance < 0 ? (
            <span className="text-amber-400">{netBalance} MW Deficit · Requires SUPPLY</span>
          ) : (
            <span className="text-sky-400">0 MW Balanced · SWITCH is safe</span>
          )}
        </p>
      </div>
    </aside>
  );
}
