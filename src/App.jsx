// ITCS333 A7 — root component.
// Fetches items from /api/items and composes the list, detail, form and status components.
import { useCallback, useEffect, useState } from 'react';
import ItemList from './components/ItemList.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';
import StatusMessage from './components/StatusMessage.jsx';
import { fetchItems, createItem } from './api.js';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    fetchItems(controller.signal)
      .then((data) => setItems(Array.isArray(data) ? data : []))
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [reloadKey]);

  const retry = useCallback(() => setReloadKey((k) => k + 1), []);

  async function handleAdd(newItem) {
    const created = await createItem(newItem);
    // Refresh the list with the item the server created.
    setItems((prev) => [...prev, created]);
  }

  const selected = items.find((it) => it.id === selectedId) || null;

  return (
    <div className="app">
      <h1>Items</h1>
      <StatusMessage loading={loading} error={error} onRetry={retry} />
      {!loading && !error && (
        selected ? (
          <ItemDetail item={selected} onBack={() => setSelectedId(null)} />
        ) : (
          <ItemList items={items} selectedId={selectedId} onSelect={setSelectedId} />
        )
      )}
      {!selected && <AddItemForm onAdd={handleAdd} />}
    </div>
  );
}
