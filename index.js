// Importa las funciones para cargar y guardar tareas desde/ hacia el archivo tareas.json.
const { cargarTareasDesdeArchivo, guardarTareasEnArchivo } = require("./almacenamiento/almacenamientoJSON");

// Importa las funciones para manejar las tareas en memoria.
// - establecerTareas: inicializa el arreglo de tareas en memoria.
// - obtenerTareas: devuelve el arreglo actual de tareas.
const { establecerTareas, obtenerTareas } = require("./datos/tareasDatos");

// Importa el menú principal de la aplicación.
// Este menú permite al usuario ver, buscar, agregar y guardar tareas.
const { menuPrincipal } = require("./menus/menuPrincipal");


// Función autoejecutable asincrónica que inicia la aplicación.
// Se define y ejecuta inmediatamente con (async function iniciar() { ... })();
(async function iniciar() {
  // 1. Carga las tareas desde el archivo tareas.json.
  // Si el archivo no existe o está vacío, devuelve un arreglo vacío.
  const cargadas = await cargarTareasDesdeArchivo();

  // 2. Establece las tareas cargadas en memoria para que el resto de la aplicación las use.
  establecerTareas(cargadas);

  // 3. Muestra en consola cuántas tareas hay actualmente en memoria.
  console.log(`\nTotal de tareas en memoria: ${obtenerTareas().length}`);

  // 4. Ejecuta el menú principal.
  // El usuario podrá ver, buscar, agregar y guardar tareas desde aquí.
  await menuPrincipal();

  // 5. Al salir del menú principal, guarda las tareas actuales en el archivo tareas.json.
  await guardarTareasEnArchivo(obtenerTareas());
})();