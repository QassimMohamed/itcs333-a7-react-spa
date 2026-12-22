import { useState } from 'react';

// Add-form: validates a non-empty name, then calls onAdd({ name, price }).
export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [cost, setCost] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = name.trim();
    if (trimmed === '') {
      setError('Name is required.');
      return;
    }
    let price;
    if (cost.trim() !== '') {
      price = Number(cost);
      if (Number.isNaN(price) || price < 0) {
        setError('Cost must be a non-negative number.');
        return;
      }
    }
    setError('');
    setSubmitting(true);
    try {
      await onAdd(price === undefined ? { name: trimmed } : { name: trimmed, price });
      setName('');
      setCost('');
    } catch (err) {
      setError(`Could not add item: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="add-form" onSubmit={handleSubmit} noValidate>
      <h2>Add an item</h2>
      <label htmlFor="item-name">Name</label>
      <input
        id="item-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        aria-invalid={error !== '' && name.trim() === ''}
      />
      <label htmlFor="item-cost">Cost (optional)</label>
      <input
        id="item-cost"
        type="number"
        min="0"
        step="0.01"
        value={cost}
        onChange={(e) => setCost(e.target.value)}
      />
      {error && <p className="form-error">{error}</p>}
      <button type="submit" disabled={submitting}>
        {submitting ? 'Adding…' : 'Add item'}
      </button>
    </form>
  );
}
