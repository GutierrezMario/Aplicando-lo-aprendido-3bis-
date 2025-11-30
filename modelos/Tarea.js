// Definición de la clase Tarea.
// Representa una tarea con sus propiedades y métodos asociados.
class Tarea {
  /**
    Constructor de la clase Tarea.
    Recibe un objeto con los datos de la tarea y los asigna a las propiedades.
    @param {Object} param0 - Objeto con los datos de la tarea.
    @param {string} param0.titulo - Título de la tarea (obligatorio).
    @param {string} [param0.descripcion=""] - Descripción de la tarea (opcional).
    @param {string} [param0.estado="Pendiente"] - Estado de la tarea (Pendiente, En curso, Terminada, Cancelada).
    @param {number} [param0.dificultad=1] - Nivel de dificultad (1=Fácil, 2=Medio, 3=Difícil).
    @param {Date|string} [param0.creacion=new Date()] - Fecha de creación (Date o cadena ISO).
    @param {Date|string|null} [param0.vencimiento=null] - Fecha de vencimiento (Date, cadena ISO o null).
    @param {Date|string|null} [param0.ultimaEdicion=null] - Fecha de última edición (Date, cadena ISO o null).
   */
  constructor({
    titulo,
    descripcion = "",
    estado = "Pendiente",
    dificultad = 1,
    creacion = new Date(),
    vencimiento = null,
    ultimaEdicion = null
  }) {
    // Asigna el título de la tarea.
    this.titulo = titulo;

    // Asigna la descripción (por defecto cadena vacía).
    this.descripcion = descripcion;

    // Asigna el estado (por defecto "Pendiente").
    this.estado = estado;

    // Asigna la dificultad (por defecto 1).
    this.dificultad = dificultad;

    // Convierte la fecha de creación a objeto Date si viene como cadena.
    this.creacion = creacion instanceof Date ? creacion : new Date(creacion);

    // Convierte la fecha de vencimiento a objeto Date si existe, o null si no tiene.
    this.vencimiento = vencimiento ? new Date(vencimiento) : null;

    // Convierte la fecha de última edición a objeto Date si existe, o null si no tiene.
    this.ultimaEdicion = ultimaEdicion ? new Date(ultimaEdicion) : null;
  }

  /**
     Devuelve un texto representando la dificultad con estrellas.
    1 → ⭐☆☆ (Fácil)
    2 → ⭐⭐☆ (Medio)
    3 → ⭐⭐⭐ (Difícil)
    Otro → "Sin datos"
   */
  mostrarDificultad() {
    switch (this.dificultad) {
      case 1: return "⭐☆☆ (Fácil)";
      case 2: return "⭐⭐☆ (Medio)";
      case 3: return "⭐⭐⭐ (Difícil)";
      default: return "Sin datos";
    }
  }

  /**
    Devuelve una representación en texto de la tarea.
    Incluye título, estado y dificultad.
    Se usa para mostrar la tarea en listados.
   */
  toString() {
    return `${this.titulo} - Estado: ${this.estado} - Dificultad: ${this.mostrarDificultad()}`;
  }
}

// Exporta la clase para que pueda ser utilizada en otros archivos.
module.exports = Tarea;