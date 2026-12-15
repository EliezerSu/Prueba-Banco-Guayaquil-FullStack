export default function ProductTable({
  products,
  onEdit,
  onDelete,
  onBatches,
}) {
  if (products.length === 0) return <p>No hay productos.</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Stock</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <tr key={product.id}>
            <td>{product.name}</td>
            <td>{product.description}</td>
            <td>
              {product.batches.reduce((total, b) => total + b.quantity, 0)}
            </td>
            <td>
              <button onClick={() => onEdit(product)}>Editar</button>
              <button onClick={() => onBatches(product)}>Lotes</button>
              <button onClick={() => onDelete(product)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
