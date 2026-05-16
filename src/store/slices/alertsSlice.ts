import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { SystemAlert } from '../../types/energy.types';

interface AlertsState {
  items: SystemAlert[];
  unreadCount: number;
}

const initialState: AlertsState = {
  items: [],
  unreadCount: 0,
};

const alertsSlice = createSlice({
  name: 'alerts',
  initialState,
  reducers: {
    setAlerts(state, action: PayloadAction<SystemAlert[]>) {
      state.items = action.payload;
      state.unreadCount = action.payload.filter((a) => !a.read).length;
    },
    addAlert(state, action: PayloadAction<SystemAlert>) {
      state.items.unshift(action.payload);
      if (state.items.length > 50) state.items.pop();
      state.unreadCount += 1;
    },
    clearAlerts(state) {
      state.items = [];
      state.unreadCount = 0;
    },
  },
});

export const { setAlerts, addAlert, clearAlerts } = alertsSlice.actions;
export default alertsSlice.reducer;
