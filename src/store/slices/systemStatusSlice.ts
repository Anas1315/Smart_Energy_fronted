import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { SystemStatus } from '../../types/energy.types';

const initialState: SystemStatus = {
  status: 'normal',
  message: 'System Running Normally',
  color: 'green',
  icon: 'fa-check-circle',
};

const systemStatusSlice = createSlice({
  name: 'systemStatus',
  initialState,
  reducers: {
    setSystemStatus(_, action: PayloadAction<SystemStatus>) {
      return action.payload;
    },
  },
});

export const { setSystemStatus } = systemStatusSlice.actions;
export default systemStatusSlice.reducer;
