import TopBar from '../components/Layout/TopBar';
import SystemStatusCard from '../components/Dashboard/SystemStatusCard';
import QuickMetrics from '../components/Dashboard/QuickMetrics';
import StatusGrid from '../components/Dashboard/StatusGrid';
import TodaySummary from '../components/Dashboard/TodaySummary';
import CostSavings from '../components/Dashboard/CostSavings';

export default function DashboardPage() {
  return (
    <>
      <TopBar title="Dashboard" subtitle="Real-time energy monitoring" />
      <div className="page-content fade-in">
        <SystemStatusCard />
        <QuickMetrics />
        <StatusGrid />
        <TodaySummary />
        <CostSavings />
      </div>
    </>
  );
}
