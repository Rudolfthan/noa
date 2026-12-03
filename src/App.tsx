import { useCallback, useEffect, useState } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { EndModal } from './components/EndModal';
import { GridDiagram } from './components/GridDiagram';
import { MetricBar } from './components/MetricBar';
import { StartModal } from './components/StartModal';
import { TopBar } from './components/TopBar';
import {
  HOURLY_SCHEDULE,
  HOUR_DURATION_MS,
  INITIAL_BATTERY_MWH,
} from './data/gameData';
import { evaluateHour } from './engine/gridMath';
import type { GamePhase, GridMode } from './types';

const TICK_INTERVAL_MS = 50;

export function App() {
  const [gamePhase, setGamePhase] = useState<GamePhase>('start');
  const [hourIndex, setHourIndex] = useState(0);
  const [mode, setMode] = useState<GridMode>('DIRECT');
  const [batteryMWh, setBatteryMWh] = useState(INITIAL_BATTERY_MWH);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [hoursSurvived, setHoursSurvived] = useState(0);
  const [blackoutReason, setBlackoutReason] = useState<string | null>(null);

  const currentSlot = HOURLY_SCHEDULE[hourIndex];
  const progressPercent = (elapsedMs / HOUR_DURATION_MS) * 100;

  const resetAndStart = useCallback(() => {
    setHourIndex(0);
    setMode('DIRECT');
    setBatteryMWh(INITIAL_BATTERY_MWH);
    setIsPaused(false);
    setElapsedMs(0);
    setHoursSurvived(0);
    setBlackoutReason(null);
    setGamePhase('playing');
  }, []);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  // Keyboard shortcuts: 1 = CHARGE, 2 = DIRECT, 3 = SUPPLY, Space = Pause/Play
  useEffect(() => {
    if (gamePhase !== 'playing') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === '1') setMode('CHARGE');
      else if (event.key === '2') setMode('DIRECT');
      else if (event.key === '3') setMode('SUPPLY');
      else if (event.code === 'Space') {
        event.preventDefault();
        setIsPaused((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gamePhase]);

  // Smooth 50ms clock tick for the 10-second hour countdown
  useEffect(() => {
    if (gamePhase !== 'playing' || isPaused) return;

    const timer = window.setInterval(() => {
      setElapsedMs((prev) => prev + TICK_INTERVAL_MS);
    }, TICK_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [gamePhase, isPaused]);

  // Resolve the completed hour as soon as elapsedMs reaches 10,000 ms
  useEffect(() => {
    if (gamePhase !== 'playing' || elapsedMs < HOUR_DURATION_MS) return;

    const evaluation = evaluateHour(mode, batteryMWh, currentSlot);

    if (evaluation.isBlackout) {
      setBatteryMWh(evaluation.nextBatteryMWh);
      setBlackoutReason(evaluation.blackoutReason);
      setGamePhase('blackout');
      return;
    }

    const completedHours = hourIndex + 1;
    setBatteryMWh(evaluation.nextBatteryMWh);
    setHoursSurvived(completedHours);

    if (hourIndex === HOURLY_SCHEDULE.length - 1) {
      setGamePhase('won');
      return;
    }

    setHourIndex((prev) => prev + 1);
    setElapsedMs(0);
  }, [gamePhase, elapsedMs, mode, batteryMWh, currentSlot, hourIndex]);

  return (
    <div className="min-h-screen bg-[#0D0F12] px-3 py-3 text-zinc-100 md:px-6 md:py-5">
      <div className="mx-auto max-w-7xl divide-y divide-[#262B34] overflow-hidden rounded-lg border border-[#262B34] bg-[#15181E]">
        <TopBar
          slot={currentSlot}
          hourIndex={hourIndex}
          totalHours={HOURLY_SCHEDULE.length}
          progressPercent={progressPercent}
          isPaused={isPaused}
          onTogglePause={togglePause}
        />

        <main className="grid grid-cols-1 divide-y divide-[#262B34] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          <div className="lg:col-span-9">
            <GridDiagram
              slot={currentSlot}
              mode={mode}
              batteryMWh={batteryMWh}
              isBlackout={gamePhase === 'blackout'}
              isPaused={isPaused || gamePhase !== 'playing'}
            />
          </div>
          <div className="lg:col-span-3">
            <ControlPanel
              mode={mode}
              slot={currentSlot}
              onSelectMode={setMode}
              disabled={gamePhase !== 'playing'}
            />
          </div>
        </main>

        <MetricBar slot={currentSlot} batteryMWh={batteryMWh} />
      </div>

      {gamePhase === 'start' && <StartModal onStart={resetAndStart} />}

      {(gamePhase === 'won' || gamePhase === 'blackout') && (
        <EndModal
          outcome={gamePhase}
          finalBatteryMWh={batteryMWh}
          hoursSurvived={hoursSurvived}
          totalHours={HOURLY_SCHEDULE.length}
          blackoutReason={blackoutReason}
          onRestart={resetAndStart}
        />
      )}
    </div>
  );
}

export default App;
