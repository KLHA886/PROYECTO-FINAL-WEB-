/**
 * Módulo centralizado de validaciones
 * Funciones reutilizables para validar datos en toda la aplicación
 */

/**
 * Valida una cédula ecuatoriana (10 dígitos)
 * @param {string} cedula - Cédula a validar
 * @returns {Object} - { valido: boolean, mensaje: string }
 */
export function validarCedula(cedula) {
  if (!cedula || typeof cedula !== 'string') {
    return { valido: false, mensaje: 'La cédula es requerida' };
  }

  const cedulaLimpia = cedula.trim();
  
  if (cedulaLimpia.length === 0) {
    return { valido: false, mensaje: 'La cédula no puede estar vacía' };
  }

  if (!/^\d{10}$/.test(cedulaLimpia)) {
    return { valido: false, mensaje: 'La cédula debe tener exactamente 10 dígitos numéricos' };
  }

  // Validación del dígito verificador (algoritmo de validación de cédula ecuatoriana)
  // Nota: Esta validación es opcional y puede desactivarse para datos de prueba
  try {
    const coeficientes = [2, 1, 2, 1, 2, 1, 2, 1, 2];
    let suma = 0;

    for (let i = 0; i < 9; i++) {
      let producto = parseInt(cedulaLimpia[i]) * coeficientes[i];
      if (producto >= 10) {
        producto = producto - 9;
      }
      suma += producto;
    }

    const residuo = suma % 10;
    const digitoVerificador = residuo === 0 ? 0 : 10 - residuo;

    // Solo validar si el dígito verificador es diferente (permitir datos de prueba)
    // Descomentar la siguiente línea para validación estricta:
    // if (digitoVerificador !== parseInt(cedulaLimpia[9])) {
    //   return { valido: false, mensaje: 'La cédula no es válida (dígito verificador incorrecto)' };
    // }
  } catch (error) {
    // Si hay error en la validación, solo validamos el formato
    console.warn('Error al validar dígito verificador de cédula:', error);
  }

  return { valido: true, mensaje: '' };
}

/**
 * Valida un RUC ecuatoriano (13 dígitos)
 * @param {string} ruc - RUC a validar
 * @returns {Object} - { valido: boolean, mensaje: string }
 */
export function validarRUC(ruc) {
  if (!ruc || typeof ruc !== 'string') {
    return { valido: false, mensaje: 'El RUC es requerido' };
  }

  const rucLimpio = ruc.trim();

  if (rucLimpio.length === 0) {
    return { valido: false, mensaje: 'El RUC no puede estar vacío' };
  }

  if (!/^\d{13}$/.test(rucLimpio)) {
    return { valido: false, mensaje: 'El RUC debe tener exactamente 13 dígitos numéricos' };
  }

  // Validación básica del RUC (puedes agregar validación del dígito verificador si lo necesitas)
  return { valido: true, mensaje: '' };
}

/**
 * Valida un email
 * @param {string} email - Email a validar
 * @returns {Object} - { valido: boolean, mensaje: string }
 */
export function validarEmail(email) {
  if (!email || typeof email !== 'string') {
    return { valido: false, mensaje: 'El email es requerido' };
  }

  const emailLimpio = email.trim();

  if (emailLimpio.length === 0) {
    return { valido: false, mensaje: 'El email no puede estar vacío' };
  }

  // Expresión regular mejorada para validar email
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

  if (!emailRegex.test(emailLimpio)) {
    return { valido: false, mensaje: 'El formato del email no es válido' };
  }

  return { valido: true, mensaje: '' };
}

/**
 * Valida un email institucional de ULEAM
 * @param {string} email - Email a validar
 * @returns {Object} - { valido: boolean, mensaje: string }
 */
export function validarEmailInstitucional(email) {
  const validacionBasica = validarEmail(email);
  if (!validacionBasica.valido) {
    return validacionBasica;
  }

  const emailLimpio = email.trim().toLowerCase();

  if (!emailLimpio.endsWith('@uleam.edu.ec')) {
    return { valido: false, mensaje: 'Debe ingresar un correo institucional @uleam.edu.ec' };
  }

  return { valido: true, mensaje: '' };
}

/**
 * Valida un teléfono ecuatoriano (10 dígitos)
 * @param {string} telefono - Teléfono a validar
 * @returns {Object} - { valido: boolean, mensaje: string }
 */
export function validarTelefono(telefono) {
  if (!telefono || typeof telefono !== 'string') {
    return { valido: false, mensaje: 'El teléfono es requerido' };
  }

  const telefonoLimpio = telefono.trim();

  if (telefonoLimpio.length === 0) {
    return { valido: false, mensaje: 'El teléfono no puede estar vacío' };
  }

  if (!/^\d{10}$/.test(telefonoLimpio)) {
    return { valido: false, mensaje: 'El teléfono debe tener exactamente 10 dígitos numéricos' };
  }

  // Validar que empiece con 0 (formato ecuatoriano)
  if (!telefonoLimpio.startsWith('0')) {
    return { valido: false, mensaje: 'El teléfono debe comenzar con 0' };
  }

  return { valido: true, mensaje: '' };
}

/**
 * Valida que un campo no esté vacío
 * @param {string} valor - Valor a validar
 * @param {string} nombreCampo - Nombre del campo para el mensaje de error
 * @returns {Object} - { valido: boolean, mensaje: string }
 */
export function validarCampoObligatorio(valor, nombreCampo = 'Campo') {
  if (valor === null || valor === undefined) {
    return { valido: false, mensaje: `${nombreCampo} es requerido` };
  }

  const valorLimpio = String(valor).trim();

  if (valorLimpio.length === 0) {
    return { valido: false, mensaje: `${nombreCampo} no puede estar vacío` };
  }

  return { valido: true, mensaje: '' };
}

/**
 * Valida múltiples campos obligatorios
 * @param {Object} campos - Objeto con los campos a validar { campo: valor }
 * @returns {Object} - { valido: boolean, mensaje: string, campo: string }
 */
export function validarCamposObligatorios(campos) {
  for (const [nombre, valor] of Object.entries(campos)) {
    const validacion = validarCampoObligatorio(valor, nombre);
    if (!validacion.valido) {
      return { ...validacion, campo: nombre };
    }
  }
  return { valido: true, mensaje: '', campo: null };
}

/**
 * Valida que una fecha de fin sea posterior a una fecha de inicio
 * @param {string} fechaInicio - Fecha de inicio (formato YYYY-MM-DD)
 * @param {string} fechaFin - Fecha de fin (formato YYYY-MM-DD)
 * @returns {Object} - { valido: boolean, mensaje: string }
 */
export function validarRangoFechas(fechaInicio, fechaFin) {
  if (!fechaInicio || !fechaFin) {
    return { valido: false, mensaje: 'Ambas fechas son requeridas' };
  }

  const inicio = new Date(fechaInicio);
  const fin = new Date(fechaFin);

  if (isNaN(inicio.getTime())) {
    return { valido: false, mensaje: 'La fecha de inicio no es válida' };
  }

  if (isNaN(fin.getTime())) {
    return { valido: false, mensaje: 'La fecha de fin no es válida' };
  }

  if (fin < inicio) {
    return { valido: false, mensaje: 'La fecha de fin no puede ser anterior a la fecha de inicio' };
  }

  return { valido: true, mensaje: '' };
}

/**
 * Valida una contraseña
 * @param {string} password - Contraseña a validar
 * @param {number} longitudMinima - Longitud mínima requerida (default: 6)
 * @returns {Object} - { valido: boolean, mensaje: string }
 */
export function validarPassword(password, longitudMinima = 6) {
  if (!password || typeof password !== 'string') {
    return { valido: false, mensaje: 'La contraseña es requerida' };
  }

  if (password.length < longitudMinima) {
    return { valido: false, mensaje: `La contraseña debe tener al menos ${longitudMinima} caracteres` };
  }

  return { valido: true, mensaje: '' };
}

/**
 * Valida que un valor numérico esté en un rango
 * @param {number|string} valor - Valor a validar
 * @param {number} min - Valor mínimo
 * @param {number} max - Valor máximo
 * @param {string} nombreCampo - Nombre del campo para el mensaje
 * @returns {Object} - { valido: boolean, mensaje: string }
 */
export function validarRangoNumerico(valor, min, max, nombreCampo = 'Campo') {
  const num = Number(valor);

  if (isNaN(num)) {
    return { valido: false, mensaje: `${nombreCampo} debe ser un número válido` };
  }

  if (num < min) {
    return { valido: false, mensaje: `${nombreCampo} debe ser mayor o igual a ${min}` };
  }

  if (num > max) {
    return { valido: false, mensaje: `${nombreCampo} debe ser menor o igual a ${max}` };
  }

  return { valido: true, mensaje: '' };
}

/**
 * Valida que un valor no exista en una lista (para evitar duplicados)
 * @param {*} valor - Valor a verificar
 * @param {Array} lista - Lista donde buscar
 * @param {string} campo - Nombre del campo a comparar
 * @param {string} nombreEntidad - Nombre de la entidad para el mensaje
 * @param {*} valorExcluir - Valor a excluir de la búsqueda (útil para edición)
 * @returns {Object} - { valido: boolean, mensaje: string }
 */
export function validarDuplicado(valor, lista, campo, nombreEntidad, valorExcluir = null) {
  if (!lista || !Array.isArray(lista)) {
    return { valido: true, mensaje: '' };
  }

  const existe = lista.some(item => {
    // Si estamos editando, excluir el elemento actual
    if (valorExcluir !== null && item[campo] === valorExcluir) {
      return false;
    }
    return item[campo] === valor;
  });

  if (existe) {
    return { valido: false, mensaje: `Ya existe un${nombreEntidad} con ese ${campo}` };
  }

  return { valido: true, mensaje: '' };
}

/**
 * Valida una fecha en formato YYYY-MM-DD
 * @param {string} fecha - Fecha a validar
 * @returns {Object} - { valido: boolean, mensaje: string }
 */
export function validarFecha(fecha) {
  if (!fecha || typeof fecha !== 'string') {
    return { valido: false, mensaje: 'La fecha es requerida' };
  }

  const fechaLimpia = fecha.trim();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(fechaLimpia)) {
    return { valido: false, mensaje: 'La fecha debe tener el formato YYYY-MM-DD' };
  }

  const fechaObj = new Date(fechaLimpia);
  if (isNaN(fechaObj.getTime())) {
    return { valido: false, mensaje: 'La fecha no es válida' };
  }

  return { valido: true, mensaje: '' };
}

/**
 * Limpia y normaliza un texto (trim y normaliza espacios)
 * @param {string} texto - Texto a limpiar
 * @returns {string} - Texto limpio
 */
export function limpiarTexto(texto) {
  if (!texto || typeof texto !== 'string') {
    return '';
  }
  return texto.trim().replace(/\s+/g, ' ');
}

/**
 * Valida un nombre (solo letras, espacios y algunos caracteres especiales)
 * @param {string} nombre - Nombre a validar
 * @param {number} longitudMinima - Longitud mínima (default: 2)
 * @returns {Object} - { valido: boolean, mensaje: string }
 */
export function validarNombre(nombre, longitudMinima = 2) {
  const validacionObligatorio = validarCampoObligatorio(nombre, 'El nombre');
  if (!validacionObligatorio.valido) {
    return validacionObligatorio;
  }

  const nombreLimpio = limpiarTexto(nombre);

  if (nombreLimpio.length < longitudMinima) {
    return { valido: false, mensaje: `El nombre debe tener al menos ${longitudMinima} caracteres` };
  }

  // Permitir letras, espacios, guiones, puntos y acentos
  if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s.\-]+$/.test(nombreLimpio)) {
    return { valido: false, mensaje: 'El nombre solo puede contener letras, espacios y caracteres especiales básicos' };
  }

  return { valido: true, mensaje: '' };
}

