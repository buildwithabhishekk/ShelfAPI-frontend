import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import LoadingSpinner from '../common/LoadingSpinner';

// Wraps /dashboard, /docs, and /docs/:id — all three return 401 per the
// contract, so all three need this, not just the dashboard.
export function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  // Without this check, a logged-in user doing a hard refresh on /docs
  // would flash-redirect to /auth for a moment before the mount-time
  // GET /users (AuthContext) resolves — loading is what prevents that.
  if (loading) {
    return (
      <div className="page-status">
        <LoadingSpinner />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  return children;
}
