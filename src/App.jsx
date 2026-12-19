import { useEffect, useState } from 'react';
import { fetchItems, createItem } from './api';
import ItemList from './components/ItemList.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    let ignore = false; // avoids setting state after unmount
    setLoading(true);
    setError('');
    fetchItems()
      .then((data) => {
        if (!ignore) setItems(data);
      })
      .catch((err) => {
        console.error('Failed to load items:', err);
        if (!ignore) setError('Something went wrong while loading the items.');
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  // POST the new item, then add the server's response to the list.
  async function handleAdd(newItem) {
    const created = await createItem(newItem);
    setItems((prev) => [...prev, created]);
  }

  const selectedItem = items.find((i) => i.id === selectedId) || null;

  return (
    <div>
      <h1>Items</h1>

      {loading && <p role="status">Loading items...</p>}
      {!loading && error && <p role="alert">{error}</p>}

      {!loading && !error && (
        <>
          {selectedItem ? (
            <ItemDetail item={selectedItem} onClose={() => setSelectedId(null)} />
          ) : (
            <ItemList items={items} selectedId={selectedId} onSelect={setSelectedId} />
          )}
          <h2>Add a new item</h2>
          <AddItemForm onAdd={handleAdd} />
        </>
      )}
    </div>
  );
}