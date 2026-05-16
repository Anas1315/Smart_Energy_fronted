import { useAppSelector } from '../../store';
import { Home, Coins, Rocket } from 'lucide-react';
import type { UserMode } from '../../types/energy.types';

const modeIcons: Record<UserMode, React.ReactNode> = {
  HOME: <Home size={16} />,
  SAVING: <Coins size={16} />,
  PERFORMANCE: <Rocket size={16} />,
};

interface TopBarProps {
  title: string;
  subtitle?: string;
}

export default function TopBar({ title, subtitle }: TopBarProps) {
  const userMode = useAppSelector((s) => s.ui.userMode);

  return (
    <div className="top-bar">
      <div className="page-title">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <div className="top-bar-actions">
        <div className="user-mode">
          {modeIcons[userMode]}
          <span>{userMode} Mode</span>
        </div>
      </div>
    </div>
  );
}
