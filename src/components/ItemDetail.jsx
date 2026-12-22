// Detail view for one item.
export default function ItemDetail({ item, onBack }) {
  if (!item) return null;
  const hasPrice = typeof item.price === 'number' && !Number.isNaN(item.price);
  return (
    <section className="item-detail" aria-label="Item details">
      <h2>{item.name}</h2>
      <dl>
        <dt>ID</dt>
        <dd>{item.id}</dd>
      </dl>
      <p>{hasPrice ? `Price: $${item.price.toFixed(2)}` : 'Price: not set'}</p>
      <button type="button" onClick={onBack}>Back to list</button>
    </section>
  );
}
