import { useMemo } from 'react';
import { useAppSelector } from '../../store';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';

interface ChartCardProps {
  title: string;
  dataKey: 'power' | 'voltage' | 'ldrValue';
  color: string;
  unit: string;
  fullWidth?: boolean;
}

function ChartCard({ title, dataKey, color, unit, fullWidth }: ChartCardProps) {
  const hourlyData = useAppSelector((s) => s.ui.hourlyData);

  const chartData = useMemo(
    () =>
      hourlyData.map((d) => ({
        name: `${d.hour}:00`,
        value: d[dataKey] || 0,
      })),
    [hourlyData, dataKey]
  );

  return (
    <div className={`chart-card ${fullWidth ? 'full-width' : ''}`}>
      <div className="chart-header">
        <h3>📈 {title}</h3>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id={`grad-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" fontSize={11} />
          <YAxis stroke="rgba(255,255,255,0.5)" fontSize={11} />
          <Tooltip
            contentStyle={{
              background: 'rgba(15, 15, 26, 0.95)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 12,
              color: '#fff',
            }}
            formatter={(val: unknown) => [`${val} ${unit}`, title]}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            fill={`url(#grad-${dataKey})`}
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function Charts() {
  return (
    <>
      <ChartCard title="Power Consumption (24 Hours)" dataKey="power" color="#2ecc71" unit="W" fullWidth />
      <ChartCard title="Voltage Trend (24 Hours)" dataKey="voltage" color="#3498db" unit="V" />
      <ChartCard title="Solar Intensity (24 Hours)" dataKey="ldrValue" color="#f39c12" unit="lux" />
    </>
  );
}
