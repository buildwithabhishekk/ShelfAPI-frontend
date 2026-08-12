// Deliberately only renders fields actually present on the assumed
// GET /users shape (id, email, username, created_at, updated_at) — nothing
// invented, per Stage 1 Issue D.
export default function UserInfo({ user }) {
  if (!user) return null;

  return (
    <div className="user-info">
      <h2>{user.username || user.email}</h2>
      <p className="user-info-email">{user.email}</p>
      {user.created_at && (
        <p className="user-info-meta">Member since {new Date(user.created_at).toLocaleDateString()}</p>
      )}
    </div>
  );
}
