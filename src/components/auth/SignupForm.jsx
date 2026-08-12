import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { extractErrorMessage } from '../../utils/extractErrorMessage';

export default function SignupForm({ onSuccess }) {
  const { signup } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const result = await signup(email, password, name);
    setSubmitting(false);

    if (result.ok) {
      // Does NOT log the user in — POST /auth/signup sets no cookies per the
      // contract. onSuccess hands control back to the Auth page, which
      // switches to the Login tab (Stage 1 §5.3 / AuthContext's comment on
      // this same assumption).
      onSuccess(email);
      return;
    }

    if (result.status === 401) {
      setError('Invalid email or password.');
    } else if (result.status === 422) {
      setError(extractErrorMessage(result.data) || 'Please check your details and try again.');
    } else {
      setError('Something went wrong. Please try again.');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="signup-name">Name</label>
        <input
          id="signup-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          autoComplete="name"
        />
      </div>
      <div className="field">
        <label htmlFor="signup-email">Email</label>
        <input
          id="signup-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />
      </div>
      <div className="field">
        <label htmlFor="signup-password">Password</label>
        <input
          id="signup-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="new-password"
        />
      </div>

      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>
        {submitting ? 'Creating account…' : 'Create account'}
      </button>
    </form>
  );
}
