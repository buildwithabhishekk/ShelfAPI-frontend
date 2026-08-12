import { useState } from 'react';
import { docsService } from '../../services/docs';
import { extractErrorMessage } from '../../utils/extractErrorMessage';
import Modal from '../common/Modal';

function parseTags(raw) {
  return raw
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);
}

export default function UpdateDocModal({ doc, onClose, onUpdated }) {
  const [title, setTitle] = useState(doc.title || '');
  const [desc, setDesc] = useState(doc.desc || '');
  const [tagsInput, setTagsInput] = useState((doc.tags || []).join(', '));
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const tags = parseTags(tagsInput);
    const result = await docsService.update(doc.id, {
      title,
      desc: desc || null,
      tags: tags.length > 0 ? tags : null,
    });

    setSubmitting(false);

    if (result.ok) {
      // PATCH /docs/:id's 200 body is just { success, message } — no updated
      // doc echoed back — so the caller re-fetches rather than this modal
      // guessing at the new state itself.
      onUpdated();
      return;
    }

    if (result.status === 404) {
      setError('This document no longer exists.');
    } else if (result.status === 422) {
      setError(extractErrorMessage(result.data) || 'Please check the fields and try again.');
    } else if (result.status === 401) {
      setError('Your session has expired. Please log in again.');
    } else {
      setError('Something went wrong. Please try again.');
    }
  }

  return (
    <Modal title="Update Document" onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="update-title">Title</label>
          <input
            id="update-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="update-desc">Description</label>
          <textarea id="update-desc" rows={4} value={desc} onChange={(e) => setDesc(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="update-tags">Tags (comma-separated)</label>
          <input id="update-tags" type="text" value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} />
        </div>

        {/* Same file-replacement gap as CreateDocModal — no endpoint exists yet. */}
        <div className="field">
          <label>Attachment</label>
          <div className="file-upload-disabled">File upload — backend endpoint required</div>
        </div>

        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}

        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Saving…' : 'Save Changes'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
