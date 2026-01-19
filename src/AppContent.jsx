import React from 'react';
import { useApp } from './context/AppContext';
import Dashboard from './pages/Dashboard';
import Estudiantes from './pages/Estudiantes';
import Empresas from './pages/Empresas';
import Tutores from './pages/Tutores';
import Asignaciones from './pages/Asignaciones';
import Reportes from './pages/Reportes';
import Configuracion from './pages/Configuracion';

const AppContent = () => {
  const { currentView } = useApp();

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'estudiantes':
        return <Estudiantes />;
      case 'empresas':
        return <Empresas />;
      case 'tutores':
        return <Tutores />;
      case 'asignaciones':
        return <Asignaciones />;
      case 'reportes':
        return <Reportes />;
      case 'configuracion':
        return <Configuracion />;
      default:
        return <Dashboard />;
    }
  };

  return <>{renderView()}</>;
};

export default AppContent;
