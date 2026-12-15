import { useEffect, useState } from "react";
import { api } from "../api/client.js";

const EMPTY = { lotNumber: "", entryDate: "", price: "", quantity: "" };

export default function BatchManager({ productId, onClose }) {
  const [product, setProduct] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  async function load() {
    try {
      setProduct(await api(`/api/products/${productId}`));
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    load();
  }, [productId]);

  function cancel() {
    setForm(EMPTY);
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const base = `/api/products/${productId}/batches`;
    try {
      await api(editingId ? `${base}/${editingId}` : base, {
        method: editingId ? "PUT" : "POST",
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          quantity: Number(form.quantity),
        }),
      });
      cancel();
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  function edit(batch) {
    const { id, ...fields } = batch;
    setForm(fields);
    setEditingId(id);
  }

  async function remove(batch) {
    if (!window.confirm(`¿Eliminar el lote ${batch.lotNumber}?`)) return;
    setError("");
    try {
      await api(`/api/products/${productId}/batches/${batch.id}`, {
        method: "DELETE",
      });
      cancel();
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  // Actualiza un solo campo del formulario
  const change = (field) => (e) =>
    setForm({ ...form, [field]: e.target.value });

  if (!product) return <p>{error || "Cargando lotes..."}</p>;

  return (
    <section>
      <h2>Lotes de {product.name}</h2>
      <button onClick={onClose}>Cerrar</button>

      <form onSubmit={handleSubmit}>
        <label>
          Número de lote
          <input
            value={form.lotNumber}
            onChange={change("lotNumber")}
            maxLength={50}
            required
          />
        </label>
        <label>
          Fecha de ingreso
          <input
            type="date"
            value={form.entryDate}
            onChange={change("entryDate")}
            required
          />
        </label>
        <label>
          Precio
          <input
            type="number"
            step="0.01"
            min="0.01"
            value={form.price}
            onChange={change("price")}
            required
          />
        </label>
        <label>
          Cantidad
          <input
            type="number"
            min="0"
            value={form.quantity}
            onChange={change("quantity")}
            required
          />
        </label>
        <button>{editingId ? "Guardar lote" : "Agregar lote"}</button>
        {editingId && (
          <button type="button" onClick={cancel}>
            Cancelar
          </button>
        )}
      </form>

      {error && <p role="alert">{error}</p>}

      <table>
        <thead>
          <tr>
            <th>Lote</th>
            <th>Ingreso</th>
            <th>Precio</th>
            <th>Cantidad</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {product.batches.map((batch) => (
            <tr key={batch.id}>
              <td>{batch.lotNumber}</td>
              <td>{batch.entryDate}</td>
              <td>${batch.price.toFixed(2)}</td>
              <td>{batch.quantity}</td>
              <td>
                <button onClick={() => edit(batch)}>Editar</button>
                <button onClick={() => remove(batch)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
