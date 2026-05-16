import { useAppSelector } from '../../store';
import { TreePine, DollarSign, Sun } from 'lucide-react';

export default function EnergyStats() {
  const stats = useAppSelector((s) => s.dailyStats);

  const solarTotal = stats.solarSavingHours || 0;
  const gridTotal = stats.wapdaUsageHours || 0;
  const total = solarTotal + gridTotal || 1;
  const solarPercent = Math.round((solarTotal / total) * 100);
  const gridPercent = 100 - solarPercent;

  const co2Saved = ((parseFloat(stats.unitsSaved) || 0) * 0.4).toFixed(1);

  return (
    <>
      {/* Energy Distribution */}
      <div className="stats-card">
        <h3>📊 Energy Distribution</h3>
        <div className="stats-list">
          <div className="stat-row">
            <span>Solar Energy</span>
            <div className="stat-bar">
              <div className="bar-fill solar" style={{ width: `${solarPercent}%` }} />
            </div>
            <span className="stat-percent">{solarPercent}%</span>
          </div>
          <div className="stat-row">
            <span>Grid Energy</span>
            <div className="stat-bar">
              <div className="bar-fill grid" style={{ width: `${gridPercent}%` }} />
            </div>
            <span className="stat-percent">{gridPercent}%</span>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="stats-card">
        <h3>⚡ Performance Metrics</h3>
        <div className="metric-list">
          <div className="metric-row">
            <span>Peak Power</span>
            <strong>{stats.peakPower || 0} W</strong>
          </div>
          <div className="metric-row">
            <span>Avg Voltage</span>
            <strong>{(stats.avgVoltage || 220).toFixed(0)} V</strong>
          </div>
          <div className="metric-row">
            <span>Energy Generated</span>
            <strong>{((stats.energyGenerated || 0) / 1000).toFixed(2)} kWh</strong>
          </div>
          <div className="metric-row">
            <span>Energy Consumed</span>
            <strong>{((stats.energyConsumed || 0) / 1000).toFixed(2)} kWh</strong>
          </div>
        </div>
      </div>

      {/* Environmental Impact */}
      <div className="stats-card">
        <h3>🌿 Environmental Impact</h3>
        <div className="impact-metrics">
          <div className="impact-item">
            <TreePine size={24} />
            <div>
              <span>CO2 Saved</span>
              <strong>{co2Saved} kg</strong>
            </div>
          </div>
          <div className="impact-item">
            <DollarSign size={24} />
            <div>
              <span>Cost Saved</span>
              <strong>₨{stats.costSaved || 0}</strong>
            </div>
          </div>
          <div className="impact-item">
            <Sun size={24} />
            <div>
              <span>Units Saved</span>
              <strong>{stats.unitsSaved || 0} kWh</strong>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
