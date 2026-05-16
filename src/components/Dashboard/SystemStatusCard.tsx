import { useAppSelector } from '../../store';
import WeatherBackground from './WeatherBackground';

export default function SystemStatusCard() {
  const systemStatus = useAppSelector((s) => s.systemStatus);

  const getCardBackground = () => {
    switch (systemStatus.status) {
      case 'offline':
        return 'linear-gradient(135deg, rgba(231, 76, 60, 0.25), rgba(231, 76, 60, 0.1))';
      case 'no_power':
        return 'linear-gradient(135deg, rgba(231, 76, 60, 0.3), rgba(231, 76, 60, 0.15))';
      case 'backup':
        return 'linear-gradient(135deg, rgba(243, 156, 18, 0.25), rgba(243, 156, 18, 0.1))';
      default:
        return undefined;
    }
  };

  const getStatusIcon = () => {
    switch (systemStatus.icon) {
      case 'fa-sun': return '☀️';
      case 'fa-wifi': return '📡';
      case 'fa-bolt': return '⚡';
      case 'fa-plug': return '🔌';
      case 'fa-check-circle': return '✅';
      case 'fa-exclamation-triangle': return '⚠️';
      default: return '🔋';
    }
  };

  return (
    <div
      className="system-status-card"
      style={getCardBackground() ? { background: getCardBackground() } : undefined}
    >
      <WeatherBackground />
      <div className="status-icon">
        <span style={{ fontSize: 28 }}>{getStatusIcon()}</span>
      </div>
      <div className="status-info">
        <div className="status-label">SYSTEM STATUS</div>
        <div className="status-message">{systemStatus.message}</div>
      </div>
      <div className="status-badge">
        <span>{systemStatus.status.toUpperCase()}</span>
      </div>
    </div>
  );
}
