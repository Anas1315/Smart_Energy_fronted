import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store';
import { setCredentials } from '../store/slices/authSlice';
import client from '../api/client';
import { ENDPOINTS } from '../api/endpoints';
import { Zap, Mail, Lock, LogIn } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [userId, setUserId] = useState<number | null>(null);
  const [step, setStep] = useState<'login' | '2fa' | 'forgot' | 'reset'>('login');
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);

  useEffect(() => {
    if (isAuthenticated) navigate('/');
  }, [isAuthenticated, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await client.post(ENDPOINTS.LOGIN, { email, password });
      if (data.requires_2fa) {
        setUserId(data.user_id);
        setStep('2fa');
      } else {
        dispatch(setCredentials({ user: data.user, token: data.token }));
        navigate('/');
      }
    } catch (err: any) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify2FA = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await client.post('/api/auth/verify-2fa', { user_id: userId, code: otpCode });
      dispatch(setCredentials({ user: data.user, token: data.token }));
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Invalid verification code');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await client.post('/api/auth/forgot-password', { email });
      setUserId(data.user_id);
      setStep('reset');
      alert('Reset code sent to your email/phone');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await client.post('/api/auth/reset-password', { user_id: userId, code: otpCode, new_password: password });
      setStep('login');
      alert('Password reset successful. Please login.');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Reset failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">
            <Zap size={32} />
            <span>SolarSync</span>
          </div>
          <h2>{step === 'login' ? 'Welcome Back' : step === '2fa' ? '2-Step Verification' : 'Reset Password'}</h2>
          <p>
            {step === 'login' ? 'Sign in to your account' : 
             step === '2fa' ? 'Enter the code sent to your device' : 
             'Follow the instructions to regain access'}
          </p>
        </div>

        {error && <div className="auth-error">{error}</div>}

        {step === 'login' && (
          <form onSubmit={handleLogin} className="auth-form">
            <div className="input-group">
              <Mail size={18} className="input-icon" />
              <input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="input-group">
              <Lock size={18} className="input-icon" />
              <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <div style={{ textAlign: 'right', marginBottom: 16 }}>
              <button type="button" className="text-btn" onClick={() => setStep('forgot')}>Forgot Password?</button>
            </div>
            <button type="submit" className="auth-btn" disabled={loading}>
              <LogIn size={18} /> {loading ? 'Signing in...' : 'Sign In'}
            </button>

            <div className="auth-divider">
              <span>OR</span>
            </div>

            <button type="button" className="google-btn" onClick={() => alert('Google Sign-In coming via official script. Please add the Google Client ID to Railway first!')}>
              <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" />
              Sign in with Google
            </button>
          </form>
        )}

        {step === '2fa' && (
          <form onSubmit={handleVerify2FA} className="auth-form">
            <div className="input-group">
              <Lock size={18} className="input-icon" />
              <input type="text" placeholder="6-digit Code" value={otpCode} onChange={(e) => setOtpCode(e.target.value)} required maxLength={6} />
            </div>
            <button type="submit" className="auth-btn" disabled={loading}>Verify & Login</button>
            <button type="button" className="auth-btn btn-secondary" onClick={() => setStep('login')}>Back to Login</button>
          </form>
        )}

        {step === 'forgot' && (
          <form onSubmit={handleForgotPassword} className="auth-form">
            <div className="input-group">
              <Mail size={18} className="input-icon" />
              <input type="email" placeholder="Enter registered email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <button type="submit" className="auth-btn" disabled={loading}>Send Reset Code</button>
            <button type="button" className="auth-btn btn-secondary" onClick={() => setStep('login')}>Cancel</button>
          </form>
        )}

        {step === 'reset' && (
          <form onSubmit={handleResetPassword} className="auth-form">
            <div className="input-group">
              <Lock size={18} className="input-icon" />
              <input type="text" placeholder="Reset Code" value={otpCode} onChange={(e) => setOtpCode(e.target.value)} required />
            </div>
            <div className="input-group">
              <Lock size={18} className="input-icon" />
              <input type="password" placeholder="New Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="auth-btn" disabled={loading}>Reset Password</button>
          </form>
        )}

        <div className="auth-footer">
          <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
        </div>
      </div>
    </div>
  );
}
