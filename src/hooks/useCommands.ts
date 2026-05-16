import { useCallback } from 'react';
import { useSendCommand } from '../api/queries';
import toast from 'react-hot-toast';
import { MODE_VALUES } from '../utils/constants';
import type { UserMode } from '../types/energy.types';

export function useCommands() {
  const sendCommandMutation = useSendCommand();

  const sendCommand = useCallback(
    async (type: string, value: number) => {
      try {
        await sendCommandMutation.mutateAsync({ type, value });
        toast.success(`${type} → ${value ? 'ON' : 'OFF'}`, {
          icon: '⚡',
          style: {
            background: 'rgba(15, 15, 26, 0.95)',
            color: '#fff',
            border: '1px solid rgba(46, 204, 113, 0.3)',
          },
        });
      } catch {
        toast.error('Failed to send command', {
          style: {
            background: 'rgba(15, 15, 26, 0.95)',
            color: '#fff',
            border: '1px solid rgba(231, 76, 60, 0.3)',
          },
        });
      }
    },
    [sendCommandMutation]
  );

  const setMode = useCallback(
    (mode: UserMode) => {
      sendCommand('USER_MODE', MODE_VALUES[mode]);
    },
    [sendCommand]
  );

  const toggleWapdaRelay = useCallback(
    (on: boolean) => sendCommand('WAPDA_RELAY', on ? 1 : 0),
    [sendCommand]
  );

  const toggleHeavyLoad = useCallback(
    (on: boolean) => sendCommand('HEAVY_LOAD', on ? 1 : 0),
    [sendCommand]
  );

  const toggleWapdaAutoMode = useCallback(
    (auto: boolean) => sendCommand('WAPDA_MODE', auto ? 1 : 0),
    [sendCommand]
  );

  const toggleHeavyLoadAutoMode = useCallback(
    (auto: boolean) => sendCommand('HEAVY_LOAD_MODE', auto ? 1 : 0),
    [sendCommand]
  );

  const setLdrThresholds = useCallback(
    (sunThreshold: number, darkThreshold: number) => {
      sendCommand('LDR_SUN_THRESH', sunThreshold);
      sendCommand('LDR_DARK_THRESH', darkThreshold);
      toast.success('Thresholds saved successfully', {
        icon: '⚙️',
        style: {
          background: 'rgba(15, 15, 26, 0.95)',
          color: '#fff',
          border: '1px solid rgba(46, 204, 113, 0.3)',
        },
      });
    },
    [sendCommand]
  );

  const setDaySchedule = useCallback(
    (start: number, end: number) => {
      sendCommand('DAY_START', start);
      sendCommand('DAY_END', end);
      toast.success('Schedule saved successfully', {
        icon: '🕒',
        style: {
          background: 'rgba(15, 15, 26, 0.95)',
          color: '#fff',
          border: '1px solid rgba(46, 204, 113, 0.3)',
        },
      });
    },
    [sendCommand]
  );

  return {
    sendCommand,
    setMode,
    toggleWapdaRelay,
    toggleHeavyLoad,
    toggleWapdaAutoMode,
    toggleHeavyLoadAutoMode,
    setLdrThresholds,
    setDaySchedule,
    isLoading: sendCommandMutation.isPending,
  };
}
