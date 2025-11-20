// index.js
// --- Menú principal con switch ---

import readlineSync from "readline-sync";
import { tareas, add, toggle, remove, filterBy, mostrarTabla } from "./data.js";
import { mostrarResumen } from "./functions.js";

let lista = [...tareas];
let opcion = "";

do {
  console.log("\n===== 📋 GESTOR DE TAREAS =====");
  console.log("1. Agregar tarea");
  console.log("2. Marcar tarea como hecha/no hecha");
  console.log("3. Eliminar tarea");
  console.log("4. Mostrar todas las tareas");
  console.log("5. Mostrar solo hechas");
  console.log("6. Mostrar solo pendientes");
  console.log("7. Ver estadísticas");
  console.log("0. Salir");

  opcion = readlineSync.question("Elige una opción: ");

  switch (opcion) {
    case "1":
      const titulo = readlineSync.question("Título de la nueva tarea: ");
      lista = add(lista, titulo);
      mostrarTabla(lista);
      break;

    case "2":
      mostrarTabla(lista);
      const i1 = readlineSync.questionInt("Número de tarea a cambiar: ") - 1;
      if (lista[i1]) lista = toggle(lista, lista[i1].id);
      mostrarTabla(lista);
      break;

    case "3":
      mostrarTabla(lista);
      const i2 = readlineSync.questionInt("Número de tarea a eliminar: ") - 1;
      if (lista[i2]) lista = remove(lista, lista[i2].id);
      mostrarTabla(lista);
      break;

    case "4":
      mostrarTabla(lista);
      break;

    case "5":
      mostrarTabla(filterBy(lista, "done"));
      break;

    case "6":
      mostrarTabla(filterBy(lista, "todo"));
      break;

    case "7":
      mostrarResumen(lista);
      break;

    case "0":
      console.log("👋 Saliendo...");
      break;

    default:
      console.log("⚠️ Opción no válida.");
  }
} while (opcion !== "0");
