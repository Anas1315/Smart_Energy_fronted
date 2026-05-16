import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import client from './client';
import { ENDPOINTS } from './endpoints';
import type {
  ESP32Data,
  SystemEvent,
  SystemAlert,
  DailyStats,
  SystemStatus,
  LastSeenData,
  HourlyDataPoint,
  Command,
} from '../types/energy.types';

// ========== Query Keys ==========
export const queryKeys = {
  status: ['status'] as const,
  events: ['events'] as const,
  alerts: ['alerts'] as const,
  dailyStats: ['daily-stats'] as const,
  systemStatus: ['system-status'] as const,
  lastSeen: ['last-seen'] as const,
  userMode: ['user-mode'] as const,
  hourlyData: ['hourly-data'] as const,
};

// ========== Queries ==========
export function useStatusQuery() {
  return useQuery<ESP32Data>({
    queryKey: queryKeys.status,
    queryFn: () => client.get(ENDPOINTS.STATUS).then((r) => r.data),
    refetchInterval: 10000,
  });
}

export function useEventsQuery() {
  return useQuery<SystemEvent[]>({
    queryKey: queryKeys.events,
    queryFn: () => client.get(ENDPOINTS.EVENTS).then((r) => r.data),
  });
}

export function useAlertsQuery() {
  return useQuery<SystemAlert[]>({
    queryKey: queryKeys.alerts,
    queryFn: () => client.get(ENDPOINTS.ALERTS).then((r) => r.data),
  });
}

export function useDailyStatsQuery() {
  return useQuery<DailyStats>({
    queryKey: queryKeys.dailyStats,
    queryFn: () => client.get(ENDPOINTS.DAILY_STATS).then((r) => r.data),
  });
}

export function useSystemStatusQuery() {
  return useQuery<SystemStatus>({
    queryKey: queryKeys.systemStatus,
    queryFn: () => client.get(ENDPOINTS.SYSTEM_STATUS).then((r) => r.data),
  });
}

export function useLastSeenQuery() {
  return useQuery<LastSeenData>({
    queryKey: queryKeys.lastSeen,
    queryFn: () => client.get(ENDPOINTS.LAST_SEEN).then((r) => r.data),
  });
}

export function useUserModeQuery() {
  return useQuery<{ mode: string }>({
    queryKey: queryKeys.userMode,
    queryFn: () => client.get(ENDPOINTS.USER_MODE).then((r) => r.data),
  });
}

export function useHourlyDataQuery() {
  return useQuery<HourlyDataPoint[]>({
    queryKey: queryKeys.hourlyData,
    queryFn: () => client.get(ENDPOINTS.HOURLY_DATA).then((r) => r.data),
  });
}

// ========== Mutations ==========
export function useSendCommand() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (command: Command) =>
      client.post(ENDPOINTS.COMMAND, command).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.status });
    },
  });
}

export function useClearEvents() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () =>
      client.delete(ENDPOINTS.CLEAR_EVENTS).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.events });
      queryClient.invalidateQueries({ queryKey: queryKeys.alerts });
    },
  });
}
