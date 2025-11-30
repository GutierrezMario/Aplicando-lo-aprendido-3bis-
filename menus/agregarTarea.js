// Importa la librería readline-sync para poder interactuar con el usuario en la consola.
// Permite hacer preguntas y recibir respuestas de manera sencilla.
const readline = require("readline-sync");

// Importa la clase Tarea, que define la estructura y comportamiento de una tarea.
const Tarea = require("../modelos/Tarea");

// Importa la función agregarTarea desde datos/tareasDatos.js.
// Esta función se encarga de añadir la nueva tarea al arreglo en memoria.
const { agregarTarea } = require("../datos/tareasDatos");


/**
 * Muestra el menú para agregar una nueva tarea.
 * - Pide al usuario los datos necesarios (título, descripción, dificultad, vencimiento).
 * - Valida los campos obligatorios.
 * - Crea una instancia de Tarea con los datos ingresados.
 * - Agrega la tarea al arreglo en memoria.
 */
function agregarTareaMenu() {
  console.log("\n--- AGREGAR TAREA ---");

  // 1. Solicita el título de la tarea (obligatorio).
  let titulo = readline.question("Título (obligatorio): ");
  if (!titulo || titulo.trim() === "") {
    console.log(" El título es obligatorio.");
    return; // Si no hay título válido, se cancela la creación.
  }

  // 2. Solicita la descripción (opcional).
  // Si el usuario deja vacío → conserva sin datos.
  // Si el usuario ingresa solo espacios → se guarda como cadena vacía.
  let descripcion = readline.question("Descripción (opcional, vacío conserva sin datos, espacio borra): ");
  if (descripcion.trim() === "") descripcion = "";

  // 3. Solicita la dificultad (1=Fácil, 2=Medio, 3=Difícil).
  // Si no se ingresa nada → por defecto 1.
  const entradaDificultad = readline.question("Dificultad (1=Fácil, 2=Medio, 3=Difícil, por defecto 1): ");
  let dificultad = entradaDificultad ? parseInt(entradaDificultad) : 1;
  // Si el valor ingresado no es válido, se fuerza a 1.
  if (![1, 2, 3].includes(dificultad)) dificultad = 1;

  // 4. Solicita la fecha de vencimiento (opcional, en formato ISO).
  // Si no se ingresa nada → se guarda como null.
  const entradaVencimiento = readline.question("Fecha de vencimiento (ISO, opcional): ");
  const vencimiento = entradaVencimiento ? new Date(entradaVencimiento) : null;

  // 5. Crea una nueva instancia de Tarea con los datos ingresados.
  // Estado inicial siempre es "Pendiente".
  const tarea = new Tarea({
    titulo,
    descripcion,
    estado: "Pendiente",
    dificultad,
    vencimiento
  });

  // 6. Agrega la tarea al arreglo en memoria usando la función importar de tareasDatos.js.
  agregarTarea(tarea);

  // 7. Confirma al usuario que la tarea fue agregada correctamente.
  console.log(" Tarea agregada correctamente.");
}

// Exporta la función para que pueda ser utilizada en otros menús o en index.js.
// Se exporta con el nombre agregarTarea, pero internamente apunta a agregarTareaMenu.
module.exports = { agregarTarea: agregarTareaMenu };