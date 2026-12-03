import type { HourlySlot } from '../types';

/** Starting energy stored in the Springbok Town battery bank (MWh). */
export const INITIAL_BATTERY_MWH = 60;

/** Maximum usable capacity of the modular 3x3 battery bank (MWh). */
export const MAX_BATTERY_MWH = 200;

/** Real-world milliseconds per in-game hour (10 seconds). */
export const HOUR_DURATION_MS = 10_000;

/**
 * Complete 16-hour schedule from 07:00 to 22:00.
 * Values are balanced so optimal play finishes the shift with 20 MWh remaining.
 */
export const HOURLY_SCHEDULE: HourlySlot[] = [
  {
    time: '07:00',
    phase: 'Morning Rush',
    demand: 50,
    solar: 5,
    wind: 20,
    weather: 'Crisp Dawn',
    temperatureC: 11,
  },
  {
    time: '08:00',
    phase: 'Morning Rush',
    demand: 55,
    solar: 15,
    wind: 20,
    weather: 'Clear Morning',
    temperatureC: 14,
  },
  {
    time: '09:00',
    phase: 'Sun Ramping',
    demand: 45,
    solar: 30,
    wind: 15,
    weather: 'Bright Sun',
    temperatureC: 18,
  },
  {
    time: '10:00',
    phase: 'Midday Boom',
    demand: 40,
    solar: 50,
    wind: 15,
    weather: 'Clear Skies',
    temperatureC: 22,
  },
  {
    time: '11:00',
    phase: 'Midday Boom',
    demand: 40,
    solar: 65,
    wind: 15,
    weather: 'High Sun',
    temperatureC: 26,
  },
  {
    time: '12:00',
    phase: 'Peak Solar',
    demand: 40,
    solar: 55,
    wind: 15,
    weather: 'Partly Cloudy',
    temperatureC: 27,
    event: 'Passing Cloud Cover: Solar -20 MW',
  },
  {
    time: '13:00',
    phase: 'Peak Solar',
    demand: 40,
    solar: 75,
    wind: 10,
    weather: 'Blazing Sun',
    temperatureC: 29,
  },
  {
    time: '14:00',
    phase: 'Afternoon',
    demand: 42,
    solar: 60,
    wind: 12,
    weather: 'Warm Breeze',
    temperatureC: 28,
  },
  {
    time: '15:00',
    phase: 'Afternoon',
    demand: 45,
    solar: 45,
    wind: 15,
    weather: 'Dry Afternoon',
    temperatureC: 26,
  },
  {
    time: '16:00',
    phase: 'Late Afternoon',
    demand: 45,
    solar: 30,
    wind: 15,
    weather: 'Golden Hour',
    temperatureC: 23,
  },
  {
    time: '17:00',
    phase: 'Sunset',
    demand: 50,
    solar: 15,
    wind: 25,
    weather: 'Gusty Dusk',
    temperatureC: 20,
    event: 'Springbok Wind Gust: Wind +15 MW',
  },
  {
    time: '18:00',
    phase: 'Evening Peak',
    demand: 55,
    solar: 0,
    wind: 5,
    weather: 'Calm Dusk',
    temperatureC: 18,
    isPeak: true,
  },
  {
    time: '19:00',
    phase: 'Windless Peak — Kickoff!',
    demand: 55,
    solar: 0,
    wind: 0,
    weather: 'Windless Night',
    temperatureC: 16,
    isPeak: true,
  },
  {
    time: '20:00',
    phase: 'Match Night',
    demand: 55,
    solar: 0,
    wind: 5,
    weather: 'Still Night',
    temperatureC: 15,
    event: 'Halftime Kettle Rush: Demand +10 MW',
    isPeak: true,
  },
  {
    time: '21:00',
    phase: 'Wind Returns',
    demand: 35,
    solar: 0,
    wind: 20,
    weather: 'Breezy Night',
    temperatureC: 14,
  },
  {
    time: '22:00',
    phase: 'Bedtime',
    demand: 25,
    solar: 0,
    wind: 25,
    weather: 'Cool Springbok Wind',
    temperatureC: 12,
  },
];
