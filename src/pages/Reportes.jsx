import React from 'react';
import { useApp } from '../context/AppContext';
import { BarChart3, PieChart, TrendingUp, Users, Building2, UserCheck } from 'lucide-react';

const Reportes = () => {
  const { asignaciones, estudiantes, empresas, tutores } = useApp();

  // Calcular estadísticas
  const estadisticas = {
    activas: asignaciones.filter(a => a.estado === 'En curso').length,
    finalizadas: asignaciones.filter(a => a.estado === 'Finalizada').length,
    pendientes: asignaciones.filter(a => a.estado === 'Pendiente').length,
    total: asignaciones.length
  };

  // Prácticas por empresa
  const practicasPorEmpresa = empresas.map(emp => ({
    nombre: emp.nombre,
    cantidad: asignaciones.filter(a => a.empresa === emp.nombre).length
  })).sort((a, b) => b.cantidad - a.cantidad);

  // Estudiantes por carrera
  const estudiantesPorCarrera = estudiantes.reduce((acc, est) => {
    acc[est.carrera] = (acc[est.carrera] || 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Reportes y Estadísticas</h2>
        <p className="text-gray-600">Visualice el estado general del sistema</p>
      </div>

      {/* Tarjetas de Resumen */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-green-50 border-l-4 border-green-500 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 text-sm font-semibold">Prácticas Activas</p>
              <p className="text-3xl font-bold text-green-700 mt-2">{estadisticas.activas}</p>
            </div>
            <TrendingUp className="text-green-500" size={40} />
          </div>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-600 text-sm font-semibold">Prácticas Finalizadas</p>
              <p className="text-3xl font-bold text-blue-700 mt-2">{estadisticas.finalizadas}</p>
            </div>
            <BarChart3 className="text-blue-500" size={40} />
          </div>
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-600 text-sm font-semibold">Prácticas Pendientes</p>
              <p className="text-3xl font-bold text-yellow-700 mt-2">{estadisticas.pendientes}</p>
            </div>
            <PieChart className="text-yellow-500" size={40} />
          </div>
        </div>

        <div className="bg-purple-50 border-l-4 border-purple-500 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-600 text-sm font-semibold">Total Prácticas</p>
              <p className="text-3xl font-bold text-purple-700 mt-2">{estadisticas.total}</p>
            </div>
            <BarChart3 className="text-purple-500" size={40} />
          </div>
        </div>
      </div>

      {/* Tabla: Prácticas por Empresa */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <Building2 className="mr-2 text-blue-600" size={24} />
          Prácticas por Empresa
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Empresa</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Cantidad</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Porcentaje</th>
              </tr>
            </thead>
            <tbody>
              {practicasPorEmpresa.length > 0 ? (
                practicasPorEmpresa.map((item, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm">{item.nombre}</td>
                    <td className="px-4 py-3 text-sm font-semibold">{item.cantidad}</td>
                    <td className="px-4 py-3 text-sm">
                      <div className="flex items-center">
                        <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ 
                              width: `${estadisticas.total > 0 ? (item.cantidad / estadisticas.total) * 100 : 0}%` 
                            }}
                          ></div>
                        </div>
                        <span className="text-xs font-medium">
                          {estadisticas.total > 0 
                            ? ((item.cantidad / estadisticas.total) * 100).toFixed(1) 
                            : 0}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="px-4 py-8 text-center text-gray-500">
                    No hay datos disponibles
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tabla: Estudiantes por Carrera */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <Users className="mr-2 text-green-600" size={24} />
          Estudiantes por Carrera
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Carrera</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Cantidad</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Porcentaje</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(estudiantesPorCarrera).length > 0 ? (
                Object.entries(estudiantesPorCarrera).map(([carrera, cantidad], idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm">{carrera}</td>
                    <td className="px-4 py-3 text-sm font-semibold">{cantidad}</td>
                    <td className="px-4 py-3 text-sm">
                      <div className="flex items-center">
                        <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                          <div
                            className="bg-green-600 h-2 rounded-full"
                            style={{ 
                              width: `${estudiantes.length > 0 ? (cantidad / estudiantes.length) * 100 : 0}%` 
                            }}
                          ></div>
                        </div>
                        <span className="text-xs font-medium">
                          {estudiantes.length > 0 
                            ? ((cantidad / estudiantes.length) * 100).toFixed(1) 
                            : 0}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="px-4 py-8 text-center text-gray-500">
                    No hay datos disponibles
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Información adicional */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 rounded-lg p-6 text-center">
          <Users className="mx-auto text-blue-600 mb-3" size={48} />
          <p className="text-2xl font-bold text-blue-900">{estudiantes.length}</p>
          <p className="text-sm text-blue-700">Estudiantes Registrados</p>
        </div>
        <div className="bg-green-50 rounded-lg p-6 text-center">
          <Building2 className="mx-auto text-green-600 mb-3" size={48} />
          <p className="text-2xl font-bold text-green-900">{empresas.length}</p>
          <p className="text-sm text-green-700">Empresas Asociadas</p>
        </div>
        <div className="bg-yellow-50 rounded-lg p-6 text-center">
          <UserCheck className="mx-auto text-yellow-600 mb-3" size={48} />
          <p className="text-2xl font-bold text-yellow-900">{tutores.length}</p>
          <p className="text-sm text-yellow-700">Tutores Disponibles</p>
        </div>
      </div>
    </div>
  );
};

export default Reportes;