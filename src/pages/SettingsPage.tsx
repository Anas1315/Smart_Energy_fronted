import TopBar from '../components/Layout/TopBar';
import SettingsPanel from '../components/Settings/SettingsPanel';

export default function SettingsPage() {
  return (
    <>
      <TopBar title="Settings" subtitle="Configure system parameters" />
      <div className="page-content fade-in">
        <SettingsPanel />
      </div>
    </>
  );
}
