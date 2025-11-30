// Importa la librería readline-sync para interactuar con el usuario en la consola.
// Permite mostrar un menú y recibir la opción elegida.
const readline = require("readline-sync");

// Importa la función listaTareas desde menus/listaTareas.js.
// Se usa para mostrar las tareas filtradas según el estado elegido.
const { listaTareas } = require("./listaTareas");


/**
  Muestra el menú de tareas.
 - Permite ver todas las tareas o filtrarlas por estado (Pendientes, En curso, Terminadas).
 - Llama a listaTareas con el filtro correspondiente.
 - Se repite hasta que el usuario elige "Volver".
 */
function menuTareas() {
  let opcion;
  do {
    // 1. Muestra las opciones disponibles en el menú de tareas.
    console.log("\n--- MENÚ VER TAREAS ---");
    console.log("1. Todas");
    console.log("2. Pendientes");
    console.log("3. En curso");
    console.log("4. Terminadas");
    console.log("0. Volver");

    // 2. Pregunta al usuario qué opción quiere ejecutar.
    opcion = readline.question("Seleccione una opción: ");

    // 3. Ejecuta la acción correspondiente según la opción elegida.
    switch (opcion) {
      case "1":
        // Muestra todas las tareas.
        listaTareas("Todas");
        break;
      case "2":
        // Muestra solo las tareas pendientes.
        listaTareas("Pendiente");
        break;
      case "3":
        // Muestra solo las tareas en curso.
        listaTareas("En curso");
        break;
      case "4":
        // Muestra solo las tareas terminadas.
        listaTareas("Terminada");
        break;
      case "0":
        // Vuelve al menú anterior (sale del bucle).
        break;
      default:
        // Si la opción no es válida, muestra un mensaje de error.
        console.log(" Opción inválida.");
    }
  } while (opcion !== "0"); // 4. Repite el menú hasta que el usuario elija "Volver".
}

// Exporta la función para que pueda ser utilizada en el menú principal.
module.exports = { menuTareas };