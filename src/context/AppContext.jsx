import React, { createContext, useContext, useState, useEffect } from 'react';
import { datosIniciales } from '../data/datosIniciales';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp debe usarse dentro de AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // Estados principales
  const [currentView, setCurrentView] = useState('dashboard');
  const [estudiantes, setEstudiantes] = useState([]);
  const [empresas, setEmpresas] = useState([]);
  const [tutores, setTutores] = useState([]);
  const [asignaciones, setAsignaciones] = useState([]);

  // Cargar datos iniciales o desde localStorage
  useEffect(() => {
    const loadData = (key, initialData, setter) => {
      const stored = localStorage.getItem(key);
      if (stored) {
        setter(JSON.parse(stored));
      } else {
        setter(initialData);
        localStorage.setItem(key, JSON.stringify(initialData));
      }
    };

    loadData('estudiantes', datosIniciales.estudiantes, setEstudiantes);
    loadData('empresas', datosIniciales.empresas, setEmpresas);
    loadData('tutores', datosIniciales.tutores, setTutores);
    loadData('asignaciones', datosIniciales.asignaciones, setAsignaciones);
  }, []);

  // Guardar en localStorage cuando cambien los datos
  useEffect(() => {
    if (estudiantes.length > 0) {
      localStorage.setItem('estudiantes', JSON.stringify(estudiantes));
    }
  }, [estudiantes]);

  useEffect(() => {
    if (empresas.length > 0) {
      localStorage.setItem('empresas', JSON.stringify(empresas));
    }
  }, [empresas]);

  useEffect(() => {
    if (tutores.length > 0) {
      localStorage.setItem('tutores', JSON.stringify(tutores));
    }
  }, [tutores]);

  useEffect(() => {
    if (asignaciones.length > 0) {
      localStorage.setItem('asignaciones', JSON.stringify(asignaciones));
    }
  }, [asignaciones]);

  const value = {
    currentView,
    setCurrentView,
    estudiantes,
    setEstudiantes,
    empresas,
    setEmpresas,
    tutores,
    setTutores,
    asignaciones,
    setAsignaciones,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
