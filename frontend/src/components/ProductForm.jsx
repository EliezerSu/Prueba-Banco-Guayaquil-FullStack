export default function ProductForm({
  form,
  setForm,
  isEditing,
  onSubmit,
  onCancel,
}) {
  return (
    <form onSubmit={onSubmit}>
      <h2>{isEditing ? "Editar producto" : "Nuevo producto"}</h2>

      <label>
        Nombre
        <input
          value={form.name}
          maxLength={100}
          required
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </label>

      <label>
        Descripción
        <input
          value={form.description}
          maxLength={500}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </label>

      <button>{isEditing ? "Guardar cambios" : "Crear"}</button>
      {isEditing && (
        <button type="button" onClick={onCancel}>
          Cancelar
        </button>
      )}
    </form>
  );
}
