/** Operating mode selected by the grid operator. */
export type GridMode = 'CHARGE' | 'DIRECT' | 'SUPPLY';

/** High-level lifecycle phase of the shift. */
export type GamePhase = 'start' | 'playing' | 'won' | 'blackout';

/** One 1-hour slot in the 07:00–22:00 Springbok Town schedule. */
export interface HourlySlot {
  /** Clock label (e.g. "07:00"). */
  time: string;
  /** Descriptive phase shown in the top alert banner when no event overrides it. */
  phase: string;
  /** Town electricity demand in MW. */
  demand: number;
  /** Solar PV generation in MW. */
  solar: number;
  /** Wind turbine generation in MW. */
  wind: number;
  /** Short Springbok weather summary for the forecast card. */
  weather: string;
  /** Ambient temperature in degrees Celsius. */
  temperatureC: number;
  /** Optional surprise event headline (triggers amber highlight in top banner). */
  event?: string;
  /** Marks evening match-night peak hours (also highlights the top banner). */
  isPeak?: boolean;
}

/** Instantaneous supply vs. demand summary for an hour. */
export interface GridBalance {
  renewableSupply: number;
  netBalance: number;
}

/** Outcome of resolving one completed hour under the active GridMode. */
export interface HourEvaluation {
  nextBatteryMWh: number;
  batteryDeltaMWh: number;
  isBlackout: boolean;
  blackoutReason: string | null;
}
