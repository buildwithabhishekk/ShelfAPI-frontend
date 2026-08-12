import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base API URL comes from .env (VITE_API_BASE_URL), not hardcoded here —
// see services/api.js. Issue #8 from the contract review: no base URL was
// specified in API.md, so this has to live in frontend config either way.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});
