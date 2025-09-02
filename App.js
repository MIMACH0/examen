import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import About from './pages/About';
import Saludo from './Saludo';
import ToggleButton from './ToggleButton';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        
        <Routes>
          <Route path="/" element={
            <div>
              <Home />
              <hr style={{ margin: '30px 0' }} />
              <Saludo nombre="Alfredo" />
              <ToggleButton />
            </div>
          } />
          
          <Route path="/about" element={<About />} />
          
          {/* Ruta por defecto para páginas no encontradas */}
          <Route path="*" element={
            <div style={{ padding: '20px', textAlign: 'center' }}>
              <h1>404 - Página no encontrada</h1>
              <p>La página que buscas no existe.</p>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;