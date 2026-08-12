import { useAuth } from '../hooks/useAuth';
import Sidebar from '../components/dashboard/Sidebar';
import UserInfo from '../components/dashboard/UserInfo';
import RecentDocs from '../components/dashboard/RecentDocs';
import './Dashboard.css';

export default function Dashboard() {
  // Safe to read directly — ProtectedRoute already guarantees loading is
  // finished and isAuthenticated is true before this component ever mounts.
  const { user } = useAuth();

  return (
    <div className="dashboard container">
      <Sidebar />
      <div className="dashboard-content">
        <UserInfo user={user} />
        <section className="dashboard-section">
          <h3>Recent Documents</h3>
          <RecentDocs />
        </section>
      </div>
    </div>
  );
}
