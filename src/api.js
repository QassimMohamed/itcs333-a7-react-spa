// Small API helper for the Items app. The backend is /api/items
// (mocked by MSW in tests and in dev mode).

function apiUrl(path) {
  // Resolve against the page origin so fetch works in the browser and in jsdom.
  const origin = typeof window !== 'undefined' && window.location ? window.location.origin : 'http://localhost';
  return new URL(path, origin).toString();
}

export async function fetchItems(signal) {
  const res = await fetch(apiUrl('/api/items'), { signal });
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  return res.json();
}

export async function createItem(item) {
  const res = await fetch(apiUrl('/api/items'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item)
  });
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  return res.json();
}
