import { useEffect, useState } from 'react';
import { healthService } from '../../services/health';
import './Footer.css';

// "Do not poll aggressively" — a mount-time check plus a slow background
// refresh is enough for a footer indicator, not a monitoring dashboard.
const HEALTH_POLL_INTERVAL_MS = 5 * 60 * 1000; // 5 minutes

export default function Footer() {
  const [health, setHealth] = useState(null); // ASSUMPTION: GET /health's 200 body is
  // { success: true, data: { dbHealth, redisHealth, ec2Health } } per API.md.
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function check() {
      const { ok, data } = await healthService.check();
      if (cancelled) return;
      setHealth(ok ? data?.data ?? null : null);
      setChecking(false);
    }

    check();
    const interval = setInterval(check, HEALTH_POLL_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return (
    <footer className="footer">
      <div className="footer-inner container">
        <div className="footer-brand">ShelfAPI</div>

        <nav className="footer-links">
          <a href="https://github.com/DevWithAbhishek" target="_blank" rel="noreferrer">
            GitHub
          </a>
          {/* Not a real link on purpose — no hosted API docs URL exists yet
              anywhere in the contract or this project. A dead link would be
              worse than a clearly-labeled placeholder. Swap this for a real
              <a href> the moment Swagger/OpenAPI docs are actually hosted. */}
          <span className="footer-links-placeholder" title="Coming soon">
            API Documentation
          </span>
        </nav>

        <div className="footer-status">
          <span className="footer-status-label">Status:</span>
          {checking && <span className="status-item">checking…</span>}
          {!checking && !health && (
            <span className="status-item">
              <span className="status-dot down" /> Unreachable
            </span>
          )}
          {!checking && health && (
            <>
              <span className="status-item">
                <span className={`status-dot ${health.dbHealth ? 'ok' : 'down'}`} /> DB
              </span>
              <span className="status-item">
                <span className={`status-dot ${health.redisHealth ? 'ok' : 'down'}`} /> Redis
              </span>
              <span className="status-item">
                <span className={`status-dot ${health.ec2Health ? 'ok' : 'down'}`} /> EC2
              </span>
            </>
          )}
        </div>

        <div className="footer-copyright">&copy; {new Date().getFullYear()} ShelfAPI</div>
      </div>
    </footer>
  );
}
