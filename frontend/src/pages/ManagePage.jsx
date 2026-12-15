import BatchManager from "../components/BatchManager.jsx";
import ProductForm from "../components/ProductForm.jsx";
import ProductTable from "../components/ProductTable.jsx";
import { useEffect, useState } from "react";
import { api } from "../api/client.js";

const EMPTY = { name: "", description: "" };
const PAGE_SIZE = 10;

export default function ManagePage() {
  const [selectedId, setSelectedId] = useState(null); // producto cuyos lotes se ven
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null); // null = estoy creando
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function load() {
    try {
      setProducts(
        await api(`/api/products?page=${page}&pageSize=${PAGE_SIZE}`),
      );
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    load();
  }, [page]);

  // Ejecuta una acción, muestra el resultado y recarga la lista
  async function run(action, successMessage) {
    setError("");
    setMessage("");
    try {
      await action();
      setMessage(successMessage);
      await load();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  function cancel() {
    setForm(EMPTY);
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const path = editingId ? `/api/products/${editingId}` : "/api/products";
    const ok = await run(
      () =>
        api(path, {
          method: editingId ? "PUT" : "POST",
          body: JSON.stringify(form),
        }),
      editingId ? "Producto actualizado" : "Producto creado",
    );
    if (ok) cancel();
  }

  function edit(product) {
    setForm({ name: product.name, description: product.description });
    setEditingId(product.id);
  }

  function remove(product) {
    if (!window.confirm(`¿Eliminar "${product.name}" y todos sus lotes?`))
      return;
    // Si se ven los lotes del producto que se borra, cierra ese panel
    if (selectedId === product.id) setSelectedId(null);
    run(
      () => api(`/api/products/${product.id}`, { method: "DELETE" }),
      "Producto eliminado",
    );
  }

  return (
    <main>
      <h1>Gestionar productos</h1>

      <ProductForm
        form={form}
        setForm={setForm}
        isEditing={editingId !== null}
        onSubmit={handleSubmit}
        onCancel={cancel}
      />

      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}

      <ProductTable
        products={products}
        onEdit={edit}
        onDelete={remove}
        onBatches={(product) => setSelectedId(product.id)}
      />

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
      {selectedId && (
        <BatchManager
          key={selectedId}
          productId={selectedId}
          onClose={() => setSelectedId(null)}
        />
      )}
    </main>
  );
}
