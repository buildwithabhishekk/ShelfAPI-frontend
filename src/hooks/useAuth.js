import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    // Fails loudly at the call site instead of silently returning
    // undefined fields to whatever component forgot it needs to be
    // inside <AuthProvider> — main.jsx already wraps the whole app, so
    // this should only ever fire from a genuine mistake.
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
