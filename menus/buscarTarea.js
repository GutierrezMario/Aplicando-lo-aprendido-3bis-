// Importa la librería readline-sync para interactuar con el usuario en la consola.
// Permite hacer preguntas y recibir respuestas de manera sencilla.
const readline = require("readline-sync");

// Importa la función obtenerTareas desde datos/tareasDatos.js.
// Esta función devuelve el arreglo actual de tareas en memoria.
const { obtenerTareas } = require("../datos/tareasDatos");

// Importa la función detallesTarea desde menus/detallesTarea.js.
// Se usa para mostrar información completa de una tarea seleccionada.
const { detallesTarea } = require("./detallesTarea");


/**
 * Muestra el menú de búsqueda de tareas.
 * - Pide al usuario una palabra clave.
 * - Filtra las tareas cuyo título contenga esa palabra (sin importar mayúsculas/minúsculas).
 * - Muestra los resultados encontrados.
 * - Permite seleccionar una tarea para ver sus detalles.
 */
function buscarTarea() {
  console.log("\n--- BUSCAR TAREA ---");

  // 1. Solicita al usuario la palabra clave para buscar.
  const clave = readline.question("Ingrese palabra clave: ");

  // 2. Obtiene todas las tareas en memoria.
  const tareas = obtenerTareas();

  // 3. Filtra las tareas cuyo título contenga la palabra clave (comparación en minúsculas).
  const resultados = tareas.filter(t => t.titulo.toLowerCase().includes(clave.toLowerCase()));

  // 4. Si no se encontraron resultados, muestra mensaje y termina.
  if (resultados.length === 0) {
    console.log(" No se encontraron tareas.");
    return;
  }

  // 5. Muestra la lista de resultados numerados.
  resultados.forEach((t, i) => {
    console.log(`${i + 1}. ${t.toString()}`);
  });

  // 6. Opción para volver al menú anterior.
  console.log("0. Volver");

  // 7. Solicita al usuario que seleccione una tarea de la lista.
  let opcion = readline.question("Seleccione una tarea para ver detalles: ");

  // 8. Verifica que la opción ingresada sea un número.
  if (!isNaN(opcion)) {
    opcion = parseInt(opcion);

    // Si el usuario elige 0, vuelve al menú anterior.
    if (opcion === 0) return;

    // Si el número corresponde a una tarea válida, muestra sus detalles.
    if (opcion >= 1 && opcion <= resultados.length) {
      detallesTarea(resultados[opcion - 1]);
    } else {
      // Si el número no corresponde a ninguna tarea, muestra error.
      console.log(" Opción inválida.");
    }
  }
}

// Exporta la función para que pueda ser utilizada en otros menús o en index.js.
module.exports = { buscarTarea };