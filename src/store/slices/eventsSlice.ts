import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { SystemEvent } from '../../types/energy.types';

interface EventsState {
  items: SystemEvent[];
}

const initialState: EventsState = {
  items: [],
};

const eventsSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    setEvents(state, action: PayloadAction<SystemEvent[]>) {
      state.items = action.payload;
    },
    addEvent(state, action: PayloadAction<SystemEvent>) {
      state.items.unshift(action.payload);
      if (state.items.length > 100) state.items.pop();
    },
    clearEvents(state) {
      state.items = [];
    },
  },
});

export const { setEvents, addEvent, clearEvents } = eventsSlice.actions;
export default eventsSlice.reducer;
