import React from 'react';
import { LogOut } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Button from '../ui/Button';

const Layout = ({ children }) => {
  const { currentView, setCurrentView } = useApp();
  
  const handleLogout = () => {
    if (window.confirm('¿Cerrar sesión?')) {
      // Aquí podrías limpiar datos o redirigir a login
      setCurrentView('dashboard');
      // localStorage.clear(); // Descomentar si quieres limpiar todo
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-900 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold">Sistema de Gestión de Prácticas</h1>
              <p className="text-sm text-blue-200">ULEAM - Administración</p>
            </div>
            <div className="flex gap-4">
              {currentView !== 'dashboard' && (
                <Button 
                  variant="secondary" 
                  onClick={() => setCurrentView('dashboard')}
                >
                  Volver al Panel
                </Button>
              )}
              <Button 
                variant="delete" 
                onClick={handleLogout}
              >
                <LogOut size={16} className="inline mr-2" />
                Cerrar Sesión
              </Button>
            </div>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-800 text-white py-4 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">
            © 2025 ULEAM - Sistema de Gestión de Prácticas Preprofesionales
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;