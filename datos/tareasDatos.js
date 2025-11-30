// Variable global (privada dentro de este módulo) que guarda todas las tareas en memoria.
// Se inicializa como un arreglo vacío y se va llenando a medida que se cargan o agregan tareas.
let tareas = [];

/**
 * Reemplaza el arreglo actual de tareas por uno nuevo.
 * Se usa al inicio del programa, cuando se cargan las tareas desde tareas.json.
 * @param {Array} nuevasTareas - Arreglo de tareas que se quiere establecer en memoria.
 */
function establecerTareas(nuevasTareas) {
  tareas = nuevasTareas;
}

/**
 * Devuelve el arreglo actual de tareas en memoria.
 * Se usa en los menús para listar, buscar o mostrar detalles.
 * @returns {Array} - Arreglo de tareas.
 */
function obtenerTareas() {
  return tareas;
}

/**
 * Agrega una nueva tarea al arreglo en memoria.
 * Se usa cuando el usuario crea una tarea desde el menú "Agregar".
 * @param {Object} tarea - Objeto de tipo Tarea que se quiere añadir.
 */
function agregarTarea(tarea) {
  tareas.push(tarea);
}

// Exporta las funciones para que puedan ser utilizadas en otros archivos.
// Por ejemplo, index.js las usa para inicializar y acceder a las tareas.
module.exports = { establecerTareas, obtenerTareas, agregarTarea };