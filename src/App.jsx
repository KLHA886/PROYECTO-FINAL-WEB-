import React from 'react';
import { AppProvider } from './context/AppContext';
import Layout from './components/layout/Layout';
import AppContent from './AppContent';

function App() {
  console.log('✅ App component is rendering');
  
  try {
    return (
      <AppProvider>
        <Layout>
          <AppContent />
        </Layout>
      </AppProvider>
    );
  } catch (error) {
    console.error('❌ Error en App:', error);
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        <h1>Error en la aplicación</h1>
        <p>{error.message}</p>
      </div>
    );
  }
}

export default App;
