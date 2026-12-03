import { Cloud, CloudSun, Pause, Play, Sun, Wind } from 'lucide-react';
import type { HourlySlot } from '../types';

interface TopBarProps {
  slot: HourlySlot;
  hourIndex: number;
  totalHours: number;
  progressPercent: number;
  isPaused: boolean;
  onTogglePause: () => void;
}

/** Minimal weather icon matching the slot's Springbok conditions. */
function WeatherIcon({ slot }: { slot: HourlySlot }) {
  if (slot.solar === 0 && slot.wind >= 15) {
    return <Wind className="h-4 w-4 text-[#00C2A8]" />;
  }
  if (slot.solar === 0) {
    return <Cloud className="h-4 w-4 text-zinc-400" />;
  }
  if (slot.event?.includes('Cloud')) {
    return <CloudSun className="h-4 w-4 text-amber-400" />;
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
    <header className="grid grid-cols-1 divide-y divide-[#262B34] bg-[#15181E] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
      {/* Left: Title, clock, pause control, and hour countdown bar */}
      <div className="flex flex-col justify-between px-4 py-3.5 lg:col-span-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-sm font-semibold tracking-wider text-zinc-100 uppercase">
              Watts for Supper
            </h1>
            <p className="mt-0.5 font-mono text-[11px] tracking-wide text-zinc-400 uppercase">
              Rugby Match Night · Springbok Town
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-md border border-[#262B34] bg-[#0D0F12] px-2.5 py-1 font-mono text-base font-semibold tabular-nums text-zinc-100">
              {slot.time}
            </span>
            <button
              type="button"
              onClick={onTogglePause}
              aria-label={isPaused ? 'Resume simulation' : 'Pause simulation'}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#262B34] bg-[#0D0F12] px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-900 cursor-pointer"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-[#00C2A8]" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-zinc-400" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Hour countdown progress bar */}
        <div className="mt-3">
          <div className="mb-1.5 flex items-center justify-between text-[11px] text-zinc-400">
            <span>
              Hour <span className="font-mono tabular-nums text-zinc-200">{hourIndex + 1}</span> /{' '}
              <span className="font-mono tabular-nums text-zinc-200">{totalHours}</span>
            </span>
            <span className="font-mono tabular-nums">
              {isPaused ? 'PAUSED' : `${Math.max(0, Math.ceil((100 - progressPercent) / 10))}s`}
            </span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-[#0D0F12]">
            <div
              className={`h-full transition-[width] duration-75 ease-linear ${
                isPaused ? 'bg-zinc-600' : 'bg-[#00C2A8]'
              }`}
              style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
            />
          </div>
        </div>
      </div>

      {/* Center: Phase / Surprise Event status strip */}
      <div
        className={`flex flex-col justify-center px-4 py-3.5 lg:col-span-5 ${
          isAlert ? 'border-l-2 border-l-amber-500 bg-amber-500/[0.07]' : ''
        }`}
      >
        <p
          className={`font-mono text-[11px] font-medium tracking-wider uppercase ${
            isAlert ? 'text-amber-400' : 'text-zinc-400'
          }`}
        >
          {slot.event ? 'Grid Event' : slot.isPeak ? 'Peak Window' : 'Current Phase'}
        </p>
        <p className="mt-1 truncate text-sm font-medium text-zinc-100">{bannerText}</p>
      </div>

      {/* Right: Springbok Forecast cell */}
      <div className="flex items-center justify-between px-4 py-3.5 lg:col-span-3">
        <div>
          <p className="font-mono text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
            Springbok Forecast
          </p>
          <div className="mt-1.5 flex items-center gap-2">
            <WeatherIcon slot={slot} />
            <span className="text-sm font-medium text-zinc-200">{slot.weather}</span>
          </div>
        </div>
        <span className="font-mono text-2xl font-semibold tabular-nums text-zinc-100">
          {slot.temperatureC}°C
        </span>
      </div>
    </header>
  );
}
