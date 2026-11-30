import { AlertTriangle, Cloud, CloudSun, Pause, Play, Sun, Wind, Zap } from 'lucide-react';
import type { HourlySlot } from '../types';

interface TopBarProps {
  slot: HourlySlot;
  hourIndex: number;
  totalHours: number;
  progressPercent: number;
  isPaused: boolean;
  onTogglePause: () => void;
}

/** Selects a subtle, clean weather icon matching the slot's Karoo conditions. */
function WeatherIcon({ slot }: { slot: HourlySlot }) {
  if (slot.solar === 0 && slot.wind >= 15) {
    return <Wind className="h-4 w-4 text-sky-400" />;
  }
  if (slot.solar === 0) {
    return <Cloud className="h-4 w-4 text-slate-400" />;
  }
  if (slot.event?.includes('Cloud')) {
    return <CloudSun className="h-4 w-4 text-amber-300" />;
  }
  return <Sun className="h-4 w-4 text-amber-400" />;
}

export function TopBar({
  slot,
  hourIndex,
  totalHours,
  progressPercent,
  isPaused,
  onTogglePause,
}: TopBarProps) {
  const isAlert = Boolean(slot.event || slot.isPeak);
  const bannerText = slot.event ? `${slot.phase} — ${slot.event}` : slot.phase;

  return (
    <header className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-stretch">
      {/* Left: Title, clock, pause control, and hour countdown bar */}
      <div className="flex flex-col justify-between rounded-xl border border-slate-700/80 bg-[#1E293B] px-4 py-3 lg:col-span-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-emerald-400" />
              <h1 className="text-sm font-semibold tracking-wider text-slate-100 uppercase">
                Watts for Supper
              </h1>
            </div>
            <p className="mt-0.5 text-xs text-slate-400">Rugby Match Night · Karoo Grid</p>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="rounded-md border border-slate-700 bg-slate-900/80 px-2.5 py-1 font-mono text-base font-semibold tabular-nums text-slate-100">
              {slot.time}
            </span>
            <button
              type="button"
              onClick={onTogglePause}
              aria-label={isPaused ? 'Resume simulation' : 'Pause simulation'}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-600 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-700 cursor-pointer"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-slate-300" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Hour countdown progress bar */}
        <div className="mt-3">
          <div className="mb-1 flex items-center justify-between text-[11px] text-slate-400">
            <span>
              Hour <span className="font-mono tabular-nums text-slate-300">{hourIndex + 1}</span> of{' '}
              <span className="font-mono tabular-nums text-slate-300">{totalHours}</span>
            </span>
            <span className="font-mono tabular-nums">
              {isPaused ? 'PAUSED' : `${Math.max(0, Math.ceil((100 - progressPercent) / 10))}s`}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-900">
            <div
              className={`h-full transition-[width] duration-75 ease-linear ${
                isPaused ? 'bg-slate-500' : 'bg-emerald-500'
              }`}
              style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
            />
          </div>
        </div>
      </div>

      {/* Center: Phase / Surprise Event alert banner */}
      <div
        className={`flex items-center gap-3 rounded-xl border px-4 py-3 lg:col-span-5 ${
          isAlert
            ? 'border-amber-500/70 bg-amber-500/10 text-amber-200'
            : 'border-slate-700/80 bg-[#1E293B] text-slate-200'
        }`}
      >
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
            isAlert
              ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
              : 'border-slate-700 bg-slate-900/70 text-slate-400'
          }`}
        >
          <AlertTriangle className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-medium tracking-wider uppercase opacity-75">
            {slot.event ? 'Grid Event Active' : slot.isPeak ? 'Peak Demand Window' : 'Current Phase'}
          </p>
          <p className="truncate text-sm font-semibold">{bannerText}</p>
        </div>
      </div>

      {/* Right: Karoo Forecast Card */}
      <div className="flex items-center justify-between rounded-xl border border-slate-700/80 bg-[#1E293B] px-4 py-3 lg:col-span-3">
        <div>
          <p className="text-[11px] font-medium tracking-wider text-slate-400 uppercase">
            Karoo Forecast
          </p>
          <div className="mt-1 flex items-center gap-2">
            <WeatherIcon slot={slot} />
            <span className="text-sm font-medium text-slate-100">{slot.weather}</span>
          </div>
        </div>
        <div className="text-right">
          <span className="font-mono text-2xl font-semibold tabular-nums text-slate-100">
            {slot.temperatureC}°C
          </span>
        </div>
      </div>
    </header>
  );
}
