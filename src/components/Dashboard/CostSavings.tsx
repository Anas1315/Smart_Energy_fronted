import { useAppSelector } from '../../store';
import { BatteryCharging, Sun, DollarSign, Leaf } from 'lucide-react';

export default function CostSavings() {
  const stats = useAppSelector((s) => s.dailyStats);

  const items = [
    { icon: <BatteryCharging size={28} />, label: 'Units Consumed', value: stats.unitsConsumed || '0.00', unit: 'kWh' },
    { icon: <Sun size={28} />, label: 'Units Saved', value: stats.unitsSaved || '0.00', unit: 'kWh' },
    { icon: <DollarSign size={28} />, label: 'Cost Used', value: stats.costUsed || '0.00', unit: 'PKR' },
    { icon: <Leaf size={28} />, label: 'Cost Saved', value: stats.costSaved || '0.00', unit: 'PKR' },
  ];

  return (
    <div className="cost-section">
      <div className="section-header">
        <h3>💰 Cost & Savings</h3>
      </div>
      <div className="cost-grid">
        {items.map((item) => (
          <div key={item.label} className="cost-card">
            <div className="cost-icon">{item.icon}</div>
            <div>
              <div className="cost-label">{item.label}</div>
              <div className="cost-value">{item.value}</div>
              <div className="cost-unit">{item.unit}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
