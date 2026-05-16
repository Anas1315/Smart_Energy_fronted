import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import espDataReducer from './slices/espDataSlice';
import systemStatusReducer from './slices/systemStatusSlice';
import dailyStatsReducer from './slices/dailyStatsSlice';
import alertsReducer from './slices/alertsSlice';
import eventsReducer from './slices/eventsSlice';
import uiReducer from './slices/uiSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  espData: espDataReducer,
  systemStatus: systemStatusReducer,
  dailyStats: dailyStatsReducer,
  alerts: alertsReducer,
  events: eventsReducer,
  ui: uiReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
