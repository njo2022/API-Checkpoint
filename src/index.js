// Importation de React pour utiliser JSX
import React from 'react';
// Importation de ReactDOM pour afficher l'application dans le navigateur
import ReactDOM from 'react-dom';
// Importation des styles globaux
import './index.css';
// Importation du composant principal App
import App from './components/App';

// Rendu de l'application dans l'élément HTML avec l'id "root"
ReactDOM.render(
  // StrictMode aide à détecter les problèmes potentiels dans l'application
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  // Sélection de l'élément où l'application sera affichée
  document.getElementById('root')
);