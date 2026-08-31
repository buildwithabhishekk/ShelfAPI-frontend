import { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { docsService } from '../services/docs';
import SearchBar from '../components/docs/SearchBar';
import FilterBar from '../components/docs/FilterBar';
import SortControl from '../components/docs/SortControl';
import DocumentCard from '../components/docs/DocumentCard';
import Pagination from '../components/docs/Pagination';
import CreateDocModal from '../components/docs/CreateDocModal';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import './Documents.css';

const DEFAULT_LIMIT = 10;

export default function Documents() {
  // Query state lives in the URL, not component state — makes a search
  // result shareable/bookmarkable, and survives a page refresh for free.
  const [searchParams, setSearchParams] = useSearchParams();

  const q = searchParams.get('q') || '';
  const filter = searchParams.get('filter') || '';
  const sort = searchParams.get('sort') || 'Date desc';
  const page = Number(searchParams.get('page')) || 1;

  const [docs, setDocs] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const { ok, data } = await docsService.list({
      q,
      filter,
      sort,
      page,
      limit: DEFAULT_LIMIT,
    });
    if (ok) {
      setDocs(data ?? []);
      setMeta(null); 
      setError(false);
    } else {
      setError(true);
      setDocs([]);
    }
    setLoading(false);
  }, [q, filter, sort, page]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      await load();
      if (cancelled) return; // load() already guards its own setState calls; this just documents intent
    })();
    return () => {
      cancelled = true;
    };
  }, [load]);

  const updateParams = useCallback(
    (updates) => {
      const next = new URLSearchParams(searchParams);
      Object.entries(updates).forEach(([key, value]) => {
        if (value) next.set(key, value);
        else next.delete(key);
      });
      // Any change other than an explicit page click resets back to page 1 —
      // staying on page 4 of a now-different result set is just confusing.
      if (!('page' in updates)) next.delete('page');
      setSearchParams(next);
    },
    [searchParams, setSearchParams]
  );

  function handleCreated() {
    setCreateOpen(false);
    load(); // re-run the same query so the new doc shows up under current filters
  }

  return (
    <div className="documents-page container">
      <div className="documents-header">
        <h1>Documents</h1>
        <button type="button" className="btn btn-primary" onClick={() => setCreateOpen(true)}>
          + New Document
        </button>
      </div>

      <div className="documents-controls">
        <SearchBar value={q} onChange={(val) => updateParams({ q: val })} />
        <FilterBar value={filter} onChange={(val) => updateParams({ filter: val })} />
        <SortControl value={sort} onChange={(val) => updateParams({ sort: val })} />
      </div>

      {loading && <LoadingSpinner label="Loading documents…" />}
      {!loading && error && <ErrorMessage message="Couldn't load documents." onRetry={load} />}
      {!loading && !error && docs.length === 0 && <EmptyState message="No documents match your search." />}

      {!loading && !error && docs.length > 0 && (
        <>
          <div className="documents-list">
            {docs.map((doc) => (
              <DocumentCard key={doc.id} doc={doc} />
            ))}
          </div>
          <Pagination
            page={page}
            limit={DEFAULT_LIMIT}
            resultCount={docs.length}
            meta={meta}
            onPageChange={(nextPage) => updateParams({ page: String(nextPage) })}
          />
        </>
      )}

      {createOpen && <CreateDocModal onClose={() => setCreateOpen(false)} onCreated={handleCreated} />}
    </div>
  );
}
