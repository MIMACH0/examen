import React from 'react';

const About = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>📖 Acerca de Nosotros</h1>
      <p>Esta es la página donde puedes conocer más sobre nuestro proyecto.</p>
      <div style={{ 
        backgroundColor: '#f3e5f5', 
        padding: '20px', 
        borderRadius: '10px',
        marginTop: '20px'
      }}>
        <h3>Información del equipo:</h3>
        <p><strong>Versión:</strong> 1.0.0</p>
        <p><strong>Tecnologías:</strong> React, React Router</p>
        <p><strong>Descripción:</strong> Aplicación de ejemplo para aprender routing</p>
      </div>
    </div>
  );
};

export default About;