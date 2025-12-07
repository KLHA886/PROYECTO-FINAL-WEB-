import { 
  validarCedula, 
  validarEmail, 
  validarTelefono, 
  validarCamposObligatorios, 
  validarDuplicado,
  validarNombre 
} from '../utils/validaciones.js';

// Cargar datos desde localStorage (los datos ahora persisten)
let tutores = JSON.parse(localStorage.getItem('tutores')) || [
  { cedula: '1312345678', nombre: 'Ing. Ruiz', especialidad: 'Redes', email: 'ruiz@uleam.edu.ec', telefono: '0991234567' },
  { cedula: '1323456789', nombre: 'Ing. Morales', especialidad: 'Software', email: 'morales@uleam.edu.ec', telefono: '0992345678' },
  { cedula: '1334567890', nombre: 'Lic. Pérez', especialidad: 'Administración', email: 'perez@uleam.edu.ec', telefono: '0993456789' }
];

// Guardar datos iniciales si no existen
if (!localStorage.getItem('tutores')) {
  localStorage.setItem('tutores', JSON.stringify(tutores));
}

const tbody = document.querySelector('tbody');
const search = document.getElementById('search');
const modal = document.getElementById('modal');
const form = document.getElementById('formTutor');
const closeModal = document.querySelector('.close');
const btnNuevo = document.getElementById('btnNuevo');

const guardar = () => localStorage.setItem('tutores', JSON.stringify(tutores));

function render(lista = tutores) {
  tbody.innerHTML = lista.length
    ? lista.map(t => `
      <tr>
        <td>${t.cedula}</td>
        <td>${t.nombre}</td>
        <td>${t.especialidad}</td>
        <td>${t.email}</td>
        <td>${t.telefono}</td>
        <td>
          <button onclick="editar('${t.cedula}')" class="btn-edit">Editar</button>
          <button onclick="eliminar('${t.cedula}')" class="btn-delete">Eliminar</button>
        </td>
      </tr>`).join('')
    : `<tr><td colspan="6" style="text-align:center;">No se encontraron tutores</td></tr>`;
  guardar();
}

// ➕ Nuevo tutor
btnNuevo.onclick = () => {
  form.reset();
  form.cedula.readOnly = false;
  delete form.dataset.cedula;
  document.getElementById('modalTitle').textContent = 'Nuevo Tutor';
  modal.style.display = 'flex';
};

// ✅ Guardar o Editar Tutor
form.addEventListener('submit', e => {
  e.preventDefault();

  const data = Object.fromEntries(new FormData(form).entries());
  for (const k in data) data[k] = data[k].trim();
  const { cedula, nombre, especialidad, email, telefono } = data;

  // Validaciones
  const validacionCedula = validarCedula(cedula);
  if (!validacionCedula.valido) {
    return alert(`❌ ${validacionCedula.mensaje}`);
  }

  const validacionTelefono = validarTelefono(telefono);
  if (!validacionTelefono.valido) {
    return alert(`❌ ${validacionTelefono.mensaje}`);
  }

  const validacionEmail = validarEmail(email);
  if (!validacionEmail.valido) {
    return alert(`❌ ${validacionEmail.mensaje}`);
  }

  const validacionCampos = validarCamposObligatorios({
    'nombre': nombre,
    'especialidad': especialidad
  });
  if (!validacionCampos.valido) {
    return alert(`⚠️ ${validacionCampos.mensaje}`);
  }

  const validacionNombre = validarNombre(nombre);
  if (!validacionNombre.valido) {
    return alert(`❌ ${validacionNombre.mensaje}`);
  }

  // Verificar cédula única al crear
  const editCedula = form.dataset.cedula;
  if (!editCedula) {
    const validacionDuplicado = validarDuplicado(cedula, tutores, 'cedula', ' tutor');
    if (!validacionDuplicado.valido) {
      return alert(`⚠️ ${validacionDuplicado.mensaje}`);
    }
  }

  // Guardar
  if (editCedula) {
    const i = tutores.findIndex(t => t.cedula === editCedula);
    tutores[i] = data;
    alert("✅ Tutor actualizado correctamente.");
  } else {
    tutores.push(data);
    alert("✅ Tutor agregado correctamente.");
  }

  modal.style.display = "none";
  render();
  form.reset();
  delete form.dataset.cedula;
  form.cedula.readOnly = false;
});

// ✏️ Editar
window.editar = cedula => {
  const t = tutores.find(t => t.cedula === cedula);
  for (const k in t) form[k].value = t[k];
  form.cedula.readOnly = true;
  form.dataset.cedula = cedula;
  document.getElementById('modalTitle').textContent = 'Editar Tutor';
  modal.style.display = 'flex';
};

// 🗑️ Eliminar
window.eliminar = cedula => {
  if (confirm("¿Eliminar tutor?")) {
    tutores = tutores.filter(t => t.cedula !== cedula);
    render();
    alert("🗑️ Eliminado");
  }
};

// 🔍 Buscar
search.oninput = () => {
  const f = search.value.toLowerCase();
  render(tutores.filter(t =>
    t.nombre.toLowerCase().includes(f) ||
    t.cedula.includes(f) ||
    t.especialidad.toLowerCase().includes(f) ||
    t.email.toLowerCase().includes(f)
  ));
};

// ❌ Cerrar modal
closeModal.onclick = () => modal.style.display = 'none';
window.onclick = e => { if (e.target === modal) modal.style.display = 'none'; };

// Mostrar al iniciar
render();
