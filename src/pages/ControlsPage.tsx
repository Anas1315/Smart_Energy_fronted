import TopBar from '../components/Layout/TopBar';
import RelayControls from '../components/Controls/RelayControls';
import ModeSelector from '../components/Controls/ModeSelector';

export default function ControlsPage() {
  return (
    <>
      <TopBar title="Controls" subtitle="Manual & automatic control" />
      <div className="page-content fade-in">
        <RelayControls />
        <ModeSelector />
      </div>
    </>
  );
}
