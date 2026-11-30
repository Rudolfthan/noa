import { MAX_BATTERY_MWH } from '../data/gameData';
import { calculateGridBalance, getBatteryPercent } from '../engine/gridMath';
import type { HourlySlot } from '../types';

interface MetricBarProps {
  slot: HourlySlot;
  batteryMWh: number;
}

export function MetricBar({ slot, batteryMWh }: MetricBarProps) {
  const { renewableSupply } = calculateGridBalance(slot.solar, slot.wind, slot.demand);
  const demandExceedsRenewables = slot.demand > renewableSupply;
  const batteryPercent = getBatteryPercent(batteryMWh);

  // Minimal SVG ring math (r = 16, circumference = 2 * pi * 16 ≈ 100.53)
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const coverageRatio = slot.demand === 0 ? 1 : Math.min(1, renewableSupply / slot.demand);
  const strokeDashoffset = circumference * (1 - coverageRatio);

  const batteryBarColor =
    batteryPercent <= 10
      ? 'bg-red-500'
      : batteryPercent <= 25
        ? 'bg-amber-500'
        : 'bg-emerald-500';

  return (
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {/* 1. TOWN DEMAND */}
      <div className="flex items-center justify-between rounded-xl border border-slate-700/80 bg-[#1E293B] p-4">
        <div>
          <p className="text-xs font-medium tracking-wider text-slate-400 uppercase">
            Town Demand
          </p>
          <p className="mt-1 font-mono text-3xl font-semibold tabular-nums text-slate-100">
            {slot.demand} <span className="text-sm font-normal text-slate-400">MW</span>
          </p>
          <p
            className={`mt-1 text-xs ${
              demandExceedsRenewables ? 'text-red-400' : 'text-emerald-400'
            }`}
          >
            {demandExceedsRenewables ? 'Exceeds renewables' : 'Covered by renewables'}
          </p>
        </div>

        {/* Minimal circular ring indicator */}
        <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
          <circle
            cx="22"
            cy="22"
            r={radius}
            fill="none"
            stroke="#0F172A"
            strokeWidth="4"
          />
          <circle
            cx="22"
            cy="22"
            r={radius}
            fill="none"
            stroke={demandExceedsRenewables ? '#EF4444' : '#10B981'}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 22 22)"
          />
        </svg>
      </div>

      {/* 2. SOLAR */}
      <div className="rounded-xl border border-slate-700/80 bg-[#1E293B] p-4">
        <p className="text-xs font-medium tracking-wider text-slate-400 uppercase">Solar</p>
        <p className="mt-1 font-mono text-3xl font-semibold tabular-nums text-slate-100">
          {slot.solar} <span className="text-sm font-normal text-slate-400">MW</span>
        </p>
        <p className="mt-1 text-xs text-slate-400">
          {slot.solar === 0 ? 'No sunlight' : 'Karoo PV array active'}
        </p>
      </div>

      {/* 3. WIND */}
      <div className="rounded-xl border border-slate-700/80 bg-[#1E293B] p-4">
        <p className="text-xs font-medium tracking-wider text-slate-400 uppercase">Wind</p>
        <p className="mt-1 font-mono text-3xl font-semibold tabular-nums text-slate-100">
          {slot.wind} <span className="text-sm font-normal text-slate-400">MW</span>
        </p>
        <p className="mt-1 text-xs text-slate-400">
          {slot.wind === 0 ? 'Calm conditions' : 'Karoo ridge turbines'}
        </p>
      </div>

      {/* 4. BATTERY */}
      <div className="rounded-xl border border-slate-700/80 bg-[#1E293B] p-4">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-xs font-medium tracking-wider text-slate-400 uppercase">Battery</p>
          <span className="font-mono text-xs tabular-nums text-slate-400">
            {MAX_BATTERY_MWH} MWh ({batteryPercent}%)
          </span>
        </div>
        <p className="mt-1 font-mono text-3xl font-semibold tabular-nums text-slate-100">
          {batteryMWh} <span className="text-sm font-normal text-slate-400">MWh</span>
        </p>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-900">
          <div
            className={`h-full transition-all duration-300 ${batteryBarColor}`}
            style={{ width: `${batteryPercent}%` }}
          />
        </div>
      </div>
    </section>
  );
}
