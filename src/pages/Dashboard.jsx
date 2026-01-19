import React from 'react';
import { Users, Building2, UserCheck, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Dashboard = () => {
  const { estudiantes, empresas, tutores, asignaciones, setCurrentView } = useApp();
  
  const stats = [
    { 
      title: 'Estudiantes', 
      count: estudiantes.length, 
      icon: Users, 
      color: 'bg-blue-500',
      view: 'estudiantes'
    },
    { 
      title: 'Empresas', 
      count: empresas.length, 
      icon: Building2, 
      color: 'bg-green-500',
      view: 'empresas'
    },
    { 
      title: 'Tutores', 
      count: tutores.length, 
      icon: UserCheck, 
      color: 'bg-yellow-500',
      view: 'tutores'
    },
    { 
      title: 'Prácticas', 
      count: asignaciones.length, 
      icon: FileText, 
      color: 'bg-purple-500',
      view: 'asignaciones'
    }
  ];
  
  const menuItems = [
    { label: 'Gestión de Estudiantes', view: 'estudiantes', icon: Users },
    { label: 'Gestión de Empresas', view: 'empresas', icon: Building2 },
    { label: 'Gestión de Tutores', view: 'tutores', icon: UserCheck },
    { label: 'Asignación de Prácticas', view: 'asignaciones', icon: FileText },
    { label: 'Reportes', view: 'reportes', icon: FileText },
    { label: 'Configuración', view: 'configuracion', icon: FileText }
  ];
  
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Panel de Control</h2>
        <p className="text-gray-600">Bienvenido al sistema de gestión de prácticas preprofesionales</p>
      </div>
      
      {/* Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div 
            key={idx} 
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all cursor-pointer hover:-translate-y-1"
            onClick={() => setCurrentView(stat.view)}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                <p className="text-3xl font-bold mt-2">{stat.count}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-full`}>
                <stat.icon className="text-white" size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Menú de navegación */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Accesos Rápidos</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentView(item.view)}
              className="bg-gray-50 p-6 rounded-lg shadow hover:shadow-md transition-all hover:-translate-y-1 text-left border-2 border-transparent hover:border-blue-500"
            >
              <div className="flex items-center gap-3">
                <item.icon className="text-blue-600" size={24} />
                <h3 className="font-semibold text-gray-800">{item.label}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
