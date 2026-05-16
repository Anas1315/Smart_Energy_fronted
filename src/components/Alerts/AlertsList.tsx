import { useAppSelector, useAppDispatch } from '../../store';
import { useClearEvents } from '../../api/queries';
import { clearAlerts } from '../../store/slices/alertsSlice';
import { clearEvents } from '../../store/slices/eventsSlice';
import { Trash2, BellOff, Bell } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AlertsList() {
  const alerts = useAppSelector((s) => s.alerts.items);
  const dispatch = useAppDispatch();
  const clearMutation = useClearEvents();

  const handleClear = async () => {
    try {
      await clearMutation.mutateAsync();
      // Server clears both events + alerts, so update Redux to match
      dispatch(clearAlerts());
      dispatch(clearEvents());
      toast.success('Alerts cleared');
    } catch {
      toast.error('Failed to clear alerts');
    }
  };

  return (
    <div>
      <div className="alerts-header">
        <h3><Bell size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />System Alerts</h3>
        <button className="clear-btn" onClick={handleClear}>
          <Trash2 size={14} /> Clear All
        </button>
      </div>
      <div className="alerts-container">
        {alerts.length === 0 ? (
          <div className="alert-placeholder">
            <BellOff size={48} />
            <p>No alerts</p>
          </div>
        ) : (
          alerts.map((alert) => (
            <div key={alert.id} className={`alert-item alert-${alert.priority}`}>
              <div className="alert-time">{alert.date} {alert.timestamp}</div>
              <div className="alert-message">{alert.message}</div>
              <div className="alert-details">Priority: {alert.priority.toUpperCase()}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
