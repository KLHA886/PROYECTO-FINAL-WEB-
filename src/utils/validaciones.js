/**
 * Valida una cédula ecuatoriana (10 dígitos)
 */
export const validarCedula = (cedula) => {
  if (!cedula?.trim()) {
    return { valido: false, mensaje: 'La cédula es requerida' };
  }
  if (!/^\d{10}$/.test(cedula)) {
    return { valido: false, mensaje: 'La cédula debe tener 10 dígitos numéricos' };
  }
  return { valido: true };
};

/**
 * Valida un RUC ecuatoriano (13 dígitos)
 */
export const validarRUC = (ruc) => {
  if (!ruc?.trim()) {
    return { valido: false, mensaje: 'El RUC es requerido' };
  }
  if (!/^\d{13}$/.test(ruc)) {
    return { valido: false, mensaje: 'El RUC debe tener 13 dígitos numéricos' };
  }
  return { valido: true };
};

/**
 * Valida un email
 */
export const validarEmail = (email) => {
  if (!email?.trim()) {
    return { valido: false, mensaje: 'El email es requerido' };
  }
  const regex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  if (!regex.test(email)) {
    return { valido: false, mensaje: 'El formato del email no es válido' };
  }
  return { valido: true };
};

/**
 * Valida un email institucional
 */
export const validarEmailInstitucional = (email) => {
  const validacionBasica = validarEmail(email);
  if (!validacionBasica.valido) {
    return validacionBasica;
  }
  if (!email.toLowerCase().endsWith('@uleam.edu.ec')) {
    return { valido: false, mensaje: 'Debe ser un correo institucional @uleam.edu.ec' };
  }
  return { valido: true };
};

/**
 * Valida un teléfono ecuatoriano (10 dígitos)
 */
export const validarTelefono = (telefono) => {
  if (!telefono?.trim()) {
    return { valido: false, mensaje: 'El teléfono es requerido' };
  }
  if (!/^\d{10}$/.test(telefono)) {
    return { valido: false, mensaje: 'El teléfono debe tener 10 dígitos numéricos' };
  }
  if (!telefono.startsWith('0')) {
    return { valido: false, mensaje: 'El teléfono debe comenzar con 0' };
  }
  return { valido: true };
};

/**
 * Valida un campo obligatorio
 */
export const validarCampoObligatorio = (valor, nombreCampo = 'Campo') => {
  if (!valor || !String(valor).trim()) {
    return { valido: false, mensaje: `${nombreCampo} es requerido` };
  }
  return { valido: true };
};

/**
 * Valida un rango de fechas
 */
export const validarRangoFechas = (inicio, fin) => {
  if (!inicio || !fin) {
    return { valido: false, mensaje: 'Ambas fechas son requeridas' };
  }
  if (new Date(fin) < new Date(inicio)) {
    return { valido: false, mensaje: 'La fecha fin debe ser posterior a la fecha inicio' };
  }
  return { valido: true };
};

/**
 * Valida un nombre (solo letras, espacios y caracteres especiales básicos)
 */
export const validarNombre = (nombre, longitudMinima = 2) => {
  const validacionObligatorio = validarCampoObligatorio(nombre, 'El nombre');
  if (!validacionObligatorio.valido) {
    return validacionObligatorio;
  }
  
  const nombreLimpio = nombre.trim();
  
  if (nombreLimpio.length < longitudMinima) {
    return { valido: false, mensaje: `El nombre debe tener al menos ${longitudMinima} caracteres` };
  }
  
  if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s.\-]+$/.test(nombreLimpio)) {
    return { valido: false, mensaje: 'El nombre solo puede contener letras y caracteres básicos' };
  }
  
  return { valido: true };
};

/**
 * Valida duplicados en una lista
 */
export const validarDuplicado = (valor, lista, campo, nombreEntidad, valorExcluir = null) => {
  if (!lista || !Array.isArray(lista)) {
    return { valido: true };
  }
  
  const existe = lista.some(item => {
    if (valorExcluir !== null && item[campo] === valorExcluir) {
      return false;
    }
    return item[campo] === valor;
  });
  
  if (existe) {
    return { valido: false, mensaje: `Ya existe ${nombreEntidad} con ese ${campo}` };
  }
  
  return { valido: true };
};