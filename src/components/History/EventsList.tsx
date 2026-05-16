import { useAppSelector, useAppDispatch } from '../../store';
import { useClearEvents } from '../../api/queries';
import { clearEvents } from '../../store/slices/eventsSlice';
import { clearAlerts } from '../../store/slices/alertsSlice';
import { Trash2, Inbox, List } from 'lucide-react';
import toast from 'react-hot-toast';

export default function EventsList() {
  const events = useAppSelector((s) => s.events.items);
  const dispatch = useAppDispatch();
  const clearMutation = useClearEvents();

  const handleClear = async () => {
    try {
      await clearMutation.mutateAsync();
      // Server clears both events + alerts, so update Redux to match
      dispatch(clearEvents());
      dispatch(clearAlerts());
      toast.success('Event history cleared');
    } catch {
      toast.error('Failed to clear events');
    }
  };

  return (
    <div>
      <div className="history-header">
        <h3><List size={18} style={{ marginRight: 8, verticalAlign: 'middle' }} />Event History Log</h3>
        <button className="clear-btn" onClick={handleClear}>
          <Trash2 size={14} /> Clear All
        </button>
      </div>
      <div className="events-container">
        {events.length === 0 ? (
          <div className="event-placeholder">
            <Inbox size={48} />
            <p>No events recorded</p>
          </div>
        ) : (
          events.map((event) => (
            <div key={event.id} className={`event-item event-${event.type}`}>
              <div className="event-time">{event.date} {event.timestamp}</div>
              <div className="event-message">{event.message}</div>
              <div className="event-details">{event.details}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
