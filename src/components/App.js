// Importation de React
import React from 'react';
// Importation du composant UserList qui affiche la liste des utilisateurs
import UserList from './UserList';
// Importation des styles CSS
import '../App.css';

// Composant principal de l'application
const App = () => {
    return (
        <div className="App">
            <div className="header">
                <div className="header-icon">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" fill="#5B6FED"/>
                        <path d="M12 14C6.48 14 2 16.24 2 19V22H22V19C22 16.24 17.52 14 12 14Z" fill="#5B6FED"/>
                    </svg>
                </div>
                <h1>Annuaire des Utilisateurs</h1>
                <p className="subtitle">Affichez et recherchez les membres de l'équipe.</p>
            </div>
            <UserList />
        </div>
    );
};

export default App;