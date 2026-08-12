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

export default function CreateDocModal({ onClose, onCreated }) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const tags = parseTags(tagsInput);
    const result = await docsService.create({
      title,
      desc: desc || null,
      tags: tags.length > 0 ? tags : null,
    });

    setSubmitting(false);

    if (result.ok) {
      onCreated();
      return;
    }

    if (result.status === 409) {
      setError('A document with this title already exists.');
    } else if (result.status === 422) {
      setError(extractErrorMessage(result.data) || 'Please check the fields and try again.');
    } else if (result.status === 401) {
      setError('Your session has expired. Please log in again.');
    } else {
      setError('Something went wrong. Please try again.');
    }
  }

  return (
    <Modal title="Create Document" onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="create-title">Title</label>
          <input
            id="create-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="create-desc">Description</label>
          <textarea id="create-desc" rows={4} value={desc} onChange={(e) => setDesc(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="create-tags">Tags (comma-separated)</label>
          <input
            id="create-tags"
            type="text"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            placeholder="e.g. invoices, urgent"
          />
        </div>

        {/* Not a fake upload field — no request is ever sent from here.
            POST /docs only accepts { title, desc, tags } (Stage 1). Would
            need either a multipart/form-data field added to this endpoint,
            or a separate pre-signed-URL upload flow, before this becomes real. */}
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
            {submitting ? 'Creating…' : 'Create'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
