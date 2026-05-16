import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { HourlyDataPoint, UserMode } from '../../types/energy.types';

interface UIState {
  userMode: UserMode;
  connected: boolean;
  hourlyData: HourlyDataPoint[];
}

const initialState: UIState = {
  userMode: 'HOME',
  connected: false,
  hourlyData: Array.from({ length: 24 }, (_, i) => ({
    hour: i,
    voltage: 0,
    current: 0,
    power: 0,
    ldrValue: 0,
  })),
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setUserMode(state, action: PayloadAction<UserMode>) {
      state.userMode = action.payload;
    },
    setConnected(state, action: PayloadAction<boolean>) {
      state.connected = action.payload;
    },
    setHourlyData(state, action: PayloadAction<HourlyDataPoint[]>) {
      state.hourlyData = action.payload;
    },
  },
});

export const { setUserMode, setConnected, setHourlyData } = uiSlice.actions;
export default uiSlice.reducer;
