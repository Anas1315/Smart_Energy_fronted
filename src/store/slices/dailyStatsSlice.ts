import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { DailyStats } from '../../types/energy.types';

const initialState: DailyStats = {
  date: new Date().toDateString(),
  wapdaUsageHours: 0,
  loadOnHours: 0,
  solarSavingHours: 0,
  totalSwitches: 0,
  peakPower: 0,
  avgVoltage: 220,
  energyGenerated: 0,
  energyConsumed: 0,
  unitsConsumed: '0',
  unitsSaved: '0',
  costSaved: '0',
  costUsed: '0',
  lastWapdaOnTime: null,
  lastWapdaOffTime: null,
  lastLoadOnTime: null,
  lastLoadOffTime: null,
};

const dailyStatsSlice = createSlice({
  name: 'dailyStats',
  initialState,
  reducers: {
    setDailyStats(_, action: PayloadAction<DailyStats>) {
      return action.payload;
    },
  },
});

export const { setDailyStats } = dailyStatsSlice.actions;
export default dailyStatsSlice.reducer;
