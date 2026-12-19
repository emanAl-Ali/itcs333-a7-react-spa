// Detail view for one selected item.
export default function ItemDetail({ item, onClose }) {
  if (!item) return null;
  return (
    <section>
      <h2>Details</h2>
      <p>ID: {item.id}</p>
      <p>Item: {item.name}</p>
      <p>Price: {item.price !== undefined && item.price !== null ? `$${item.price}` : 'N/A'}</p>
      <button type="button" onClick={onClose}>Back to list</button>
    </section>
  );
}