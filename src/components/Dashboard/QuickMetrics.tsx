import { useAppSelector } from '../../store';
import { formatVoltage, formatCurrent, formatPower } from '../../utils/formatters';
import { Zap, Plug, BatteryCharging, Sun } from 'lucide-react';

export default function QuickMetrics() {
  const { voltage, current, power, ldrValue } = useAppSelector((s) => s.espData);

  const metrics = [
    { icon: <Zap size={32} />, label: 'Voltage', value: formatVoltage(voltage), unit: 'V' },
    { icon: <Plug size={32} />, label: 'Current', value: formatCurrent(current), unit: 'A' },
    { icon: <BatteryCharging size={32} />, label: 'Power', value: formatPower(power), unit: 'W' },
    { icon: <Sun size={32} />, label: 'Solar', value: String(ldrValue), unit: 'lux' },
  ];

  return (
    <div className="quick-metrics">
      {metrics.map((m) => (
        <div key={m.label} className="metric-box">
          <div className="metric-icon">{m.icon}</div>
          <div className="metric-data">
            <span className="metric-label">{m.label}</span>
            <span className="metric-value">{m.value}</span>
            <span className="metric-unit">{m.unit}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
