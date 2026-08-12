import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import LoginForm from '../components/auth/LoginForm';
import SignupForm from '../components/auth/SignupForm';
import './Auth.css';

export default function Auth() {
  const { isAuthenticated, loading, sessionExpired } = useAuth();
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [notice, setNotice] = useState(null);
  const [prefillEmail, setPrefillEmail] = useState('');

  // A logged-in user landing here (e.g. via a stale bookmark) shouldn't see
  // a login form — bounce straight to the dashboard instead. Mirrors
  // ProtectedRoute's loading guard so this doesn't flash before the
  // mount-time GET /users check resolves.
  if (!loading && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  function handleSwitchMode(nextMode) {
    setMode(nextMode);
    setNotice(null);
  }

  function handleSignupSuccess(email) {
    setPrefillEmail(email);
    setNotice('Account created — log in to continue.');
    setMode('login');
  }

  // Local `notice` (e.g. signup success) takes priority when both happen to
  // be true; sessionExpired only makes sense to surface on the Login tab.
  const showExpiredNotice = !notice && sessionExpired && mode === 'login';

  return (
    <div className="auth-page container">
      <div className="auth-card">
        <div className="auth-toggle" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'login'}
            className={mode === 'login' ? 'active' : ''}
            onClick={() => handleSwitchMode('login')}
          >
            Login
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signup'}
            className={mode === 'signup' ? 'active' : ''}
            onClick={() => handleSwitchMode('signup')}
          >
            Signup
          </button>
        </div>

        {notice && <p className="auth-notice">{notice}</p>}
        {showExpiredNotice && (
          <p className="auth-notice auth-notice--warning">Your session has expired. Please log in again.</p>
        )}

        {mode === 'login' ? (
          <LoginForm initialEmail={prefillEmail} />
        ) : (
          <SignupForm onSuccess={handleSignupSuccess} />
        )}
      </div>
    </div>
  );
}
