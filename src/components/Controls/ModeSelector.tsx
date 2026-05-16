import { useAppSelector } from '../../store';
import { useCommands } from '../../hooks/useCommands';
import { Home, Coins, Rocket, CheckCircle, SlidersHorizontal } from 'lucide-react';
import type { UserMode } from '../../types/energy.types';

const modes: { key: UserMode; icon: React.ReactNode; label: string; desc: string }[] = [
  { key: 'HOME', icon: <Home size={32} />, label: 'Home Mode', desc: 'Balanced & Efficient' },
  { key: 'SAVING', icon: <Coins size={32} />, label: 'Saving Mode', desc: 'Maximize Solar' },
  { key: 'PERFORMANCE', icon: <Rocket size={32} />, label: 'Performance Mode', desc: 'Maximum Power' },
];

export default function ModeSelector() {
  const userMode = useAppSelector((s) => s.ui.userMode);
  const { setMode } = useCommands();

  return (
    <div className="modes-section">
      <h3><SlidersHorizontal size={16} style={{ marginRight: 8, verticalAlign: 'middle' }} />Operation Modes</h3>
      <div className="modes-grid">
        {modes.map((m) => (
          <div
            key={m.key}
            className={`mode-option ${userMode === m.key ? 'active' : ''}`}
            onClick={() => setMode(m.key)}
          >
            <div className="mode-icon">{m.icon}</div>
            <div className="mode-info">
              <strong>{m.label}</strong>
              <small>{m.desc}</small>
            </div>
            <CheckCircle
              size={20}
              className="mode-check"
              style={{ opacity: userMode === m.key ? 1 : 0 }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
