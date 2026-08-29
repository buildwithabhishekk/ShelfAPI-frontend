  // Every services/*.js file goes through this — nothing calls fetch() directly
  // anywhere else in the app. That's what makes the 401→refresh→retry logic
  // (and the base URL, and credentials:'include') a one-place concern instead
  // of something copy-pasted into every service file.

  const BASE_URL = import.meta.env.VITE_API_BASE_URL;

  // Endpoints where a 401 means "bad credentials" or "refresh token itself is
  // dead" — not "session expired mid-use." Retrying these through the refresh
  // flow would either loop forever (/auth/refresh) or paper over a genuine
  // login failure (/auth/login, /auth/signup).
  const NO_REFRESH_PATHS = ['/api/auth/login', '/api/auth/signup', '/api/auth/refresh'];

  // Shared in-flight refresh promise, not just a boolean flag — if two requests
  // 401 at nearly the same moment (e.g. dashboard firing GET /users and
  // GET /docs together), both should await the *same* refresh call and see
  // the same result, instead of the second one giving up prematurely.
  let refreshPromise = null;

  async function parseBody(response) {
    const text = await response.text();
    if (!text) return null;
    try {
      return JSON.parse(text);
    } catch {
      // ASSUMPTION (contract Issue I — 422 body shape was never defined):
      // if a response isn't valid JSON, surface the raw text rather than
      // silently swallowing it. Revisit once the real error shape is known.
      return { raw: text };
    }
  }

  async function rawRequest(path, options) {
    const response = await fetch(`${BASE_URL}${path}`, {
      ...options,
      credentials: 'include', // HttpOnly cookies ride along automatically — never read/set in JS
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });
    const body = await parseBody(response);
    return { response, body };
  }

  function attemptRefresh() {
    if (!refreshPromise) {
      refreshPromise = rawRequest('/api/auth/refresh', { method: 'POST' })
        .then(({ response }) => response.ok)
        .catch(() => false)
        .finally(() => {
          refreshPromise = null;
        });
    }
    return refreshPromise;
  }

  function normalize(response, body) {
    return { ok: response.ok, status: response.status, data: body };
  }

  /**
   * The one function every request in the app ultimately goes through.
   *
   * On a 401 from a protected endpoint: try /auth/refresh once. If it
   * succeeds, retry the original request once. If refresh fails (or the
   * retry still 401s), dispatch 'shelfapi:auth-expired' on window and let
   * AuthContext react to it — this file stays a plain module with no React
   * dependency, so it's usable and testable on its own.
   */
  export async function apiRequest(path, options = {}) {
    let response, body;
    try {
      ({ response, body } = await rawRequest(path, options));
    } catch {
      // Network failure (server unreachable, offline, etc.) — normalized so
      // callers never need their own try/catch around every request.
      return { ok: false, status: 0, data: { code: 'NETWORK_ERROR', message: 'Could not reach the server' } };
    }

    if (response.status === 401 && !NO_REFRESH_PATHS.includes(path)) {
      const refreshed = await attemptRefresh();
      if (refreshed) {
        const retry = await rawRequest(path, options);
        if (retry.response.status !== 401) {
          return normalize(retry.response, retry.body);
        }
      }
      window.dispatchEvent(new CustomEvent('shelfapi:auth-expired'));
    }

    return normalize(response, body);
  }

  // Thin verb wrappers — what services/auth.js, docs.js, users.js, health.js
  // actually call. Keeps every call site reading like "what" not "how."
  export const api = {
    get: (path) => apiRequest(path, { method: 'GET' }),
    post: (path, data) => apiRequest(path, { method: 'POST', body: data ? JSON.stringify(data) : undefined }),
    patch: (path, data) => apiRequest(path, { method: 'PATCH', body: JSON.stringify(data) }),
    delete: (path) => apiRequest(path, { method: 'DELETE' }),
  };
