export const ENDPOINTS = {
  // Auth
  SETUP_STATUS: '/auth/setup-status',
  SETUP: '/auth/setup',
  SIGNUP: '/auth/signup',
  LOGIN: '/auth/login',
  ME: '/auth/me',

  // Admin
  ADMIN_USERS: '/admin/users',
  ADMIN_STATS: '/admin/stats',
  ADMIN_CREATE_ADMIN: '/admin/create-admin',

  // ESP32 status
  STATUS: '/status',
  EVENTS: '/events',
  ALERTS: '/alerts',
  DAILY_STATS: '/daily-stats',
  SYSTEM_STATUS: '/system-status',
  LAST_SEEN: '/last-seen',
  USER_MODE: '/user-mode',
  HOURLY_DATA: '/hourly-data',
  COMMAND: '/command',
  HISTORY: '/history',
  CLEAR_EVENTS: '/clear-events',
  HEALTH: '/health',
} as const;
