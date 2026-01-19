import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { validarCedula, validarEmail, validarTelefono, validarNombre } from '../utils/validaciones';

const Tutores = () => {
  const { tutores, setTutores } = useApp();
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    cedula: '',
    nombre: '',
    especialidad: '',
    email: '',
    telefono: ''
  });
  const [errors, setErrors] = useState({});

  const filteredData = tutores.filter(t =>
    Object.values(t).some(v => 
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

    const validTel = validarTelefono(formData.telefono);
    if (!validTel.valido) newErrors.telefono = validTel.mensaje;

    const validNombre = validarNombre(formData.nombre);
    if (!validNombre.valido) newErrors.nombre = validNombre.mensaje;

    if (!formData.especialidad.trim()) {
      newErrors.especialidad = 'La especialidad es requerida';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Verificar duplicados
    if (!editingItem) {
      if (tutores.find(t => t.cedula === formData.cedula)) {
        alert('Ya existe un tutor con esa cédula');
        return;
      }
    }

    // Guardar
    if (editingItem) {
      setTutores(
        tutores.map(t => 
          t.cedula === editingItem.cedula ? formData : t
        )
      );
      alert('✅ Tutor actualizado correctamente');
    } else {
      setTutores([...tutores, formData]);
      alert('✅ Tutor agregado correctamente');
    }

    handleCloseModal();
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData(item);
    setIsModalOpen(true);
  };

  const handleDelete = (cedula) => {
    if (window.confirm('¿Eliminar este tutor?')) {
      setTutores(tutores.filter(t => t.cedula !== cedula));
      alert('🗑️ Tutor eliminado correctamente');
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData({ cedula: '', nombre: '', especialidad: '', email: '', telefono: '' });
    setErrors({});
  };

  const handleOpenNew = () => {
    setEditingItem(null);
    setFormData({ cedula: '', nombre: '', especialidad: '', email: '', telefono: '' });
    setErrors({});
    setIsModalOpen(true);
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Gestión de Tutores</h2>
        <p className="text-gray-600">Administre los tutores académicos del sistema</p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
        <div className="relative flex-1 w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar tutor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <Button onClick={handleOpenNew}>
          <Plus size={16} className="inline mr-2" />
          Nuevo Tutor
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Cédula</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Nombre</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Especialidad</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Email</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Teléfono</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((t) => (
                <tr key={t.cedula} className="border-b hover:bg-blue-50 transition-colors">
                  <td className="px-6 py-4 text-sm">{t.cedula}</td>
                  <td className="px-6 py-4 text-sm font-medium">{t.nombre}</td>
                  <td className="px-6 py-4 text-sm">{t.especialidad}</td>
                  <td className="px-6 py-4 text-sm">{t.email}</td>
                  <td className="px-6 py-4 text-sm">{t.telefono}</td>
                  <td className="px-6 py-4 text-sm">
                    <button
                      onClick={() => handleEdit(t)}
                      className="text-green-600 hover:text-green-800 mr-3 transition-colors"
                      title="Editar"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(t.cedula)}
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
                <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                  No se encontraron tutores
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingItem ? 'Editar Tutor' : 'Nuevo Tutor'}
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
          placeholder="Ej: Ing. Juan Pérez"
        />
        <Input
          label="Especialidad"
          value={formData.especialidad}
          onChange={(e) => setFormData({ ...formData, especialidad: e.target.value })}
          error={errors.especialidad}
          placeholder="Ej: Redes y Telecomunicaciones"
        />
        <Input
          label="Email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          error={errors.email}
          placeholder="tutor@uleam.edu.ec"
        />
        <Input
          label="Teléfono"
          value={formData.telefono}
          onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
          error={errors.telefono}
          maxLength={10}
          placeholder="0991234567"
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

export default Tutores;