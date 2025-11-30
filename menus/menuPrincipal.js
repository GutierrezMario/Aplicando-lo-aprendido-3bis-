// Importa la librería readline-sync para interactuar con el usuario en la consola.
// Permite mostrar un menú y recibir la opción elegida.
const readline = require("readline-sync");

// Importa los submenús y funciones necesarias para las distintas opciones del menú principal.
const { menuTareas } = require("./menuTareas"); // Menú para ver tareas (todas, pendientes, en curso, terminadas).
const { buscarTarea } = require("./buscarTarea"); // Menú para buscar tareas por palabra clave.
const { agregarTarea } = require("./agregarTarea"); // Menú para agregar una nueva tarea.
const { guardarTareasEnArchivo } = require("../almacenamiento/almacenamientoJSON"); // Función para guardar tareas en tareas.json.
const { obtenerTareas } = require("../datos/tareasDatos"); // Función para obtener las tareas en memoria.

/*
  Muestra el menú principal de la aplicación.
 - Permite ver, buscar, agregar y guardar tareas.
 - Se repite hasta que el usuario elige salir.
 */
async function menuPrincipal() {
  let opcion;
  do {
    // 1. Muestra las opciones disponibles en el menú principal.
    console.log("\n--- MENÚ PRINCIPAL ---");
    console.log("1. Ver mis tareas");
    console.log("2. Buscar una tarea");
    console.log("3. Agregar una tarea");
    console.log("9. Guardar cambios");
    console.log("0. Salir");

    // 2. Pregunta al usuario qué opción quiere ejecutar.
    opcion = readline.question("Seleccione una opción: ");

    // 3. Ejecuta la acción correspondiente según la opción elegida.
    switch (opcion) {
      case "1":
        // Abre el menú de tareas (ver todas, pendientes, en curso, terminadas).
        menuTareas();
        break;
      case "2":
        // Abre el menú de búsqueda de tareas por palabra clave.
        buscarTarea();
        break;
      case "3":
        // Abre el menú para agregar una nueva tarea.
        agregarTarea();
        break;
      case "9":
        // Guarda las tareas actuales en el archivo tareas.json.
        await guardarTareasEnArchivo(obtenerTareas());
        break;
      case "0":
        // Sale del programa.
        console.log("Saliendo...");
        break;
      default:
        // Si la opción no es válida, muestra un mensaje de error.
        console.log(" Opción inválida.");
    }
  } while (opcion !== "0"); // 4. Repite el menú hasta que el usuario elija salir.
}

// Exporta la función para que pueda ser utilizada en index.js.
module.exports = { menuPrincipal };