/**
 * Utilidades para trabajar con formatos semi-estructurados XML y JSON
 * Módulo de conversión y manipulación de datos
 */

/**
 * Convierte un objeto JavaScript a formato XML
 * @param {Object} obj - Objeto a convertir
 * @param {string} rootTag - Etiqueta raíz del XML
 * @returns {string} - Cadena XML formateada
 */
export function jsonToXml(obj, rootTag = 'root') {
  if (obj === null || obj === undefined) {
    return `<${rootTag}></${rootTag}>`;
  }

  if (typeof obj !== 'object') {
    return `<${rootTag}>${escapeXml(String(obj))}</${rootTag}>`;
  }

  if (Array.isArray(obj)) {
    const items = obj.map((item, index) => {
      const tag = rootTag.endsWith('s') ? rootTag.slice(0, -1) : rootTag + 'Item';
      return jsonToXml(item, tag);
    }).join('\n');
    return `<${rootTag}>\n${indentXml(items)}\n</${rootTag}>`;
  }

  let xml = `<${rootTag}>\n`;
  for (const [key, value] of Object.entries(obj)) {
    const tag = sanitizeTagName(key);
    if (value === null || value === undefined) {
      xml += `  <${tag}></${tag}>\n`;
    } else if (Array.isArray(value)) {
      xml += `  <${tag}s>\n`;
      value.forEach(item => {
        const itemTag = tag.endsWith('s') ? tag.slice(0, -1) : tag;
        xml += indentXml(jsonToXml(item, itemTag), 2) + '\n';
      });
      xml += `  </${tag}s>\n`;
    } else if (typeof value === 'object') {
      xml += indentXml(jsonToXml(value, tag), 1) + '\n';
    } else {
      xml += `  <${tag}>${escapeXml(String(value))}</${tag}>\n`;
    }
  }
  xml += `</${rootTag}>`;
  return xml;
}

/**
 * Convierte XML a objeto JavaScript
 * @param {string} xmlString - Cadena XML a convertir
 * @returns {Object} - Objeto JavaScript
 */
export function xmlToJson(xmlString) {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlString, 'text/xml');
  
  // Verificar errores de parsing
  const parseError = xmlDoc.querySelector('parsererror');
  if (parseError) {
    throw new Error('Error al parsear XML: ' + parseError.textContent);
  }

  const root = xmlDoc.documentElement;
  return xmlNodeToObject(root);
}

/**
 * Convierte un nodo XML a objeto JavaScript
 * @param {Node} node - Nodo XML
 * @returns {*} - Objeto, array o valor primitivo
 */
function xmlNodeToObject(node) {
  // Si es un nodo de texto, retornar su contenido
  if (node.nodeType === Node.TEXT_NODE) {
    const text = node.textContent.trim();
    if (!text) return null;
    // Intentar convertir a número o booleano
    if (/^-?\d+$/.test(text)) return parseInt(text, 10);
    if (/^-?\d*\.\d+$/.test(text)) return parseFloat(text);
    if (text === 'true') return true;
    if (text === 'false') return false;
    return text;
  }

  // Si es un elemento
  if (node.nodeType === Node.ELEMENT_NODE) {
    const children = Array.from(node.childNodes);
    const textNodes = children.filter(n => n.nodeType === Node.TEXT_NODE);
    const elementNodes = children.filter(n => n.nodeType === Node.ELEMENT_NODE);

    // Si solo tiene texto, retornar el texto
    if (elementNodes.length === 0 && textNodes.length > 0) {
      const text = textNodes.map(n => n.textContent).join('').trim();
      if (!text) return null;
      if (/^-?\d+$/.test(text)) return parseInt(text, 10);
      if (/^-?\d*\.\d+$/.test(text)) return parseFloat(text);
      if (text === 'true') return true;
      if (text === 'false') return false;
      return text;
    }

    // Si tiene elementos hijos
    if (elementNodes.length > 0) {
      const obj = {};
      const grouped = {};

      elementNodes.forEach(child => {
        const tagName = child.tagName;
        if (!grouped[tagName]) {
          grouped[tagName] = [];
        }
        grouped[tagName].push(xmlNodeToObject(child));
      });

      // Si hay elementos repetidos, crear array; si no, objeto simple
      for (const [tag, values] of Object.entries(grouped)) {
        obj[tag] = values.length === 1 ? values[0] : values;
      }

      return obj;
    }
  }

  return null;
}

/**
 * Escapa caracteres especiales en XML
 * @param {string} str - Cadena a escapar
 * @returns {string} - Cadena escapada
 */
function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Sanitiza el nombre de una etiqueta XML
 * @param {string} name - Nombre a sanitizar
 * @returns {string} - Nombre válido para XML
 */
function sanitizeTagName(name) {
  // Reemplazar caracteres no válidos
  return name.replace(/[^a-zA-Z0-9_]/g, '_').replace(/^[0-9]/, '_$&');
}

/**
 * Indenta XML para mejor legibilidad
 * @param {string} xml - XML a indentar
 * @param {number} level - Nivel de indentación
 * @returns {string} - XML indentado
 */
function indentXml(xml, level = 1) {
  const indent = '  '.repeat(level);
  return xml.split('\n').map(line => indent + line).join('\n');
}

/**
 * Exporta datos del sistema a formato JSON
 * @param {Object} datos - Objeto con todos los datos del sistema
 * @returns {string} - JSON formateado
 */
export function exportarAJson(datos) {
  return JSON.stringify(datos, null, 2);
}

/**
 * Exporta datos del sistema a formato XML
 * @param {Object} datos - Objeto con todos los datos del sistema
 * @returns {string} - XML formateado
 */
export function exportarAXml(datos) {
  const xmlHeader = '<?xml version="1.0" encoding="UTF-8"?>\n';
  const xmlContent = jsonToXml(datos, 'sistemaGestionPracticas');
  return xmlHeader + xmlContent;
}

/**
 * Valida estructura JSON
 * @param {string} jsonString - Cadena JSON a validar
 * @returns {Object} - { valido: boolean, datos: Object, error: string }
 */
export function validarJson(jsonString) {
  try {
    const datos = JSON.parse(jsonString);
    return { valido: true, datos, error: null };
  } catch (error) {
    return { valido: false, datos: null, error: error.message };
  }
}

/**
 * Valida estructura XML
 * @param {string} xmlString - Cadena XML a validar
 * @returns {Object} - { valido: boolean, datos: Object, error: string }
 */
export function validarXml(xmlString) {
  try {
    const datos = xmlToJson(xmlString);
    return { valido: true, datos, error: null };
  } catch (error) {
    return { valido: false, datos: null, error: error.message };
  }
}

/**
 * Descarga un archivo
 * @param {string} contenido - Contenido del archivo
 * @param {string} nombreArchivo - Nombre del archivo
 * @param {string} tipoMime - Tipo MIME (application/json, application/xml, etc.)
 */
export function descargarArchivo(contenido, nombreArchivo, tipoMime = 'text/plain') {
  const blob = new Blob([contenido], { type: tipoMime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = nombreArchivo;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

