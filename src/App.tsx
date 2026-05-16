import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { store } from './store';
import { useAppSelector, useAppDispatch } from './store';
import { setNeedsSetup } from './store/slices/authSlice';
import client from './api/client';
import { ENDPOINTS } from './api/endpoints';
import AppLayout from './components/Layout/AppLayout';
import DashboardPage from './pages/DashboardPage';
import ControlsPage from './pages/ControlsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import HistoryPage from './pages/HistoryPage';
import AlertsPage from './pages/AlertsPage';
import SettingsPage from './pages/SettingsPage';
import AdminPage from './pages/AdminPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import SetupPage from './pages/SetupPage';
import { useSocket } from './hooks/useSocket';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5000,
      retry: 2,
    },
  },
});

/** Only connects socket when user is authenticated */
function SocketProvider({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);
  if (isAuthenticated) {
    return <SocketBridge>{children}</SocketBridge>;
  }
  return <>{children}</>;
}

function SocketBridge({ children }: { children: React.ReactNode }) {
  useSocket();
  return <>{children}</>;
}

/** Redirects to login if not authenticated */
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

/** Redirects to home if not admin/master_admin */
function AdminRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (user?.role !== 'admin' && user?.role !== 'master_admin') {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}

/** Check if system needs first-time setup */
function SetupGuard({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const needsSetup = useAppSelector((s) => s.auth.needsSetup);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    client.get(ENDPOINTS.SETUP_STATUS)
      .then(({ data }) => {
        dispatch(setNeedsSetup(data.needsSetup));
        setChecked(true);
      })
      .catch(() => setChecked(true));
  }, [dispatch]);

  if (!checked) {
    return (
      <div className="auth-page">
        <div className="auth-loading">Loading...</div>
      </div>
    );
  }

  if (needsSetup) return <Navigate to="/setup" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <SocketProvider>
            <Toaster
              position="top-right"
              toastOptions={{
                style: {
                  background: 'rgba(15, 15, 26, 0.95)',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '16px',
                  backdropFilter: 'blur(20px)',
                },
              }}
            />
            <Routes>
              {/* Public auth routes */}
              <Route path="/setup" element={<SetupPage />} />
              <Route path="/login" element={
                <SetupGuard><LoginPage /></SetupGuard>
              } />
              <Route path="/signup" element={
                <SetupGuard><SignupPage /></SetupGuard>
              } />

              {/* Protected dashboard routes */}
              <Route element={
                <ProtectedRoute><AppLayout /></ProtectedRoute>
              }>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/controls" element={<ControlsPage />} />
                <Route path="/analytics" element={<AnalyticsPage />} />
                <Route path="/history" element={<HistoryPage />} />
                <Route path="/alerts" element={<AlertsPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/admin" element={
                  <AdminRoute><AdminPage /></AdminRoute>
                } />
              </Route>

              {/* Catch all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </SocketProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  );
}
