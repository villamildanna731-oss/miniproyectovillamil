// functions.js
// --- Funciones de apoyo o estadísticas ---

export function contarTareas(list) {
  const total = list.length;
  const hechas = list.filter(t => t.hecho).length;
  const pendientes = total - hechas;
  const progreso = total ? ((hechas / total) * 100).toFixed(1) + "%" : "0%";

  return { total, hechas, pendientes, progreso };
}

export function mostrarResumen(list) {
  const stats = contarTareas(list);
  console.log("\n📊 ESTADÍSTICAS");
  console.log(`Total tareas: ${stats.total}`);
  console.log(`Hechas: ${stats.hechas}`);
  console.log(`Pendientes: ${stats.pendientes}`);
  console.log(`Progreso: ${stats.progreso}`);
}

