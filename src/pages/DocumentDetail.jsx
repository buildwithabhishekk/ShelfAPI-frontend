import { useParams } from 'react-router-dom';

// PLACEHOLDER — GET /docs/:id, edit/delete actions land here (Stage 5).
export default function DocumentDetail() {
  const { id } = useParams();

  return (
    <div className="page-status">
      <h1>Document detail</h1>
      <p>Viewing doc {id} — coming in a later turn.</p>
    </div>
  );
}
