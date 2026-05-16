// ========== ESP32 Data Types ==========
export interface ESP32Data {
  voltage: number;
  current: number;
  power: number;
  ldrValue: number;
  wapdaAvailable: boolean;
  isSunny: boolean;
  isDayTime: boolean;
  wapdaRelayState: boolean;
  heavyLoadState: boolean;
  wapdaAutoMode: boolean;
  heavyLoadAutoMode: boolean;
  currentHour: number;
  lastUpdate: number;
  esp32Online: boolean;
  lastSeen: number;
  dayStart?: number;
  dayEnd?: number;
  ldrSunThreshold?: number;
  ldrDarkThreshold?: number;
}

// ========== System Status ==========
export interface SystemStatus {
  status: 'normal' | 'solar' | 'backup' | 'offline' | 'no_power' | 'warning';
  message: string;
  color: string;
  icon: string;
}

// ========== Daily Stats ==========
export interface DailyStats {
  date: string;
  wapdaUsageHours: number;
  loadOnHours: number;
  solarSavingHours: number;
  totalSwitches: number;
  peakPower: number;
  avgVoltage: number;
  energyGenerated: number;
  energyConsumed: number;
  unitsConsumed: string;
  unitsSaved: string;
  costSaved: string;
  costUsed: string;
  lastWapdaOnTime: string | null;
  lastWapdaOffTime: string | null;
  lastLoadOnTime: string | null;
  lastLoadOffTime: string | null;
}

// ========== Hourly Data ==========
export interface HourlyDataPoint {
  hour: number;
  voltage: number;
  current: number;
  power: number;
  ldrValue: number;
}

// ========== Events ==========
export interface SystemEvent {
  id: number;
  type: 'info' | 'success' | 'warning' | 'danger';
  message: string;
  details: string;
  timestamp: string;
  date: string;
}

// ========== Alerts ==========
export interface SystemAlert {
  id: number;
  type: string;
  message: string;
  priority: 'high' | 'medium' | 'low';
  timestamp: string;
  date: string;
  read: boolean;
}

// ========== Commands ==========
export interface Command {
  type: string;
  value: number;
}

// ========== User Mode ==========
export type UserMode = 'HOME' | 'SAVING' | 'PERFORMANCE';

// ========== Last Seen ==========
export interface LastSeenData {
  lastSeen: number;
  online: boolean;
}

// ========== Weather Animation State ==========
export type WeatherState = 'sunny' | 'cloudy' | 'dark' | 'night';
