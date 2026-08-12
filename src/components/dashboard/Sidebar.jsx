import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './Sidebar.css';

export default function Sidebar({ onCreateClick }) {
  const { logout, logoutAll } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [confirmingLogoutAll, setConfirmingLogoutAll] = useState(false);

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  async function handleLogoutAll() {
    await logoutAll();
    navigate('/');
  }

  return (
    <>
      <button
        type="button"
        className="sidebar-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Toggle dashboard menu"
      >
        Menu
      </button>

      <aside className={`sidebar ${open ? 'is-open' : ''}`}>
        {/* Now opens the real CreateDocModal, wired from Dashboard.jsx */}
        <button type="button" className="btn btn-primary sidebar-create" onClick={() => { onCreateClick(); setOpen(false); }}>
          + Create New Document
        </button>

        <nav className="sidebar-nav">
          <Link to="/docs" onClick={() => setOpen(false)}>
            View All Documents
          </Link>
        </nav>

        <div className="sidebar-footer">
          <button type="button" className="btn btn-secondary" onClick={handleLogout}>
            Logout
          </button>

          {confirmingLogoutAll ? (
            <div className="sidebar-confirm">
              <p>Log out of all devices?</p>
              <button type="button" className="btn btn-danger" onClick={handleLogoutAll}>
                Confirm
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setConfirmingLogoutAll(false)}>
                Cancel
              </button>
            </div>
          ) : (
            <button type="button" className="btn btn-secondary" onClick={() => setConfirmingLogoutAll(true)}>
              Logout All Devices
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
