import React from 'react';
import { Settings, Database, Bell, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Configuracion = () => {
  const { estudiantes, empresas, tutores, asignaciones } = useApp();

  const configuraciones = [
    {
      title: 'Configuración General',
      icon: Settings,
      description: 'Ajustes generales del sistema',
      items: [
        { label: 'Nombre de la institución', value: 'ULEAM' },
        { label: 'Versión del sistema', value: '1.0.0' },
        { label: 'Fecha de instalación', value: new Date().toLocaleDateString() }
      ]
    },
    {
      title: 'Gestión de Datos',
      icon: Database,
      description: 'Administración de información',
      items: [
        { label: 'Total de estudiantes', value: estudiantes.length },
        { label: 'Total de empresas', value: empresas.length },
        { label: 'Total de tutores', value: tutores.length },
        { label: 'Total de asignaciones', value: asignaciones.length }
      ]
    },
    {
      title: 'Notificaciones',
      icon: Bell,
      description: 'Configuración de alertas',
      items: [
        { label: 'Notificaciones por email', value: 'Activado' },
        { label: 'Recordatorios automáticos', value: 'Activado' }
      ]
    },
    {
      title: 'Seguridad',
      icon: Shield,
      description: 'Configuración de seguridad',
      items: [
        { label: 'Autenticación', value: 'Habilitada' },
        { label: 'Backup automático', value: 'Diario' }
      ]
    }
  ];

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Configuración del Sistema</h2>
        <p className="text-gray-600">Administre la configuración general de la aplicación</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {configuraciones.map((config, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-4">
              <div className="bg-blue-100 p-3 rounded-full mr-4">
                <config.icon className="text-blue-600" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">{config.title}</h3>
                <p className="text-sm text-gray-600">{config.description}</p>
              </div>
            </div>
            <div className="space-y-3">
              {config.items.map((item, itemIdx) => (
                <div key={itemIdx} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                  <span className="text-gray-700 font-medium">{item.label}</span>
                  <span className="text-gray-900 font-semibold">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6">
        <h3 className="text-lg font-bold text-blue-900 mb-2">Información del Sistema</h3>
        <p className="text-blue-700 text-sm">
          Sistema de Gestión de Prácticas Preprofesionales - ULEAM
        </p>
        <p className="text-blue-600 text-xs mt-2">
          Para más información o soporte técnico, contacte al administrador del sistema.
        </p>
      </div>
    </div>
  );
};

export default Configuracion;
