import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './Navbar.css';

export default function Navbar() {
  const { isAuthenticated } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          ShelfAPI
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`navbar-links ${menuOpen ? 'is-open' : ''}`}>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          {/* Points at a protected route on purpose — ProtectedRoute already
              handles redirecting an unauthenticated click to /auth, so there's
              no need to hide this link based on auth state. */}
          <NavLink to="/docs" onClick={closeMenu}>
            Search
          </NavLink>
          {isAuthenticated ? (
            <NavLink to="/dashboard" onClick={closeMenu}>
              Dashboard
            </NavLink>
          ) : (
            <NavLink to="/auth" onClick={closeMenu}>
              Login / Signup
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
