import { 
  validarCamposObligatorios, 
  validarRangoFechas, 
  validarFecha,
  validarDuplicado 
} from '../utils/validaciones.js';

// ------------------ DATOS INICIALES ------------------
let asignaciones = JSON.parse(localStorage.getItem('asignaciones')) || [
  { id: 1, estudiante: 'Ana Pérez', empresa: 'Laboratorios ABC', tutor: 'Ing. Ruiz', inicio: '2025-05-01', fin: '2025-07-30', estado: 'En curso' },
  { id: 2, estudiante: 'Luis Torres', empresa: 'Industrias Tech', tutor: 'Ing. Morales', inicio: '2025-04-15', fin: '2025-07-15', estado: 'En curso' }
];
let nextId = asignaciones.length ? Math.max(...asignaciones.map(a => a.id)) + 1 : 1;

// Cargar datos desde localStorage
function obtenerEstudiantes() {
  const estudiantesData = JSON.parse(localStorage.getItem('estudiantes')) || [];
  return estudiantesData.map(e => e.nombre);
}

function obtenerEmpresas() {
  const empresasData = JSON.parse(localStorage.getItem('empresas')) || [];
  return empresasData.map(e => e.nombre);
}

function obtenerTutores() {
  const tutoresData = JSON.parse(localStorage.getItem('tutores')) || [];
  return tutoresData.map(t => t.nombre);
}

// ------------------ ELEMENTOS DEL DOM ------------------
const tbody = document.querySelector('tbody');
const search = document.getElementById('search');
const modal = document.getElementById('modal');
const form = document.getElementById('formAsignacion');
const closeModal = document.querySelector('.close');

// ------------------ FUNCIONES ------------------
const guardarDatos = () => localStorage.setItem('asignaciones', JSON.stringify(asignaciones));

function cargarOpciones() {
  const selEst = document.getElementById('estudiante');
  const selEmp = document.getElementById('empresa');
  const selTutor = document.getElementById('tutor');
  
  // Cargar estudiantes desde localStorage
  const estudiantes = obtenerEstudiantes();
  if (selEst) {
    selEst.innerHTML = `<option value="">Seleccione...</option>` + 
      estudiantes.map(v => `<option value="${v}">${v}</option>`).join('');
  }
  
  // Cargar empresas desde localStorage
  const empresas = obtenerEmpresas();
  if (selEmp) {
    selEmp.innerHTML = `<option value="">Seleccione...</option>` + 
      empresas.map(v => `<option value="${v}">${v}</option>`).join('');
  }
  
  // Cargar tutores desde localStorage
  if (selTutor && selTutor.tagName === 'SELECT') {
    const tutores = obtenerTutores();
    selTutor.innerHTML = `<option value="">Seleccione...</option>` + 
      tutores.map(v => `<option value="${v}">${v}</option>`).join('');
  }
}

function render(lista = asignaciones) {
  tbody.innerHTML = lista.length
    ? lista.map(a => `
        <tr>
          <td>${a.estudiante}</td>
          <td>${a.empresa}</td>
          <td>${a.tutor}</td>
          <td>${a.inicio}</td>
          <td>${a.fin}</td>
          <td><span class="badge ${getEstadoClass(a.estado)}">${a.estado}</span></td>
          <td>
            <button onclick="editar(${a.id})" class="btn-edit">Editar</button>
            <button onclick="eliminar(${a.id})" class="btn-delete">Eliminar</button>
          </td>
        </tr>`).join('')
    : '<tr><td colspan="7" style="text-align:center;">No se encontraron asignaciones</td></tr>';
  guardarDatos();
}

const getEstadoClass = e => ({
  'En curso': 'badge-success',
  'Finalizada': 'badge-info',
  'Pendiente': 'badge-warning'
}[e] || '');

// ------------------ EVENTOS ------------------
document.getElementById('btnNuevo').onclick = () => {
  form.reset();
  delete form.dataset.id;
  document.getElementById('modalTitle').textContent = 'Nueva Asignación';
  // Recargar opciones para tener los datos más recientes
  cargarOpciones();
  modal.style.display = 'block';
};
closeModal.onclick = () => modal.style.display = 'none';
window.onclick = e => e.target === modal && (modal.style.display = 'none');
form.addEventListener('submit', e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  for (const k in data) data[k] = data[k].trim();
  const { estudiante, empresa, tutor, inicio, fin, estado } = data;

  // Validar campos obligatorios
  const validacionCampos = validarCamposObligatorios({
    'estudiante': estudiante,
    'empresa': empresa,
    'tutor': tutor,
    'inicio': inicio,
    'fin': fin,
    'estado': estado
  });
  if (!validacionCampos.valido) {
    return alert(`⚠️ ${validacionCampos.mensaje}`);
  }

  // Validar fechas
  const validacionFechaInicio = validarFecha(inicio);
  if (!validacionFechaInicio.valido) {
    return alert(`❌ ${validacionFechaInicio.mensaje}`);
  }

  const validacionFechaFin = validarFecha(fin);
  if (!validacionFechaFin.valido) {
    return alert(`❌ ${validacionFechaFin.mensaje}`);
  }

  // Validar rango de fechas
  const validacionRango = validarRangoFechas(inicio, fin);
  if (!validacionRango.valido) {
    return alert(`❌ ${validacionRango.mensaje}`);
  }

  // Validar duplicado
  const id = form.dataset.id;
  const validacionDuplicado = validarDuplicado(
    { estudiante, empresa },
    asignaciones,
    null,
    'a asignación',
    id ? asignaciones.find(a => a.id == id) : null
  );
  // Verificar duplicado manualmente ya que necesitamos comparar dos campos
  const duplicada = asignaciones.some(a => 
    a.estudiante === estudiante && 
    a.empresa === empresa && 
    a.id != id
  );
  if (duplicada) {
    return alert('⚠️ Ya existe una asignación igual para este estudiante y empresa.');
  }

  if (id) {
    Object.assign(asignaciones.find(a => a.id == id), data);
    alert('✅ Asignación actualizada correctamente');
  } else {
    asignaciones.push({ id: nextId++, ...data });
    alert('✅ Asignación creada correctamente');
  }
  form.reset();
  modal.style.display = 'none';
  render();
});
window.editar = id => {
  const a = asignaciones.find(x => x.id === id);
  if (!a) return;
  // Recargar opciones para tener los datos más recientes
  cargarOpciones();
  // Esperar un momento para que se carguen las opciones antes de asignar valores
  setTimeout(() => {
    Object.keys(a).forEach(k => {
      if (form[k]) {
        form[k].value = a[k];
      }
    });
    form.dataset.id = id;
    document.getElementById('modalTitle').textContent = 'Editar Asignación';
    modal.style.display = 'block';
  }, 50);
};
window.eliminar = id => {
  if (confirm('¿Está seguro de eliminar esta asignación?')) {
    asignaciones = asignaciones.filter(a => a.id !== id);
    render();
    alert('🗑️ Asignación eliminada correctamente');
  }
};
search.addEventListener('input', () => {
  const filtro = search.value.toLowerCase();
  render(asignaciones.filter(a =>
    Object.values(a).some(v => String(v).toLowerCase().includes(filtro))
  ));
});
// ------------------ INICIO ------------------
cargarOpciones();
render();
