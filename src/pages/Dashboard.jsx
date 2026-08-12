import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import Sidebar from '../components/dashboard/Sidebar';
import UserInfo from '../components/dashboard/UserInfo';
import RecentDocs from '../components/dashboard/RecentDocs';
import CreateDocModal from '../components/docs/CreateDocModal';
import './Dashboard.css';

export default function Dashboard() {
  // Safe to read directly — ProtectedRoute already guarantees loading is
  // finished and isAuthenticated is true before this component ever mounts.
  const { user } = useAuth();

  const [createOpen, setCreateOpen] = useState(false);
  // RecentDocs manages its own fetch internally with no external refresh
  // hook — bumping this key forces a clean remount (and re-fetch) after a
  // create succeeds, without lifting its fetch logic up into this page.
  const [refreshKey, setRefreshKey] = useState(0);

  function handleCreated() {
    setCreateOpen(false);
    setRefreshKey((k) => k + 1);
  }

  return (
    <div className="dashboard container">
      <Sidebar onCreateClick={() => setCreateOpen(true)} />
      <div className="dashboard-content">
        <UserInfo user={user} />
        <section className="dashboard-section">
          <h3>Recent Documents</h3>
          <RecentDocs key={refreshKey} />
        </section>
      </div>

      {createOpen && <CreateDocModal onClose={() => setCreateOpen(false)} onCreated={handleCreated} />}
    </div>
  );
}
