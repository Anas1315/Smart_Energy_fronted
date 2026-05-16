import type { WeatherState } from '../types/energy.types';

export function formatVoltage(v: number): string {
  return v.toFixed(1);
}

export function formatCurrent(c: number): string {
  return c.toFixed(2);
}

export function formatPower(p: number): string {
  return p.toFixed(1);
}

export function formatTime(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString('en-US', { hour12: true });
}

export function getWeatherState(isDayTime: boolean, ldrValue: number): WeatherState {
  if (!isDayTime) return 'night';
  if (ldrValue > 1800) return 'sunny';
  if (ldrValue > 800) return 'cloudy';
  return 'dark';
}

export function getSolarConditionText(isDayTime: boolean, isSunny: boolean): string {
  if (!isDayTime) return 'NIGHT 🌙';
  return isSunny ? 'SUNNY ☀️' : 'CLOUDY ☁️';
}

export function getTimePeriodText(isDayTime: boolean): string {
  return isDayTime ? 'DAY TIME' : 'NIGHT TIME';
}

export function getGridStatusText(available: boolean): string {
  return available ? 'AVAILABLE' : 'OUTAGE';
}

export function clsx(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}
