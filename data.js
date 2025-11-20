// data.js
// --- Datos iniciales y funciones principales del gestor ---

export function generarId() {
  return Math.random().toString(36).substr(2, 9);
}

// 📋 Lista inicial
export let tareas = [
  { id: generarId(), titulo: "Estudiar JavaScript", hecho: false },
  { id: generarId(), titulo: "Hacer ejercicio", hecho: true },
  { id: generarId(), titulo: "Leer un libro", hecho: false },
  { id: generarId(), titulo: "Preparar la cena", hecho: true },
];

// ➕ Agregar tarea
export function add(list, titulo) {
  const nueva = { id: generarId(), titulo, hecho: false };
  return [...list, nueva];
}

// 🔄 Cambiar estado (hecho/no hecho)
export function toggle(list, id) {
  return list.map(t => (t.id === id ? { ...t, hecho: !t.hecho } : t));
}

// 🗑️ Eliminar tarea
export function remove(list, id) {
  return list.filter(t => t.id !== id);
}

// 🔍 Filtrar tareas
export function filterBy(list, estado) {
  if (estado === "done") return list.filter(t => t.hecho);
  if (estado === "todo") return list.filter(t => !t.hecho);
  return list;
}

// 📊 Mostrar tareas en tabla
export function mostrarTabla(list) {
  console.table(
    list.map((t, i) => ({
      Nº: i + 1,
      ID: t.id,
      Título: t.titulo,
      Hecho: t.hecho,
    }))
  );
}
