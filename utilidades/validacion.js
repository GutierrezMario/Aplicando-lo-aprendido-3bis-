// Lista de estados válidos en el archivo JSON.
// Se mantienen en inglés porque forman parte del formato persistido.
const ESTADOS_JSON_VALIDOS = ["PENDING", "IN-PROGRESS", "FINISHED", "CANCELED"];

// Mapeo de estados desde la interfaz (español) hacia el formato JSON (inglés).
// Se usa al guardar las tareas en el archivo.
const ESTADO_UI_A_JSON = {
  "Pendiente": "PENDING",
  "En curso": "IN-PROGRESS",
  "Terminada": "FINISHED",
  "Cancelada": "CANCELED"
};

// Mapeo de estados desde el JSON (inglés) hacia la interfaz (español).
// Se usa al cargar las tareas desde el archivo.
const ESTADO_JSON_A_UI = {
  "PENDING": "Pendiente",
  "IN-PROGRESS": "En curso",
  "FINISHED": "Terminada",
  "CANCELED": "Cancelada"
};

/*
  Verifica si una cadena representa una fecha válida.
  - Si la cadena es null → se considera válida (sin fecha).
  - Si la cadena puede convertirse a Date → válida.
  - Si no, devuelve false.
 */
function esFechaValida(cadena) {
  if (cadena === null) return true;
  const fecha = new Date(cadena);
  return !isNaN(fecha.getTime());
}

/*
  Valida que un objeto JSON cumpla con la estructura mínima de una tarea.
  - Debe ser un objeto.
  - Debe tener título como string.
  - Debe tener fecha de creación válida.
  - Estado debe estar dentro de los valores permitidos (en inglés).
  - Dificultad debe ser 1, 2 o 3.
  @param {Object} tarea - Objeto JSON de tarea.
  @returns {Object} - { valida: true/false }
 */
function validarTareaJSON(tarea) {
  if (!tarea || typeof tarea !== "object") return { valida: false };
  if (!tarea.titulo || typeof tarea.titulo !== "string") return { valida: false };
  if (!tarea.creacion || !esFechaValida(tarea.creacion)) return { valida: false };
  if (!ESTADOS_JSON_VALIDOS.includes(tarea.estado)) return { valida: false };
  if (![1, 2, 3].includes(tarea.dificultad)) return { valida: false };
  return { valida: true };
}

/**
  Convierte una tarea desde el formato JSON (persistencia) al formato interno (UI).
  - Estado pasa a español.
  - Fechas se convierten a objetos Date.
  - Descripción null → cadena vacía.
  @param {Object} tareaJSON - Objeto JSON de tarea.
  @returns {Object} - Objeto interno con datos listos para usar en la aplicación.
 */
function jsonAInterno(tareaJSON) {
  return {
    titulo: tareaJSON.titulo,
    descripcion: tareaJSON.descripcion ?? "",
    estado: ESTADO_JSON_A_UI[tareaJSON.estado],
    dificultad: tareaJSON.dificultad,
    creacion: new Date(tareaJSON.creacion),
    vencimiento: tareaJSON.vencimiento ? new Date(tareaJSON.vencimiento) : null,
    ultimaEdicion: tareaJSON.ultimaEdicion ? new Date(tareaJSON.ultimaEdicion) : null
  };
}

/*
  Convierte una tarea desde el formato interno (UI) al formato JSON (persistencia).
 - Estado pasa a inglés.
 - Fechas se serializan en formato ISO.
 - Descripción vacía → null (para diferenciar “sin datos”).
 @param {Object} tarea - Objeto interno de tarea.
 @returns {Object} - Objeto JSON listo para guardar en archivo.
 */
function internoAJson(tarea) {
  return {
    titulo: tarea.titulo,
    descripcion: tarea.descripcion && tarea.descripcion.trim() !== "" ? tarea.descripcion : null,
    estado: ESTADO_UI_A_JSON[tarea.estado],
    creacion: tarea.creacion.toISOString(),
    ultimaEdicion: tarea.ultimaEdicion ? tarea.ultimaEdicion.toISOString() : null,
    vencimiento: tarea.vencimiento ? tarea.vencimiento.toISOString() : null,
    dificultad: tarea.dificultad
  };
}

// Exporta las funciones para que puedan ser utilizadas en otros módulos.
module.exports = { validarTareaJSON, jsonAInterno, internoAJson };