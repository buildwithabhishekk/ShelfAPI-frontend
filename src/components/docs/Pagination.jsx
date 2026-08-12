// ASSUMPTION (Stage 1 Issue C): GET /docs was never guaranteed to return
// pagination metadata. When `meta` is present, use it properly (page X of
// Y, disable Next exactly at the last page). When it's absent, fall back to
// a heuristic: if this page came back with fewer than `limit` results,
// treat it as the last page.
export default function Pagination({ page, limit, resultCount, meta, onPageChange }) {
  const hasMeta = meta && typeof meta.totalPages === 'number';
  const isFirstPage = page <= 1;
  const isLastPage = hasMeta ? page >= meta.totalPages : resultCount < limit;

  return (
    <div className="pagination">
      <button
        type="button"
        className="btn btn-secondary"
        onClick={() => onPageChange(page - 1)}
        disabled={isFirstPage}
      >
        Previous
      </button>
      <span className="pagination-status">{hasMeta ? `Page ${page} of ${meta.totalPages}` : `Page ${page}`}</span>
      <button
        type="button"
        className="btn btn-secondary"
        onClick={() => onPageChange(page + 1)}
        disabled={isLastPage}
      >
        Next
      </button>
    </div>
  );
}
