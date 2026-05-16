import TopBar from '../components/Layout/TopBar';
import EventsList from '../components/History/EventsList';

export default function HistoryPage() {
  return (
    <>
      <TopBar title="History" subtitle="System event log" />
      <div className="page-content fade-in">
        <EventsList />
      </div>
    </>
  );
}
