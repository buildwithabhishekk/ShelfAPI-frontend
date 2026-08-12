import { useState } from 'react';
import { docsService } from '../../services/docs';
import Modal from '../common/Modal';

export default function DeleteConfirmModal({ doc, onClose, onDeleted }) {
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleDelete() {
    setError(null);
    setSubmitting(true);
    const result = await docsService.remove(doc.id);
    setSubmitting(false);

    if (result.ok) {
      onDeleted();
      return;
    }

    if (result.status === 404) {
      setError('This document was already deleted.');
    } else if (result.status === 401) {
      setError('Your session has expired. Please log in again.');
    } else {
      setError('Something went wrong. Please try again.');
    }
  }

  return (
    <Modal title="Delete Document" onClose={onClose}>
      <p>Delete "{doc.title}"? This can't be undone.</p>

      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}

      <div className="modal-actions">
        <button type="button" className="btn btn-secondary" onClick={onClose} disabled={submitting}>
          Cancel
        </button>
        <button type="button" className="btn btn-danger" onClick={handleDelete} disabled={submitting}>
          {submitting ? 'Deleting…' : 'Delete'}
        </button>
      </div>
    </Modal>
  );
}
