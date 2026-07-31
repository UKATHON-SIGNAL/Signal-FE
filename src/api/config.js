const DEFAULT_API_BASE_URL = 'https://signal-be-production-10a9.up.railway.app';
const DEFAULT_TIMEOUT_MS = 15000;

export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL).trim();

export const API_TIMEOUT_MS = Number(import.meta.env.VITE_API_TIMEOUT_MS || DEFAULT_TIMEOUT_MS);
