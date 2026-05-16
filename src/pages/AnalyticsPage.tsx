import TopBar from '../components/Layout/TopBar';
import Charts from '../components/Analytics/Charts';
import EnergyStats from '../components/Analytics/EnergyStats';

export default function AnalyticsPage() {
  return (
    <>
      <TopBar title="Analytics" subtitle="Performance insights & trends" />
      <div className="page-content fade-in">
        <div className="analytics-grid">
          <Charts />
          <EnergyStats />
        </div>
      </div>
    </>
  );
}
