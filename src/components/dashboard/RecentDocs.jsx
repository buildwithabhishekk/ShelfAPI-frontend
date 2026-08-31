import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { docsService } from "../../services/docs";
import LoadingSpinner from "../common/LoadingSpinner";
import ErrorMessage from "../common/ErrorMessage";
import EmptyState from "../common/EmptyState";

export default function RecentDocs() {
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    // ASSUMPTION (Stage 1 §7, Issue D): GET /users doesn't provide recent
    // docs, so this fetches the newest 5 directly from GET /docs instead.
    const { ok, data } = await docsService.list({
      sort: "Date desc",
      limit: 5,
      page: 1,
    });
    setDocs(ok ? (data ?? []) : []);
    setError(!ok);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) return <LoadingSpinner label="Loading recent documents…" />;
  if (error)
    return <ErrorMessage message="Couldn't load documents." onRetry={load} />;
  if (docs.length === 0) {
    return (
      <EmptyState
        message="No documents yet."
        action={
          <Link to="/docs" className="btn btn-secondary">
            Create your first one
          </Link>
        }
      />
    );
  }

  return (
    <ul className="recent-docs-list">
      {docs.map((doc) => (
        // ASSUMPTION (Stage 1 Issues A/B): `id` is present even though it
        // wasn't shown in API.md's GET /docs response example.
        <li key={doc.id}>
          <Link to={`/docs/${doc.id}`}>
            <span className="recent-doc-title">{doc.title}</span>
            {doc.tags?.length > 0 && (
              <span className="recent-doc-tags">{doc.tags.join(", ")}</span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
