import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // O './App.css' si prefieres
import App from './App'; // Importa tu componente App

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);