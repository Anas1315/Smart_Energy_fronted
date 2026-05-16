import { NavLink, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../../store';
import { logout } from '../../store/slices/authSlice';
import {
  LayoutDashboard,
  Gamepad2,
  LineChart,
  History,
  Bell,
  Settings,
  Zap,
  ShieldCheck,
  LogOut,
  User,
} from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/controls', icon: Gamepad2, label: 'Controls' },
  { to: '/analytics', icon: LineChart, label: 'Analytics' },
  { to: '/history', icon: History, label: 'History' },
  { to: '/alerts', icon: Bell, label: 'Alerts' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  const connected = useAppSelector((s) => s.ui.connected);
  const espOnline = useAppSelector((s) => s.espData.esp32Online);
  const unreadAlerts = useAppSelector((s) => s.alerts.unreadCount);
  const user = useAppSelector((s) => s.auth.user);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const isOnline = connected && espOnline;
  const isAdmin = user?.role === 'admin' || user?.role === 'master_admin';

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <Zap className="logo-icon" />
          <span className="logo-text">SolarSync</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `nav-item ${isActive ? 'active' : ''}`
            }
            end={to === '/'}
          >
            <Icon size={20} />
            <span>{label}</span>
            {label === 'Alerts' && unreadAlerts > 0 && (
              <span className="alert-badge">{unreadAlerts}</span>
            )}
          </NavLink>
        ))}

        {/* Admin link — only for admin/master_admin */}
        {isAdmin && (
          <NavLink
            to="/admin"
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <ShieldCheck size={20} />
            <span>Admin Panel</span>
          </NavLink>
        )}
      </nav>

      <div className="sidebar-footer">
        {/* User info */}
        {user && (
          <div className="sidebar-user">
            <div className="user-avatar">
              <User size={16} />
            </div>
            <div className="user-details">
              <span className="user-name">{user.username}</span>
              <span className="user-role">{user.role.replace('_', ' ')}</span>
            </div>
            <button className="logout-btn" onClick={handleLogout} title="Logout">
              <LogOut size={16} />
            </button>
          </div>
        )}

        {/* ESP status */}
        <div className="esp-status">
          <div className={`status-dot ${isOnline ? 'online' : 'offline'}`} />
          <span>{isOnline ? 'System Online' : 'System Offline'}</span>
        </div>
      </div>
    </aside>
  );
}
