import { useEffect, useState } from "react";
import { api } from "../api/client.js";

const PAGE_SIZE = 10;

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setError("");
    api(`/api/products?page=${page}&pageSize=${PAGE_SIZE}`)
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [page]);

  if (loading) return <p>Cargando...</p>;
  if (error) return <p role="alert">{error}</p>;

  return (
    <main>
      <h1>Listado de productos</h1>
      {products.length === 0 && <p>No hay productos.</p>}

      {products.map((product) => (
        <section key={product.id}>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p>
            Stock total:{" "}
            {product.batches.reduce((total, b) => total + b.quantity, 0)}
          </p>

          <table>
            <thead>
              <tr>
                <th>Lote</th>
                <th>Ingreso</th>
                <th>Precio</th>
                <th>Cantidad</th>
              </tr>
            </thead>
            <tbody>
              {product.batches.map((batch) => (
                <tr key={batch.id}>
                  <td>{batch.lotNumber}</td>
                  <td>{batch.entryDate}</td>
                  <td>${batch.price.toFixed(2)}</td>
                  <td>{batch.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}

      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        Anterior
      </button>
      <span> Página {page} </span>
      <button
        disabled={products.length < PAGE_SIZE}
        onClick={() => setPage(page + 1)}
      >
        Siguiente
      </button>
    </main>
  );
}
