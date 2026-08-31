import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { docsService } from "../services/docs";
import UpdateDocModal from "../components/docs/UpdateDocModal";
import DeleteConfirmModal from "../components/docs/DeleteConfirmModal";
import LoadingSpinner from "../components/common/LoadingSpinner";
import EmptyState from "../components/common/EmptyState";
import "./DocumentDetail.css";

export default function DocumentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doc, setDoc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const { ok, status, data } = await docsService.get(id);
    if (ok) {
      setDoc(data ?? null);
    } else if (status === 404) {
      setNotFound(true);
    }
    setLoading(false);
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  function handleUpdated() {
    setEditOpen(false);
    // PATCH's 200 body doesn't echo the updated doc back (Stage 1) — re-fetch
    // rather than guess at what changed.
    load();
  }

  function handleDeleted() {
    setDeleteOpen(false);
    navigate("/docs");
  }

  if (loading) return <LoadingSpinner label="Loading document…" />;

  if (notFound || !doc) {
    return (
      <div className="document-detail container">
        <EmptyState
          message="Document not found."
          action={
            <Link to="/docs" className="btn btn-secondary">
              Back to Documents
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="document-detail container">
      <Link to="/docs" className="document-detail-back">
        &larr; Back to Documents
      </Link>

      <h1>{doc.title}</h1>
      {doc.desc && <p className="document-detail-desc">{doc.desc}</p>}

      {doc.tags?.length > 0 && (
        <div className="document-detail-tags">
          {doc.tags.map((tag) => (
            <span key={tag} className="tag-pill">
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="document-detail-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setEditOpen(true)}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => setDeleteOpen(true)}
        >
          Delete
        </button>
      </div>

      {editOpen && (
        <UpdateDocModal
          doc={doc}
          onClose={() => setEditOpen(false)}
          onUpdated={handleUpdated}
        />
      )}
      {deleteOpen && (
        <DeleteConfirmModal
          doc={doc}
          onClose={() => setDeleteOpen(false)}
          onDeleted={handleDeleted}
        />
      )}
    </div>
  );
}
