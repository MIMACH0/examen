// src/ToggleButton.jsx
import React, { useState } from 'react';

const ToggleButton = () => {
  // Estado para controlar si está encendido o apagado
  const [encendido, setEncendido] = useState(false);

  // Función para alternar el estado
  const toggleEncendido = () => {
    setEncendido(!encendido);
  };

  return (
    <div style={{ 
      padding: '20px', 
      textAlign: 'center',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h2>Estado: {encendido ? 'ENCENDIDO' : 'APAGADO'}</h2>
      
      <button 
        onClick={toggleEncendido}
        style={{
          padding: '15px 30px',
          fontSize: '18px',
          backgroundColor: encendido ? '#4CAF50' : '#f44336',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
      >
        {encendido ? 'APAGAR' : 'ENCENDER'}
      </button>

      <p style={{ 
        marginTop: '20px',
        fontSize: '16px',
        color: '#666'
      }}>
        El botón está actualmente: {encendido ? '🟢 Encendido' : '🔴 Apagado'}
      </p>
    </div>
  );
};

export default ToggleButton;