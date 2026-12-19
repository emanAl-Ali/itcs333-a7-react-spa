import { useState } from 'react';

// Controlled form. Validates a non-empty name before calling onAdd (async).
export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [validation, setValidation] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setValidation('Name is required.');
      return;
    }
    setValidation('');
    setSubmitError('');
    setSubmitting(true);
    try {
      await onAdd({ name: trimmed });
      setName('');
    } catch {
      setSubmitError('Could not save the item. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="item-name">Name</label>{' '}
      <input
        id="item-name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />{' '}
      <button type="submit" disabled={submitting}>Add item</button>
      {validation && <p role="alert">{validation}</p>}
      {submitError && <p role="alert">{submitError}</p>}
    </form>
  );
}