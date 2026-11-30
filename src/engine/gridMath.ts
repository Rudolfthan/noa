import { MAX_BATTERY_MWH } from '../data/gameData';
import type { GridBalance, GridMode, HourEvaluation, HourlySlot } from '../types';

/**
 * Computes combined clean generation and net surplus/deficit (MW).
 * Positive netBalance = surplus available to charge the battery.
 * Negative netBalance = deficit that must be covered by battery SUPPLY.
 */
export function calculateGridBalance(
  solar: number,
  wind: number,
  demand: number,
): GridBalance {
  const renewableSupply = solar + wind;
  const netBalance = renewableSupply - demand;
  return { renewableSupply, netBalance };
}

/**
 * Evaluates a single 1-hour turn. Because each turn lasts 1 in-game hour,
 * 1 MW of surplus or deficit equals 1 MWh of battery energy.
 */
export function evaluateHour(
  mode: GridMode,
  batteryMWh: number,
  slot: HourlySlot,
): HourEvaluation {
  const { netBalance } = calculateGridBalance(slot.solar, slot.wind, slot.demand);

  if (mode === 'CHARGE') {
    if (netBalance < 0) {
      return {
        nextBatteryMWh: batteryMWh,
        batteryDeltaMWh: 0,
        isBlackout: true,
        blackoutReason: `Left grid on CHARGE during a ${Math.abs(netBalance)} MW deficit at ${slot.time}`,
      };
    }
    const nextBatteryMWh = Math.min(MAX_BATTERY_MWH, batteryMWh + netBalance);
    return {
      nextBatteryMWh,
      batteryDeltaMWh: nextBatteryMWh - batteryMWh,
      isBlackout: false,
      blackoutReason: null,
    };
  }

  if (mode === 'SWITCH') {
    if (netBalance < 0) {
      return {
        nextBatteryMWh: batteryMWh,
        batteryDeltaMWh: 0,
        isBlackout: true,
        blackoutReason: `Direct SWITCH mode couldn't cover the ${Math.abs(netBalance)} MW deficit at ${slot.time}`,
      };
    }
    return {
      nextBatteryMWh: batteryMWh,
      batteryDeltaMWh: 0,
      isBlackout: false,
      blackoutReason: null,
    };
  }

  // mode === 'SUPPLY'
  if (netBalance < 0) {
    const deficit = Math.abs(netBalance);
    if (batteryMWh < deficit) {
      return {
        nextBatteryMWh: 0,
        batteryDeltaMWh: -batteryMWh,
        isBlackout: true,
        blackoutReason: `Battery ran dry at ${slot.time} (needed ${deficit} MWh, had ${batteryMWh} MWh)`,
      };
    }
    return {
      nextBatteryMWh: batteryMWh - deficit,
      batteryDeltaMWh: -deficit,
      isBlackout: false,
      blackoutReason: null,
    };
  }

  return {
    nextBatteryMWh: batteryMWh,
    batteryDeltaMWh: 0,
    isBlackout: false,
    blackoutReason: null,
  };
}

/** Converts battery MWh to a rounded 0–100 percentage. */
export function getBatteryPercent(batteryMWh: number): number {
  return Math.round((batteryMWh / MAX_BATTERY_MWH) * 100);
}

export interface VillageStatusBadge {
  label: string;
  tone: 'healthy' | 'charging' | 'warning' | 'blackout';
}

/** Builds the live status badge displayed inside the Village card. */
export function getVillagePowerStatus(
  mode: GridMode,
  slot: HourlySlot,
  batteryMWh: number,
  isBlackout: boolean,
): VillageStatusBadge {
  if (isBlackout) {
    return { label: 'OFFLINE — BLACKOUT', tone: 'blackout' };
  }

  const { netBalance } = calculateGridBalance(slot.solar, slot.wind, slot.demand);
  const sources: string[] = [];

  if (slot.solar > 0) sources.push('SOLAR');
  if (slot.wind > 0) sources.push('WIND');

  if (netBalance < 0) {
    const deficit = Math.abs(netBalance);
    if (mode !== 'SUPPLY') {
      return { label: 'DEFICIT RISK — SELECT SUPPLY', tone: 'warning' };
    }
    if (batteryMWh < deficit) {
      return { label: 'LOW BATTERY — CRITICAL DEFICIT', tone: 'warning' };
    }
    const batterySources = ['BATTERY', ...sources];
    return {
      label:
        batterySources.length === 1
          ? 'SUPPLYING: BATTERY ONLY'
          : `SUPPLYING: ${batterySources.join(' + ')}`,
      tone: 'healthy',
    };
  }

  const baseLabel =
    sources.length === 0
      ? 'SUPPLYING: STANDBY'
      : sources.length === 1
        ? `SUPPLYING: ${sources[0]} ONLY`
        : `SUPPLYING: ${sources.join(' + ')}`;

  if (mode === 'CHARGE' && netBalance > 0) {
    return { label: `${baseLabel} · CHARGING`, tone: 'charging' };
  }

  return { label: baseLabel, tone: 'healthy' };
}
