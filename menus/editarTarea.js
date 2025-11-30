// Importa la librería readline-sync para interactuar con el usuario en la consola.
// Permite hacer preguntas y recibir respuestas de manera sencilla.
const readline = require("readline-sync");

/**
 * Permite editar una tarea existente.
 * - Muestra los valores actuales de la tarea.
 * - Pregunta al usuario si quiere cambiarlos.
 * - Si el usuario deja vacío, se conserva el valor actual.
 * - Si el usuario ingresa solo espacios en la descripción, se borra (queda cadena vacía).
 * - Actualiza la fecha de última edición.
 * @param {Object} tarea - Objeto de tipo Tarea que se quiere modificar.
 */
function editarTarea(tarea) {
  console.log("\n--- EDITAR TAREA ---");

  // 1. Pregunta el nuevo título.
  // Si el usuario no escribe nada, se conserva el título actual.
  const nuevoTitulo = readline.question(`Título (${tarea.titulo}): `) || tarea.titulo;

  // 2. Pregunta la nueva descripción.
  // Si el usuario deja vacío → conserva la descripción actual.
  // Si el usuario ingresa solo espacios → se borra (cadena vacía).
  let nuevaDescripcion = readline.question(`Descripción (${tarea.descripcion || "Sin datos"}): `);
  if (nuevaDescripcion === "") {
    nuevaDescripcion = tarea.descripcion;
  } else if (nuevaDescripcion.trim() === "") {
    nuevaDescripcion = "";
  }

  // 3. Pregunta el nuevo estado.
  // Si el usuario no escribe nada, se conserva el estado actual.
  const nuevoEstado = readline.question(
    `Estado [${tarea.estado}] (Pendiente/En curso/Terminada/Cancelada): `
  ) || tarea.estado;

  // 4. Pregunta la nueva dificultad.
  // Si el usuario deja vacío, se conserva la dificultad actual.
  // Si escribe un número, se convierte a entero.
  const entradaDificultad = readline.question(
    `Dificultad [${tarea.dificultad}] (1=Fácil, 2=Medio, 3=Difícil): `
  );
  const nuevaDificultad = entradaDificultad === "" ? tarea.dificultad : parseInt(entradaDificultad);

  // 5. Pregunta la nueva fecha de vencimiento.
  // Si el usuario deja vacío → conserva la fecha actual.
  // Si ingresa solo espacios → se borra (null).
  // Si ingresa una fecha válida en formato ISO → se convierte a Date.
  const entradaVencimiento = readline.question(
    `Fecha de vencimiento (${tarea.vencimiento ? tarea.vencimiento.toISOString() : "Sin datos"}) (ISO o vacío): `
  );
  const nuevoVencimiento = entradaVencimiento === ""
    ? tarea.vencimiento
    : (entradaVencimiento.trim() === "" ? null : new Date(entradaVencimiento));

  // 6. Actualiza los campos de la tarea con los nuevos valores.
  tarea.titulo = nuevoTitulo;
  tarea.descripcion = nuevaDescripcion;
  tarea.estado = nuevoEstado;
  tarea.dificultad = nuevaDificultad;
  tarea.vencimiento = nuevoVencimiento;

  // 7. Actualiza la fecha de última edición a la fecha actual.
  tarea.ultimaEdicion = new Date();

  // 8. Confirma al usuario que la tarea fue actualizada correctamente.
  console.log(" Tarea actualizada correctamente.");
}

// Exporta la función para que pueda ser utilizada en otros menús o en index.js.
module.exports = { editarTarea };