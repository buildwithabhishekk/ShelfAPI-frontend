import { createContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/auth';
import { usersService } from '../services/users';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionExpired, setSessionExpired] = useState(false);

  const fetchUser = useCallback(async () => {
    const { ok, data } = await usersService.getCurrent();
    setUser(ok ? data : null);
    return ok;
  }, []);

  // Runs once on mount — the only reliable way to know "am I logged in"
  // when the tokens are HttpOnly and unreadable from JS (Stage 1, §5.1).
  // Nothing behind ProtectedRoute renders until `loading` flips to false.
  useEffect(() => {
    fetchUser().finally(() => setLoading(false));
  }, [fetchUser]);

  // api.js dispatches this when a 401 survives a refresh attempt — see
  // services/api.js. Clearing `user` here is what makes ProtectedRoute
  // redirect; there's no imperative navigate() call needed from a
  // non-component file, it's just a state change React reacts to.
  useEffect(() => {
    function handleExpired() {
      setUser(null);
      setSessionExpired(true);
    }
    window.addEventListener('shelfapi:auth-expired', handleExpired);
    return () => window.removeEventListener('shelfapi:auth-expired', handleExpired);
  }, []);

  const login = useCallback(
    async (email, password) => {
      const result = await authService.login(email, password);
      if (result.ok) {
        setSessionExpired(false); // they're back in — the notice has served its purpose
        // ASSUMPTION: POST /auth/login's 200 body is "LOGIN_SUCCESSFUL", a
        // bare status string, not the user object — so a follow-up
        // GET /users is required to actually populate `user`. If the
        // backend ever starts returning the user inline, this becomes a
        // redundant but harmless extra call.
        await fetchUser();
      }
      return result;
    },
    [fetchUser]
  );

  const signup = useCallback((email, password, name) => {
    // Deliberately does NOT touch auth state — POST /auth/signup sets no
    // cookies per the contract, so there's nothing to log in with yet.
    // Per Stage 1 §5.3: the Auth page switches to the Login tab on success,
    // it doesn't redirect to the dashboard. Revisit if that's wrong.
    return authService.signup(email, password, name);
  }, []);

  const logout = useCallback(async () => {
    const result = await authService.logout();
    // Cleared unconditionally, even if the request fails (e.g. it was
    // already expired, or a network error) — there's no state where
    // showing the user as "still logged in" after they asked to log out
    // is the safer default.
    setUser(null);
    return result;
  }, []);

  const logoutAll = useCallback(async () => {
    const result = await authService.logoutAll();
    setUser(null);
    return result;
  }, []);

  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    sessionExpired,
    login,
    signup,
    logout,
    logoutAll,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
