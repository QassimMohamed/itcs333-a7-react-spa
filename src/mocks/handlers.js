// Mock API used by `npm run dev` (Mock Service Worker in the browser).
import { http, HttpResponse, delay } from 'msw';

let nextId = 4;
const items = [
  { id: 1, name: 'Notebook', price: 3.5 },
  { id: 2, name: 'Pen', price: 1.25 },
  { id: 3, name: 'Backpack', price: 18 }
];

export const handlers = [
  http.get('/api/items', async () => {
    await delay(400); // so the loading state is visible
    return HttpResponse.json(items);
  }),
  http.post('/api/items', async ({ request }) => {
    const body = await request.json();
    if (!body || typeof body.name !== 'string' || body.name.trim() === '') {
      return HttpResponse.json({ error: 'name is required' }, { status: 422 });
    }
    const item = { id: nextId++, ...body };
    items.push(item);
    return HttpResponse.json(item, { status: 201 });
  })
];
