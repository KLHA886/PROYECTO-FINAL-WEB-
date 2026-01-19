import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { validarRUC, validarTelefono, validarNombre } from '../utils/validaciones';

const Empresas = () => {
  const { empresas, setEmpresas } = useApp();
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    ruc: '',
    nombre: '',
    contacto: '',
    telefono: ''
  });
  const [errors, setErrors] = useState({});

  const filteredData = empresas.filter(e =>
    Object.values(e).some(v => 
      String(v).toLowerCase().includes(search.toLowerCase())
    )
  );

  const handleSave = () => {
    const newErrors = {};

    // Validaciones
    const validRuc = validarRUC(formData.ruc);
    if (!validRuc.valido) newErrors.ruc = validRuc.mensaje;

    const validTel = validarTelefono(formData.telefono);
    if (!validTel.valido) newErrors.telefono = validTel.mensaje;

    const validNombre = validarNombre(formData.nombre);
    if (!validNombre.valido) newErrors.nombre = validNombre.mensaje;

    const validContacto = validarNombre(formData.contacto);
    if (!validContacto.valido) newErrors.contacto = validContacto.mensaje;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Verificar duplicados
    if (!editingItem) {
      if (empresas.find(e => e.ruc === formData.ruc)) {
        alert('Ya existe una empresa con ese RUC');
        return;
      }
    }

    // Guardar
    if (editingItem) {
      setEmpresas(
        empresas.map(e => 
          e.ruc === editingItem.ruc ? formData : e
        )
      );
      alert('✅ Empresa actualizada correctamente');
    } else {
      setEmpresas([...empresas, formData]);
      alert('✅ Empresa agregada correctamente');
    }

    handleCloseModal();
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData(item);
    setIsModalOpen(true);
  };

  const handleDelete = (ruc) => {
    if (window.confirm('¿Eliminar esta empresa?')) {
      setEmpresas(empresas.filter(e => e.ruc !== ruc));
      alert('🗑️ Empresa eliminada correctamente');
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData({ ruc: '', nombre: '', contacto: '', telefono: '' });
    setErrors({});
  };

  const handleOpenNew = () => {
    setEditingItem(null);
    setFormData({ ruc: '', nombre: '', contacto: '', telefono: '' });
    setErrors({});
    setIsModalOpen(true);
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Gestión de Empresas</h2>
        <p className="text-gray-600">Administre las empresas asociadas al sistema</p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
        <div className="relative flex-1 w-full md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar empresa..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <Button onClick={handleOpenNew}>
          <Plus size={16} className="inline mr-2" />
          Nueva Empresa
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">RUC</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Nombre</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Contacto</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Teléfono</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((e) => (
                <tr key={e.ruc} className="border-b hover:bg-blue-50 transition-colors">
                  <td className="px-6 py-4 text-sm">{e.ruc}</td>
                  <td className="px-6 py-4 text-sm font-medium">{e.nombre}</td>
                  <td className="px-6 py-4 text-sm">{e.contacto}</td>
                  <td className="px-6 py-4 text-sm">{e.telefono}</td>
                  <td className="px-6 py-4 text-sm">
                    <button
                      onClick={() => handleEdit(e)}
                      className="text-green-600 hover:text-green-800 mr-3 transition-colors"
                      title="Editar"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(e.ruc)}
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
                  No se encontraron empresas
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingItem ? 'Editar Empresa' : 'Nueva Empresa'}
      >
        <Input
          label="RUC"
          value={formData.ruc}
          onChange={(e) => setFormData({ ...formData, ruc: e.target.value })}
          error={errors.ruc}
          maxLength={13}
          disabled={!!editingItem}
          placeholder="1234567890001"
        />
        <Input
          label="Nombre de la Empresa"
          value={formData.nombre}
          onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
          error={errors.nombre}
          placeholder="Ej: Textiles Andinos S.A."
        />
        <Input
          label="Nombre del Contacto"
          value={formData.contacto}
          onChange={(e) => setFormData({ ...formData, contacto: e.target.value })}
          error={errors.contacto}
          placeholder="Ej: María López"
        />
        <Input
          label="Teléfono"
          value={formData.telefono}
          onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
          error={errors.telefono}
          maxLength={10}
          placeholder="0987654321"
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

export default Empresas;