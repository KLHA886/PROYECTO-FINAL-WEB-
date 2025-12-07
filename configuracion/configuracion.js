import { 
  exportarAJson, 
  exportarAXml, 
  validarJson, 
  validarXml, 
  xmlToJson, 
  descargarArchivo 
} from '../utils/formatoUtilidades.js';
import { 
  validarRangoFechas, 
  validarFecha, 
  validarRangoNumerico,
  validarCampoObligatorio 
} from '../utils/validaciones.js';

const form = document.getElementById('formConfig');

// 🧠 Cargar configuración anterior al iniciar
window.addEventListener('DOMContentLoaded', () => {
  const configGuardada = JSON.parse(localStorage.getItem('configPracticas'));
  if (configGuardada) {
    document.getElementById('horas').value = configGuardada.horas;
    document.getElementById('periodo').value = configGuardada.periodo;
    document.getElementById('fechaInicio').value = configGuardada.fechaInicio;
    document.getElementById('fechaFin').value = configGuardada.fechaFin;
  }
});

// 💾 Guardar configuración nueva
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const horas = document.getElementById('horas').value;
  const periodo = document.getElementById('periodo').value;
  const fechaInicio = document.getElementById('fechaInicio').value;
  const fechaFin = document.getElementById('fechaFin').value;

  // Validaciones
  const validacionHoras = validarRangoNumerico(horas, 1, 1000, 'Las horas requeridas');
  if (!validacionHoras.valido) {
    return alert(`❌ ${validacionHoras.mensaje}`);
  }

  const validacionPeriodo = validarCampoObligatorio(periodo, 'El período académico');
  if (!validacionPeriodo.valido) {
    return alert(`⚠️ ${validacionPeriodo.mensaje}`);
  }

  const validacionFechaInicio = validarFecha(fechaInicio);
  if (!validacionFechaInicio.valido) {
    return alert(`❌ ${validacionFechaInicio.mensaje}`);
  }

  const validacionFechaFin = validarFecha(fechaFin);
  if (!validacionFechaFin.valido) {
    return alert(`❌ ${validacionFechaFin.mensaje}`);
  }

  const validacionRango = validarRangoFechas(fechaInicio, fechaFin);
  if (!validacionRango.valido) {
    return alert(`❌ ${validacionRango.mensaje}`);
  }

  // Guardar en localStorage
  const config = { horas, periodo, fechaInicio, fechaFin };
  localStorage.setItem('configPracticas', JSON.stringify(config));

  alert('✅ Configuración guardada correctamente');
});

// ==================== EXPORTACIÓN DE DATOS ====================

/**
 * Obtiene todos los datos del sistema desde localStorage
 */
function obtenerTodosLosDatos() {
  return {
    estudiantes: JSON.parse(localStorage.getItem('estudiantes')) || [],
    empresas: JSON.parse(localStorage.getItem('empresas')) || [],
    tutores: JSON.parse(localStorage.getItem('tutores')) || [],
    asignaciones: JSON.parse(localStorage.getItem('asignaciones')) || [],
    configuracion: JSON.parse(localStorage.getItem('configPracticas')) || {},
    fechaExportacion: new Date().toISOString(),
    version: '1.0'
  };
}

/**
 * Exporta todos los datos a formato JSON
 */
document.getElementById('btnExportarJson').addEventListener('click', () => {
  try {
    const datos = obtenerTodosLosDatos();
    const json = exportarAJson(datos);
    const nombreArchivo = `gestion_practicas_${new Date().toISOString().split('T')[0]}.json`;
    descargarArchivo(json, nombreArchivo, 'application/json');
    alert('✅ Datos exportados a JSON correctamente');
  } catch (error) {
    alert('❌ Error al exportar a JSON: ' + error.message);
    console.error(error);
  }
});

/**
 * Exporta todos los datos a formato XML
 */
document.getElementById('btnExportarXml').addEventListener('click', () => {
  try {
    const datos = obtenerTodosLosDatos();
    const xml = exportarAXml(datos);
    const nombreArchivo = `gestion_practicas_${new Date().toISOString().split('T')[0]}.xml`;
    descargarArchivo(xml, nombreArchivo, 'application/xml');
    alert('✅ Datos exportados a XML correctamente');
  } catch (error) {
    alert('❌ Error al exportar a XML: ' + error.message);
    console.error(error);
  }
});

// ==================== IMPORTACIÓN DE DATOS ====================

let archivoSeleccionado = null;
let tipoArchivo = null; // 'json' o 'xml'
const fileInputJson = document.getElementById('fileInputJson');
const fileInputXml = document.getElementById('fileInputXml');
const fileNameJson = document.getElementById('fileNameJson');
const fileNameXml = document.getElementById('fileNameXml');
const btnImportar = document.getElementById('btnImportar');
const importResult = document.getElementById('importResult');

// Manejar selección de archivo JSON
fileInputJson.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    archivoSeleccionado = file;
    tipoArchivo = 'json';
    fileNameJson.textContent = `📄 ${file.name}`;
    fileNameXml.textContent = '';
    fileInputXml.value = '';
    btnImportar.disabled = false;
    importResult.innerHTML = '';
  }
});

// Manejar selección de archivo XML
fileInputXml.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    archivoSeleccionado = file;
    tipoArchivo = 'xml';
    fileNameXml.textContent = `📄 ${file.name}`;
    fileNameJson.textContent = '';
    fileInputJson.value = '';
    btnImportar.disabled = false;
    importResult.innerHTML = '';
  }
});

// Leer contenido del archivo
function leerArchivo(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = (e) => reject(new Error('Error al leer el archivo'));
    reader.readAsText(file);
  });
}

// Importar datos
btnImportar.addEventListener('click', async () => {
  if (!archivoSeleccionado || !tipoArchivo) {
    alert('⚠️ Por favor selecciona un archivo primero');
    return;
  }

  if (!confirm('⚠️ ¿Estás seguro? Esto reemplazará todos los datos actuales del sistema.')) {
    return;
  }

  try {
    const contenido = await leerArchivo(archivoSeleccionado);
    let datos = null;

    // Validar y parsear según el tipo
    if (tipoArchivo === 'json') {
      const validacion = validarJson(contenido);
      if (!validacion.valido) {
        throw new Error('JSON inválido: ' + validacion.error);
      }
      datos = validacion.datos;
    } else if (tipoArchivo === 'xml') {
      const validacion = validarXml(contenido);
      if (!validacion.valido) {
        throw new Error('XML inválido: ' + validacion.error);
      }
      datos = validacion.datos;
    }

    // Validar estructura de datos
    if (!datos || typeof datos !== 'object') {
      throw new Error('El archivo no contiene una estructura de datos válida');
    }

    // Importar datos al localStorage
    let importados = 0;
    let errores = [];

    if (datos.estudiantes && Array.isArray(datos.estudiantes)) {
      localStorage.setItem('estudiantes', JSON.stringify(datos.estudiantes));
      importados += datos.estudiantes.length;
    }

    if (datos.empresas && Array.isArray(datos.empresas)) {
      localStorage.setItem('empresas', JSON.stringify(datos.empresas));
      importados += datos.empresas.length;
    }

    if (datos.tutores && Array.isArray(datos.tutores)) {
      localStorage.setItem('tutores', JSON.stringify(datos.tutores));
      importados += datos.tutores.length;
    }

    if (datos.asignaciones && Array.isArray(datos.asignaciones)) {
      localStorage.setItem('asignaciones', JSON.stringify(datos.asignaciones));
      importados += datos.asignaciones.length;
    }

    if (datos.configuracion && typeof datos.configuracion === 'object') {
      localStorage.setItem('configPracticas', JSON.stringify(datos.configuracion));
    }

    // Mostrar resultado
    importResult.innerHTML = `
      <div class="success-message">
        ✅ <strong>Importación exitosa</strong><br>
        Se importaron ${importados} registros en total.<br>
        <small>Fecha: ${new Date().toLocaleString()}</small>
      </div>
    `;

    alert(`✅ Datos importados correctamente. Se importaron ${importados} registros.`);
    
    // Limpiar formulario
    archivoSeleccionado = null;
    tipoArchivo = null;
    fileInputJson.value = '';
    fileInputXml.value = '';
    fileNameJson.textContent = '';
    fileNameXml.textContent = '';
    btnImportar.disabled = true;

    // Recargar página para reflejar cambios
    setTimeout(() => {
      if (confirm('¿Deseas recargar la página para ver los cambios?')) {
        location.reload();
      }
    }, 1000);

  } catch (error) {
    importResult.innerHTML = `
      <div class="error-message">
        ❌ <strong>Error en la importación</strong><br>
        ${error.message}
      </div>
    `;
    alert('❌ Error al importar: ' + error.message);
    console.error(error);
  }
});
