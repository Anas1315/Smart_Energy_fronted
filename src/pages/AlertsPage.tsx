import TopBar from '../components/Layout/TopBar';
import AlertsList from '../components/Alerts/AlertsList';

export default function AlertsPage() {
  return (
    <>
      <TopBar title="Alerts" subtitle="System notifications & warnings" />
      <div className="page-content fade-in">
        <AlertsList />
      </div>
    </>
  );
}
