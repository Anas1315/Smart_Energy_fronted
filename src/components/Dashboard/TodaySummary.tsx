import { useAppSelector } from '../../store';
import { Clock, Cpu, Sun, BatteryCharging } from 'lucide-react';

export default function TodaySummary() {
  const stats = useAppSelector((s) => s.dailyStats);

  const items = [
    { icon: <Clock size={28} />, label: 'Grid Usage', value: stats.wapdaUsageHours?.toFixed(1) || '0', unit: 'hours' },
    { icon: <Cpu size={28} />, label: 'Load Active', value: stats.loadOnHours?.toFixed(1) || '0', unit: 'hours' },
    { icon: <Sun size={28} />, label: 'Solar Saved', value: stats.solarSavingHours?.toFixed(1) || '0', unit: 'hours' },
    { icon: <BatteryCharging size={28} />, label: 'Units Saved', value: stats.unitsSaved || '0', unit: 'kWh' },
  ];

  return (
    <div className="summary-section">
      <div className="section-header">
        <h3>📊 Today's Summary</h3>
      </div>
      <div className="summary-grid">
        {items.map((item) => (
          <div key={item.label} className="summary-card">
            <div className="summary-icon">{item.icon}</div>
            <div>
              <div className="summary-label">{item.label}</div>
              <div className="summary-value">{item.value}</div>
              <div className="summary-unit">{item.unit}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
