// Renders the list of items. Clicking an item opens its detail view.
export default function ItemList({ items, selectedId, onSelect }) {
  if (items.length === 0) {
    return <p>No items yet.</p>;
  }
  return (
    <ul className="item-list">
      {items.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            className={item.id === selectedId ? 'item selected' : 'item'}
            onClick={() => onSelect(item.id)}
          >
            {item.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
