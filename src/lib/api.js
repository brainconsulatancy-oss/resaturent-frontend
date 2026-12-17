// VITE_API_BASE_URL remains an optional override. Production deployments use
// the deployed API automatically, while local development keeps using localhost.
const defaultApiBase = import.meta.env.DEV
  ? 'http://127.0.0.1:8000/api'
  : 'https://resaturent-backend.onrender.com/api';

export const API_BASE = (import.meta.env.VITE_API_BASE_URL || defaultApiBase).replace(/\/+$/, '');
