const API_URL = 'http://localhost:3000/api';

export async function apiRequest(endpoint, options = {}, token = null) {
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message
        ? Array.isArray(data.message)
          ? data.message.join(', ')
          : data.message
        : 'Terjadi kesalahan pada server.',
    );
  }

  return data;
}