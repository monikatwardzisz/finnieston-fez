// Backend address. Dev uses .env.development (localhost); production uses VITE_API_URL set on the host.
export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";
