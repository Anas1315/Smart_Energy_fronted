import { useState, useEffect } from 'react';
import { useAppSelector } from '../../store';
import { useCommands } from '../../hooks/useCommands';
import { useNotifications } from '../../hooks/useNotifications';
import client from '../../api/client';
import { ENDPOINTS } from '../../api/endpoints';
import { SlidersHorizontal, Bell, Database, Download, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function SettingsPanel() {
  const [sunThreshold, setSunThreshold] = useState(1800);
  const [darkThreshold, setDarkThreshold] = useState(1200);
  const [dayStart, setDayStart] = useState(8);
  const [dayEnd, setDayEnd] = useState(18);
  const { setLdrThresholds, setDaySchedule } = useCommands();
  const { toggleNotifications, isEnabled } = useNotifications();
  const [notifEnabled, setNotifEnabled] = useState(isEnabled);
  const espData = useAppSelector((s) => s.espData);

  // Sync with current ESP32 settings on load
  useEffect(() => {
    if (espData.dayStart !== undefined) setDayStart(espData.dayStart);
    if (espData.dayEnd !== undefined) setDayEnd(espData.dayEnd);
    if (espData.ldrSunThreshold !== undefined) setSunThreshold(espData.ldrSunThreshold);
    if (espData.ldrDarkThreshold !== undefined) setDarkThreshold(espData.ldrDarkThreshold);
  }, [espData.dayStart, espData.dayEnd, espData.ldrSunThreshold, espData.ldrDarkThreshold]);

  const handleSaveThresholds = () => {
    setLdrThresholds(sunThreshold, darkThreshold);
  };

  const handleSaveSchedule = () => {
    setDaySchedule(dayStart, dayEnd);
  };

  const handleNotifToggle = (checked: boolean) => {
    setNotifEnabled(checked);
    toggleNotifications(checked);
  };

  const handleExport = async () => {
    try {
      const [status, events, stats] = await Promise.all([
        client.get(ENDPOINTS.STATUS).then((r) => r.data),
        client.get(ENDPOINTS.EVENTS).then((r) => r.data),
        client.get(ENDPOINTS.DAILY_STATS).then((r) => r.data),
      ]);

      const exportData = {
        exportDate: new Date().toISOString(),
        systemStatus: status,
        eventHistory: events,
        dailyStatistics: stats,
      };

      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `energy-data-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success('Data exported successfully');
    } catch {
      toast.error('Failed to export data');
    }
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      toast('Data reset feature coming soon', { icon: '⚠️' });
    }
  };

  const authUser = useAppSelector((s) => s.auth.user);
  const isAdmin = authUser?.role === 'admin' || authUser?.role === 'master_admin';

  return (
    <div className="settings-container">
      {/* LDR Thresholds — ADMIN ONLY */}
      {isAdmin && (
        <div className="settings-group">
          <h3><SlidersHorizontal size={16} style={{ marginRight: 8, verticalAlign: 'middle' }} />LDR Thresholds</h3>
          <div className="setting-item">
            <label>Sunny Threshold (Above = Sunny)</label>
            <div className="setting-control">
              <input
                type="range"
                min={0}
                max={4095}
                value={sunThreshold}
                onChange={(e) => setSunThreshold(Number(e.target.value))}
              />
              <span>{sunThreshold}</span>
            </div>
          </div>
          <div className="setting-item">
            <label>Dark Threshold (Below = Dark)</label>
            <div className="setting-control">
              <input
                type="range"
                min={0}
                max={4095}
                value={darkThreshold}
                onChange={(e) => setDarkThreshold(Number(e.target.value))}
              />
              <span>{darkThreshold}</span>
            </div>
          </div>
          <button className="save-btn" onClick={handleSaveThresholds}>
            Save Thresholds
          </button>
        </div>
      )}

      {/* Day/Night Schedule — ADMIN ONLY */}
      {isAdmin && (
        <div className="settings-group">
          <h3><SlidersHorizontal size={16} style={{ marginRight: 8, verticalAlign: 'middle' }} />Day/Night Schedule</h3>
          <p className="settings-desc">Define when the system considers it "Daytime" (24-hour format).</p>
          <div className="setting-item">
            <label>Day Start Hour (e.g., 8 for 8 AM)</label>
            <div className="setting-control">
              <input
                type="number"
                min={0}
                max={23}
                value={dayStart}
                onChange={(e) => setDayStart(Number(e.target.value))}
              />
              <span>:00</span>
            </div>
          </div>
          <div className="setting-item">
            <label>Day End Hour (e.g., 18 for 6 PM)</label>
            <div className="setting-control">
              <input
                type="number"
                min={0}
                max={23}
                value={dayEnd}
                onChange={(e) => setDayEnd(Number(e.target.value))}
              />
              <span>:00</span>
            </div>
          </div>
          <button className="save-btn" onClick={handleSaveSchedule}>
            Save Schedule
          </button>
        </div>
      )}

      {/* Notifications — EVERYONE */}
      <div className="settings-group">
        <h3><Bell size={16} style={{ marginRight: 8, verticalAlign: 'middle' }} />Notifications</h3>
        <div className="toggle-item">
          <span>Desktop Notifications</span>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={notifEnabled}
              onChange={(e) => handleNotifToggle(e.target.checked)}
            />
            <span className="toggle-slider" />
          </label>
        </div>
      </div>

      {/* Data Management — ADMIN ONLY */}
      {isAdmin && (
        <div className="settings-group">
          <h3><Database size={16} style={{ marginRight: 8, verticalAlign: 'middle' }} />Data Management</h3>
          <div className="button-group-settings">
            <button className="btn-secondary" onClick={handleExport}>
              <Download size={16} /> Export Data
            </button>
            <button className="btn-danger" onClick={handleReset}>
              <Trash2 size={16} /> Reset Data
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
