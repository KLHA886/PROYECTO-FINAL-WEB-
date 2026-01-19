import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

console.log('🚀 Iniciando aplicación...');

const rootElement = document.getElementById('root');

if (!rootElement) {
  console.error('❌ No se encontró el elemento #root');
  document.body.innerHTML = '<h1 style="color: red; padding: 20px;">Error: No se encontró el elemento #root</h1>';
} else {
  console.log('✅ Elemento #root encontrado');
  const root = ReactDOM.createRoot(rootElement);
  
  try {
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
    console.log('✅ Aplicación renderizada correctamente');
  } catch (error) {
    console.error('❌ Error al renderizar:', error);
    rootElement.innerHTML = `
      <div style="padding: 20px; color: red;">
        <h1>Error al renderizar la aplicación</h1>
        <p>${error.message}</p>
        <pre>${error.stack}</pre>
      </div>
    `;
  }
}
