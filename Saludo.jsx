// src/Saludo.jsx
import React from 'react';

// Alternativa con destructuring:
const Saludo = ({ nombre }) => {
   return (
     <div>
       <h1>Hola, {nombre}</h1>
     </div>
   );
 };

export default Saludo;