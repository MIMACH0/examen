import React from 'react';

const Home = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1> Página de Inicio</h1>
      <p>Bienvenido a la página principal de nuestra aplicación.</p>
      <div style={{ 
        backgroundColor: '#e3f2fd', 
        padding: '20px', 
        borderRadius: '10px',
        marginTop: '20px'
      }}>
        <h3>Contenido destacado:</h3>
        <ul>
          <li> Funcionalidades principales</li>
          <li> Características únicas</li>
          <li> Objetivos del proyecto</li>
        </ul>
      </div>
    </div>
  );
};

export default Home;