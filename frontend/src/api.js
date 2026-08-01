// API client — uses Vite proxy so requests go to /api/... → Django :8000
const apiFetch = async (endpoint, options = {}) => {
  try {
    const res = await fetch(`/api${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn(`[VetCare API fallback – ${endpoint}]:`, err.message);
    return null;
  }
};

export { apiFetch };
export default apiFetch;
