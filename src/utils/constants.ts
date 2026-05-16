// Electricity cost rate (per unit/kWh in Rupees)
export const COST_PER_UNIT = 30;

// LDR Thresholds
export const LDR_SUNNY_THRESHOLD = 1800;
export const LDR_CLOUDY_THRESHOLD = 800;
export const LDR_MAX = 4095;

// Page definitions
export const PAGES = {
  dashboard: { title: 'Dashboard', subtitle: 'Real-time energy monitoring', icon: 'Gauge' },
  controls: { title: 'Controls', subtitle: 'Manual & automatic control', icon: 'Gamepad2' },
  analytics: { title: 'Analytics', subtitle: 'Performance insights & trends', icon: 'LineChart' },
  history: { title: 'History', subtitle: 'System event log', icon: 'History' },
  alerts: { title: 'Alerts', subtitle: 'System notifications & warnings', icon: 'Bell' },
  settings: { title: 'Settings', subtitle: 'Configure system parameters', icon: 'Settings' },
} as const;

export type PageKey = keyof typeof PAGES;

// Mode definitions
export const MODES = {
  HOME: { label: 'Home Mode', description: 'Balanced & Efficient', icon: 'Home' },
  SAVING: { label: 'Saving Mode', description: 'Maximize Solar', icon: 'Coins' },
  PERFORMANCE: { label: 'Performance Mode', description: 'Maximum Power', icon: 'Rocket' },
} as const;

// Mode command values
export const MODE_VALUES: Record<string, number> = {
  HOME: 1,
  SAVING: 2,
  PERFORMANCE: 3,
};
