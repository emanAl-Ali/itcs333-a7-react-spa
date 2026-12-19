// Small API helper around fetch for /api/items.
// Small API helper around fetch for /api/items.
const BASE = '/api/items';

export async function fetchItems() {
  const res = await fetch(BASE);
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
  return res.json();
}

export async function createItem(item) {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item)
  });
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
  return res.json();
}