import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import { validarRangoFechas } from '../utils/validaciones';

const Asignaciones = () => {
  const { asignaciones, setAsignaciones, estudiantes, empresas, tutores } = useApp();
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    estudiante: '',
    empresa: '',
    tutor: '',
    inicio: '',
    fin: '',
    estado: 'Pendiente'
  });
  const [errors, setErrors] = useState({});

  const filteredData = asignaciones.filter(a =>
    Object.values(a).some(v => 
      String(v).toLowerCase().includes(search.toLowerCase())
    )
  );

  const handleSave = () => {
    const newErrors = {};

    // Validaciones
    if (!formData.estudiante) newErrors.estudiante = 'Seleccione un estudiante';
    if (!formData.empresa) newErrors.empresa = 'Seleccione una empresa';
    if (!formData.tutor) newErrors.tutor = 'Seleccione un tutor';
    if (!formData.inicio) newErrors.inicio = 'La fecha de inicio es requerida';
    if (!formData.fin) newErrors.fin = 'La fecha de fin es requerida';
    if (!formData.estado) newErrors.estado = 'Seleccione un estado';

    if (formData.inicio && formData.fin) {
      const validRango = validarRangoFechas(formData.inicio, formData.fin);
      if (!validRango.valido) {
        newErrors.fin = validRango.mensaje;
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Guardar
    if (editingItem) {
      setAsignaciones(
        asignaciones.map(a => 
          a.id === editingItem.id ? { ...formData, id: editingItem.id } : a
        )
      );
      alert('✅ Asignación actualizada correctamente');
    } else {
      const newId = asignaciones.length > 0 
        ? Math.max(...asignaciones.map(a => a.id)) + 1 
        : 1;
      setAsignaciones([...asignaciones, { ...formData, id: newId }]);
      alert('✅ Asignación creada correctamente');
    }

    handleCloseModal();
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData(item);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('¿Eliminar esta asignación?')) {
      setAsignaciones(asignaciones.filter(a => a.id !== id));
      alert('🗑️ Asignación eliminada correctamente');
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData({
      estudiante: '',
      empresa: '',
      tutor: '',
      inicio: '',
      fin: '',
      estado: 'Pendiente'
    });
    setErrors({});
  };

  const handleOpenNew = () => {
    setEditingItem(null);
    setFormData({
      estudiante: '',
      empresa: '',
      tutor: '',
      inicio: '',
      fin: '',
      estado: 'Pendiente'
    });
    setErrors({});
    setIsModalOpen(true);
  };

  const getEstadoBadge = (estado) => {
    const badges = {
      'En curso': 'bg-green-100 text-green-800',
      'Finalizada': 'bg-blue-100 text-blue-800',
      'Pendiente': 'bg-yellow-100 text-yellow-800'
    };
    return badges[estado] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Asignación de Prácticas</h2>
        <p className="text-gray-600">Gestione las asignaciones de estudiantes a empresas</p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
        <div className="relative flex-1 w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar asignación..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <Button onClick={handleOpenNew}>
          <Plus size={16} className="inline mr-2" />
          Nueva Asignación
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Estudiante</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Empresa</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Tutor</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Inicio</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Fin</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Estado</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((a) => (
                <tr key={a.id} className="border-b hover:bg-blue-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">{a.estudiante}</td>
                  <td className="px-6 py-4 text-sm">{a.empresa}</td>
                  <td className="px-6 py-4 text-sm">{a.tutor}</td>
                  <td className="px-6 py-4 text-sm">{a.inicio}</td>
                  <td className="px-6 py-4 text-sm">{a.fin}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getEstadoBadge(a.estado)}`}>
                      {a.estado}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <button
                      onClick={() => handleEdit(a)}
                      className="text-green-600 hover:text-green-800 mr-3 transition-colors"
                      title="Editar"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(a.id)}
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
                <td colSpan="7" className="px-6 py-8 text-center text-gray-500">
                  No se encontraron asignaciones
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingItem ? 'Editar Asignación' : 'Nueva Asignación'}
      >
        <Select
          label="Estudiante"
          value={formData.estudiante}
          onChange={(e) => setFormData({ ...formData, estudiante: e.target.value })}
          error={errors.estudiante}
          options={estudiantes.map(e => ({ value: e.nombre, label: e.nombre }))}
        />
        <Select
          label="Empresa"
          value={formData.empresa}
          onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
          error={errors.empresa}
          options={empresas.map(e => ({ value: e.nombre, label: e.nombre }))}
        />
        <Select
          label="Tutor"
          value={formData.tutor}
          onChange={(e) => setFormData({ ...formData, tutor: e.target.value })}
          error={errors.tutor}
          options={tutores.map(t => ({ value: t.nombre, label: t.nombre }))}
        />
        <Input
          label="Fecha de Inicio"
          type="date"
          value={formData.inicio}
          onChange={(e) => setFormData({ ...formData, inicio: e.target.value })}
          error={errors.inicio}
        />
        <Input
          label="Fecha de Fin"
          type="date"
          value={formData.fin}
          onChange={(e) => setFormData({ ...formData, fin: e.target.value })}
          error={errors.fin}
        />
        <Select
          label="Estado"
          value={formData.estado}
          onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
          error={errors.estado}
          options={[
            { value: 'Pendiente', label: 'Pendiente' },
            { value: 'En curso', label: 'En curso' },
            { value: 'Finalizada', label: 'Finalizada' }
          ]}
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

export default Asignaciones;