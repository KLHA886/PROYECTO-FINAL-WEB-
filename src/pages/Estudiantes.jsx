import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { validarCedula, validarEmail, validarNombre } from '../utils/validaciones';

const Estudiantes = () => {
  const { estudiantes, setEstudiantes } = useApp();
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    cedula: '',
    nombre: '',
    carrera: '',
    email: ''
  });
  const [errors, setErrors] = useState({});

  const filteredData = estudiantes.filter(e =>
    Object.values(e).some(v => 
      String(v).toLowerCase().includes(search.toLowerCase())
    )
  );

  const handleSave = () => {
    const newErrors = {};

    // Validaciones
    const validCedula = validarCedula(formData.cedula);
    if (!validCedula.valido) newErrors.cedula = validCedula.mensaje;

    const validEmail = validarEmail(formData.email);
    if (!validEmail.valido) newErrors.email = validEmail.mensaje;

    const validNombre = validarNombre(formData.nombre);
    if (!validNombre.valido) newErrors.nombre = validNombre.mensaje;

    if (!formData.carrera.trim()) {
      newErrors.carrera = 'La carrera es requerida';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Verificar duplicados
    if (!editingItem) {
      if (estudiantes.find(e => e.cedula === formData.cedula)) {
        alert('Ya existe un estudiante con esa cédula');
        return;
      }
    }

    // Guardar
    if (editingItem) {
      setEstudiantes(
        estudiantes.map(e => 
          e.cedula === editingItem.cedula ? formData : e
        )
      );
      alert('✅ Estudiante actualizado correctamente');
    } else {
      setEstudiantes([...estudiantes, formData]);
      alert('✅ Estudiante agregado correctamente');
    }

    handleCloseModal();
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData(item);
    setIsModalOpen(true);
  };

  const handleDelete = (cedula) => {
    if (window.confirm('¿Eliminar este estudiante?')) {
      setEstudiantes(estudiantes.filter(e => e.cedula !== cedula));
      alert('🗑️ Estudiante eliminado correctamente');
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData({ cedula: '', nombre: '', carrera: '', email: '' });
    setErrors({});
  };

  const handleOpenNew = () => {
    setEditingItem(null);
    setFormData({ cedula: '', nombre: '', carrera: '', email: '' });
    setErrors({});
    setIsModalOpen(true);
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Gestión de Estudiantes</h2>
        <p className="text-gray-600">Administre los estudiantes del sistema</p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
        <div className="relative flex-1 w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar estudiante..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <Button onClick={handleOpenNew}>
          <Plus size={16} className="inline mr-2" />
          Nuevo Estudiante
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Cédula</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Nombre</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Carrera</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Email</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((e) => (
                <tr key={e.cedula} className="border-b hover:bg-blue-50 transition-colors">
                  <td className="px-6 py-4 text-sm">{e.cedula}</td>
                  <td className="px-6 py-4 text-sm font-medium">{e.nombre}</td>
                  <td className="px-6 py-4 text-sm">{e.carrera}</td>
                  <td className="px-6 py-4 text-sm">{e.email}</td>
                  <td className="px-6 py-4 text-sm">
                    <button
                      onClick={() => handleEdit(e)}
                      className="text-green-600 hover:text-green-800 mr-3 transition-colors"
                      title="Editar"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(e.cedula)}
                      className="text-red-600 hover:text-red-800 transition-colors"
                      title="Eliminar"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                  No se encontraron estudiantes
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingItem ? 'Editar Estudiante' : 'Nuevo Estudiante'}
      >
        <Input
          label="Cédula"
          value={formData.cedula}
          onChange={(e) => setFormData({ ...formData, cedula: e.target.value })}
          error={errors.cedula}
          maxLength={10}
          disabled={!!editingItem}
          placeholder="0123456789"
        />
        <Input
          label="Nombre Completo"
          value={formData.nombre}
          onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
          error={errors.nombre}
          placeholder="Ej: Juan Pérez García"
        />
        <Input
          label="Carrera"
          value={formData.carrera}
          onChange={(e) => setFormData({ ...formData, carrera: e.target.value })}
          error={errors.carrera}
          placeholder="Ej: Ingeniería en Sistemas"
        />
        <Input
          label="Email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          error={errors.email}
          placeholder="estudiante@uleam.edu"
        />
        <div className="flex gap-2 mt-6">
          <Button onClick={handleSave} className="flex-1">
            {editingItem ? 'Actualizar' : 'Guardar'}
          </Button>
          <Button variant="secondary" onClick={handleCloseModal} className="flex-1">
            Cancelar
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default Estudiantes;