import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { ESP32Data } from '../../types/energy.types';

const initialState: ESP32Data = {
  voltage: 0,
  current: 0,
  power: 0,
  ldrValue: 0,
  wapdaAvailable: false,
  isSunny: false,
  isDayTime: true,
  wapdaRelayState: false,
  heavyLoadState: false,
  wapdaAutoMode: true,
  heavyLoadAutoMode: true,
  currentHour: 12,
  lastUpdate: Date.now(),
  esp32Online: false,
  lastSeen: Date.now(),
};

const espDataSlice = createSlice({
  name: 'espData',
  initialState,
  reducers: {
    setESPData(_, action: PayloadAction<ESP32Data>) {
      return action.payload;
    },
    updateESPData(state, action: PayloadAction<Partial<ESP32Data>>) {
      return { ...state, ...action.payload };
    },
  },
});

export const { setESPData, updateESPData } = espDataSlice.actions;
export default espDataSlice.reducer;
