// ASSUMPTION (contract Issue I): the shape of 422/error response bodies was
// never defined in API.md. This is deliberately defensive — it never throws,
// and always returns either a usable string or null, regardless of whether
// the body is a bare string, { message }, or something else entirely.
// Shared by LoginForm and SignupForm so both degrade the same way if the
// real shape turns out different from this guess.
export function extractErrorMessage(data) {
  if (!data) return null;
  if (typeof data === 'string') return data;
  if (typeof data.message === 'string') return data.message;
  if (typeof data.raw === 'string') return data.raw;
  return null;
}
