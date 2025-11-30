// Importa el módulo 'fs' de Node.js en su versión con promesas.
// Esto permite leer y escribir archivos de manera asíncrona usando async/await.
const fs = require("fs/promises");

// Importa el módulo 'path' de Node.js.
// Sirve para construir rutas de archivos de forma segura y compatible con cualquier sistema operativo.
const path = require("path");

// Importa la clase Tarea que definiste en modelos/Tarea.js.
// Se usa para crear instancias de tareas con sus métodos y propiedades.
const Tarea = require("../modelos/Tarea");

// Importa funciones de validación y conversión desde utilidades/validacion.js.
// - validarTareaJSON: revisa que el objeto JSON tenga los campos correctos.
// - jsonAInterno: convierte del formato JSON (estado en inglés, fechas ISO) al formato interno (estado en español, fechas como Date).
// - internoAJson: hace la conversión inversa (interno → JSON).
const { validarTareaJSON, jsonAInterno, internoAJson } = require("../utilidades/validacion");

// Define la ruta absoluta al archivo tareas.json.
// __dirname es la carpeta actual (almacenamiento/), y con ".." sube un nivel hasta la raíz del proyecto.
const RUTA_ARCHIVO = path.join(__dirname, "..", "tareas.json");


// -----------------------------
// FUNCIÓN: cargarTareasDesdeArchivo
// -----------------------------
async function cargarTareasDesdeArchivo() {
  try {
    // 1. Lee el contenido del archivo tareas.json como texto (UTF-8).
    const contenido = await fs.readFile(RUTA_ARCHIVO, "utf-8");

    // 2. Convierte el texto leído en un objeto JavaScript usando JSON.parse.
    const datos = JSON.parse(contenido);

    // 3. Verifica que el contenido sea un arreglo de tareas.
    if (!Array.isArray(datos)) {
      console.warn(" El archivo no contiene un arreglo de tareas.");
      return []; // Devuelve lista vacía si no es un arreglo.
    }

    // 4. Prepara un arreglo para acumular las tareas válidas y un contador de inválidas.
    const tareasValidas = [];
    let invalidas = 0;

    // 5. Recorre cada objeto dentro del arreglo JSON.
    for (const item of datos) {
      // Valida que el objeto tenga los campos correctos.
      const validacion = validarTareaJSON(item);
      if (!validacion.valida) {
        invalidas++; // Si no es válido, suma al contador y pasa al siguiente.
        continue;
      }
      // Convierte el objeto JSON al formato interno (estado en español, fechas como Date).
      const interno = jsonAInterno(item);
      // Crea una instancia de la clase Tarea y la agrega al arreglo de válidas.
      tareasValidas.push(new Tarea(interno));
    }

    // 6. Muestra en consola cuántas tareas se cargaron y cuántas fueron inválidas.
    console.log(` Tareas cargadas: ${tareasValidas.length} ${invalidas ? `(Inválidas: ${invalidas})` : ""}`);

    // 7. Devuelve el arreglo de tareas válidas.
    return tareasValidas;

  } catch (err) {
    // 8. Manejo de errores:
    // Si el error es ENOENT significa que el archivo no existe.
    if (err.code === "ENOENT") {
      console.warn(" Archivo tareas.json no encontrado. Se inicia con lista vacía.");
      return [];
    }
    // Para cualquier otro error, muestra el detalle y devuelve lista vacía.
    console.error(" Error al leer tareas.json. Detalle:", err.message);
    return [];
  }
}


// -----------------------------
// FUNCIÓN: guardarTareasEnArchivo
// -----------------------------
async function guardarTareasEnArchivo(tareas) {
  try {
    // 1. Convierte cada tarea interna al formato JSON (estado en inglés, fechas ISO).
    const arregloJSON = tareas.map(internoAJson);

    // 2. Serializa el arreglo a texto JSON con identación de 2 espacios (más legible).
    const contenido = JSON.stringify(arregloJSON, null, 2);

    // 3. Escribe el contenido en el archivo tareas.json, sobrescribiéndolo.
    await fs.writeFile(RUTA_ARCHIVO, contenido, "utf-8");

    // 4. Confirma en consola que se guardó correctamente.
    console.log(" Archivo tareas.json guardado correctamente.");
  } catch (err) {
    // 5. Manejo de errores: muestra el detalle si falla la escritura.
    console.error(" Error al guardar tareas.json. Detalle:", err.message);
  }
}


// -----------------------------
// EXPORTACIÓN DE FUNCIONES
// -----------------------------
// Exporta las dos funciones para que puedan usarse en otros archivos del proyecto.
module.exports = { cargarTareasDesdeArchivo, guardarTareasEnArchivo };