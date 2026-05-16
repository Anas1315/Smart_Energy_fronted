import { useAppSelector } from '../../store';
import { formatTime, getSolarConditionText, getTimePeriodText, getGridStatusText } from '../../utils/formatters';
import { Plug, Sun, Clock, RefreshCw } from 'lucide-react';

export default function StatusGrid() {
  const data = useAppSelector((s) => s.espData);

  const items = [
    {
      icon: <Plug size={28} />,
      label: 'Grid Power',
      value: getGridStatusText(data.wapdaAvailable),
      color: data.wapdaAvailable ? '#2ecc71' : '#e74c3c',
    },
    {
      icon: <Sun size={28} />,
      label: 'Solar Condition',
      value: getSolarConditionText(data.isDayTime, data.isSunny),
      color: undefined,
    },
    {
      icon: <Clock size={28} />,
      label: 'Time Period',
      value: getTimePeriodText(data.isDayTime),
      color: undefined,
    },
    {
      icon: <RefreshCw size={28} />,
      label: 'Last Update',
      value: data.lastUpdate ? formatTime(data.lastUpdate) : 'Never',
      color: undefined,
    },
  ];

  return (
    <div className="status-grid">
      {items.map((item) => (
        <div key={item.label} className="info-card">
          <div className="info-icon">{item.icon}</div>
          <div>
            <div className="info-label">{item.label}</div>
            <div className="info-value" style={item.color ? { color: item.color } : undefined}>
              {item.value}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
