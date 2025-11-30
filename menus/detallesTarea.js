// Importa la librería readline-sync para interactuar con el usuario en la consola.
// Permite mostrar un menú y recibir la opción elegida.
const readline = require("readline-sync");

// Importa la función editarTarea desde menus/editarTarea.js.
// Se usa cuando el usuario decide modificar una tarea existente.
const { editarTarea } = require("./editarTarea");

/**
 * Función auxiliar para mostrar una fecha en formato ISO.
 * - Si el valor es un objeto Date válido → devuelve la fecha en formato ISO.
 * - Si no es una fecha → devuelve "Sin datos".
 */
function formatearFecha(d) {
  return d instanceof Date ? d.toISOString() : "Sin datos";
}

/**
 * Muestra en consola los detalles completos de una tarea.
 * - Imprime título, descripción, estado, dificultad, fechas de creación, vencimiento y última edición.
 * - Ofrece opciones para editar la tarea o volver al menú anterior.
 * @param {Object} tarea - Objeto de tipo Tarea que se quiere mostrar.
 */
function detallesTarea(tarea) {
  console.log("\n--- DETALLES DE TAREA ---");

  // Muestra el título de la tarea.
  console.log(`Título: ${tarea.titulo}`);

  // Muestra la descripción si existe, o "Sin datos" si está vacía.
  console.log(`Descripción: ${tarea.descripcion && tarea.descripcion.trim() !== "" ? tarea.descripcion : "Sin datos"}`);

  // Muestra el estado actual de la tarea (Pendiente, En curso, etc.).
  console.log(`Estado: ${tarea.estado}`);

  // Muestra la dificultad usando el método mostrarDificultad() de la clase Tarea.
  console.log(`Dificultad: ${tarea.mostrarDificultad()}`);

  // Muestra la fecha de creación formateada.
  console.log(`Fecha de creación: ${formatearFecha(tarea.creacion)}`);

  // Muestra la fecha de vencimiento si existe, o "Sin datos" si no tiene.
  console.log(`Vencimiento: ${tarea.vencimiento ? tarea.vencimiento.toISOString() : "Sin datos"}`);

  // Muestra la última edición si existe, o "Nunca" si nunca fue editada.
  console.log(`Última edición: ${tarea.ultimaEdicion ? tarea.ultimaEdicion.toISOString() : "Nunca"}`);

  // Opciones disponibles para el usuario.
  console.log("\nOpciones:");
  console.log("E. Editar tarea");
  console.log("0. Volver");

  // Pregunta al usuario qué opción quiere ejecutar.
  const opcion = readline.question("Seleccione una opción: ");

  // Si elige "E" (en mayúscula o minúscula), se llama a la función editarTarea.
  if (opcion.toUpperCase() === "E") {
    editarTarea(tarea);
  }
}

// Exporta la función para que pueda ser utilizada en otros menús o en index.js.
module.exports = { detallesTarea };