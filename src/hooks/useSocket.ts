import { useEffect } from 'react';
import { getSocket } from '../api/socket';
import { useAppDispatch } from '../store';
import { setESPData, updateESPData } from '../store/slices/espDataSlice';
import { setSystemStatus } from '../store/slices/systemStatusSlice';
import { setDailyStats } from '../store/slices/dailyStatsSlice';
import { setAlerts, addAlert } from '../store/slices/alertsSlice';
import { setEvents, addEvent } from '../store/slices/eventsSlice';
import { setUserMode, setConnected, setHourlyData } from '../store/slices/uiSlice';
import type { UserMode } from '../types/energy.types';
import toast from 'react-hot-toast';

export function useSocket() {
  const dispatch = useAppDispatch();
  const socket = getSocket();

  useEffect(() => {

    socket.on('connect', () => {
      console.log('✅ Connected to server');
      dispatch(setConnected(true));
    });

    socket.on('disconnect', () => {
      console.log('❌ Disconnected from server');
      dispatch(setConnected(false));
      toast.error('Disconnected from server', {
        icon: '🔌',
        style: {
          background: 'rgba(15, 15, 26, 0.95)',
          color: '#fff',
          border: '1px solid rgba(231, 76, 60, 0.3)',
        },
      });
    });

    // Full ESP32 data update (replaces entire state)
    socket.on('data-update', (data) => {
      dispatch(setESPData(data));
    });

    socket.on('system-status', (status) => {
      dispatch(setSystemStatus(status));
    });

    socket.on('daily-stats', (stats) => {
      dispatch(setDailyStats(stats));
    });

    socket.on('events-list', (events) => {
      dispatch(setEvents(events));
    });

    socket.on('new-event', (event) => {
      dispatch(addEvent(event));
    });

    socket.on('alerts-list', (alerts) => {
      dispatch(setAlerts(alerts));
    });

    socket.on('new-alert', (alert) => {
      dispatch(addAlert(alert));
    });

    socket.on('user-mode', (data: { mode: UserMode }) => {
      dispatch(setUserMode(data.mode));
    });

    socket.on('hourly-data', (data) => {
      dispatch(setHourlyData(data));
    });

    // last-seen only carries { lastSeen, online } — use updateESPData
    // to merge into existing state instead of replacing it entirely
    socket.on('last-seen', (data) => {
      dispatch(updateESPData({
        lastSeen: data.lastSeen,
        esp32Online: data.online,
      }));
    });

    // Command feedback — matches original script.js behavior
    socket.on('command-sent', (command: { type: string; value: number }) => {
      toast.success(`${command.type} ${command.value ? 'ON' : 'OFF'}`, {
        icon: '⚡',
        style: {
          background: 'rgba(15, 15, 26, 0.95)',
          color: '#fff',
          border: '1px solid rgba(46, 204, 113, 0.3)',
        },
      });
    });

    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('data-update');
      socket.off('system-status');
      socket.off('daily-stats');
      socket.off('events-list');
      socket.off('new-event');
      socket.off('alerts-list');
      socket.off('new-alert');
      socket.off('user-mode');
      socket.off('hourly-data');
      socket.off('last-seen');
      socket.off('command-sent');
    };
  }, [dispatch, socket]);

  return socket;
}
