// Importa la librería readline-sync para interactuar con el usuario en la consola.
// Permite mostrar un menú y recibir la opción elegida.
const readline = require("readline-sync");

// Importa la función obtenerTareas desde datos/tareasDatos.js.
// Se usa para traer todas las tareas que están en memoria.
const { obtenerTareas } = require("../datos/tareasDatos");

// Importa la función detallesTarea desde menus/detallesTarea.js.
// Se usa para mostrar información completa de una tarea seleccionada.
const { detallesTarea } = require("./detallesTarea");


/**
 * Muestra un listado de tareas filtradas por estado.
 * - Permite ordenar las tareas por título, vencimiento o fecha de creación.
 * - Muestra las tareas numeradas.
 * - Permite seleccionar una tarea para ver sus detalles.
 * @param {string} filtroEstado - Estado por el cual se filtran las tareas ("Todas", "Pendiente", "En curso", "Terminada").
 */
function listaTareas(filtroEstado) {
  console.log("\n--- LISTADO DE TAREAS ---");

  // 1. Obtiene todas las tareas en memoria.
  const tareas = obtenerTareas();

  // 2. Filtra las tareas según el estado elegido.
  let filtradas = [];
  if (filtroEstado === "Todas") {
    filtradas = tareas;
  } else {
    filtradas = tareas.filter(t => t.estado === filtroEstado);
  }

  // 3. Si no hay tareas que mostrar, se informa y se termina.
  if (filtradas.length === 0) {
    console.log(" No hay tareas para mostrar.");
    return;
  }

  // 4. Muestra las opciones de ordenamiento disponibles.
  console.log("\nOpciones de ordenamiento:");
  console.log("1. Alfabético por título");
  console.log("2. Por fecha de vencimiento ascendente");
  console.log("3. Por fecha de creación ascendente");
  console.log("0. Sin orden");

  // 5. Pregunta al usuario cómo quiere ordenar las tareas.
  const opcionOrden = readline.question("Seleccione opción de orden: ");

  // 6. Aplica el ordenamiento según la opción elegida.
  switch (opcionOrden) {
    case "1":
      // Ordena alfabéticamente por título.
      filtradas.sort((a, b) => a.titulo.localeCompare(b.titulo));
      break;
    case "2":
      // Ordena por fecha de vencimiento (las más próximas primero).
      filtradas.sort((a, b) => {
        if (!a.vencimiento && !b.vencimiento) return 0;
        if (!a.vencimiento) return 1;   // Si A no tiene vencimiento, va después.
        if (!b.vencimiento) return -1;  // Si B no tiene vencimiento, va después.
        return a.vencimiento - b.vencimiento;
      });
      break;
    case "3":
      // Ordena por fecha de creación (las más antiguas primero).
      filtradas.sort((a, b) => a.creacion - b.creacion);
      break;
    case "0":
      // Sin orden, se muestran tal cual están.
      break;
    default:
      // Si la opción no es válida, se informa y se muestran sin orden.
      console.log(" Opción inválida, se mostrará sin orden.");
  }

  // 7. Muestra la lista de tareas numeradas.
  filtradas.forEach((tarea, i) => {
    console.log(`${i + 1}. ${tarea.toString()}`);
  });

  // 8. Opción para volver al menú anterior.
  console.log("0. Volver");

  // 9. Pregunta al usuario si quiere ver detalles de alguna tarea.
  let opcion = readline.question("Seleccione una tarea para ver detalles: ");

  // 10. Verifica que la opción sea un número.
  if (!isNaN(opcion)) {
    opcion = parseInt(opcion);

    // Si elige 0, vuelve al menú anterior.
    if (opcion === 0) return;

    // Si el número corresponde a una tarea válida, muestra sus detalles.
    if (opcion >= 1 && opcion <= filtradas.length) {
      detallesTarea(filtradas[opcion - 1]);
    } else {
      // Si el número no corresponde a ninguna tarea, muestra error.
      console.log(" Opción inválida.");
    }
  }
}

// Exporta la función para que pueda ser utilizada en otros menús o en index.js.
module.exports = { listaTareas };