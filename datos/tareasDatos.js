let tareas = [];

function establecerTareas(nuevasTareas) {
  tareas = nuevasTareas;
}

function obtenerTareas() {
  return tareas;
}

function agregarTarea(tarea) {
  tareas.push(tarea);
}

module.exports = { establecerTareas, obtenerTareas, agregarTarea };