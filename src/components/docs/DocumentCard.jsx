import { Link } from 'react-router-dom';

// `desc` here, not `description` — matching the actual wire contract
// (API.md), not the backend's internal column name.
export default function DocumentCard({ doc }) {
  return (
    <Link to={`/docs/${doc.id}`} className="document-card">
      <h3 className="document-card-title">{doc.title}</h3>
      {doc.desc && <p className="document-card-desc">{doc.desc}</p>}
      <div className="document-card-meta">
        {doc.tags?.length > 0 && (
          <div className="document-card-tags">
            {doc.tags.map((tag) => (
              <span key={tag} className="tag-pill">
                {tag}
              </span>
            ))}
          </div>
        )}
        {doc.updatedAt && (
          <time className="document-card-date" dateTime={doc.updatedAt}>
            Updated {new Date(doc.updatedAt).toLocaleDateString()}
          </time>
        )}
      </div>
    </Link>
  );
}
