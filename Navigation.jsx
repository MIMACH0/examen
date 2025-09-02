import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();

  return (
    <nav style={{ 
      backgroundColor: '#333', 
      padding: '15px', 
      marginBottom: '20px' 
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '20px' 
      }}>
        <Link 
          to="/" 
          style={{ 
            color: location.pathname === '/' ? '#4CAF50' : 'white',
            textDecoration: 'none',
            padding: '10px 20px',
            borderRadius: '5px',
            backgroundColor: location.pathname === '/' ? '#555' : 'transparent',
            fontWeight: 'bold'
          }}
        >
           Inicio
        </Link>
        <Link 
          to="/about" 
          style={{ 
            color: location.pathname === '/about' ? '#4CAF50' : 'white',
            textDecoration: 'none',
            padding: '10px 20px',
            borderRadius: '5px',
            backgroundColor: location.pathname === '/about' ? '#555' : 'transparent',
            fontWeight: 'bold'
          }}
        >
           Acerca de
        </Link>
      </div>
    </nav>
  );
};

export default Navigation;