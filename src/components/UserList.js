// Importation de React et des hooks useState et useEffect
import React, { useState, useEffect } from 'react';
// Importation d'axios pour faire des requêtes HTTP
import axios from 'axios';
// Importation du composant UserItem pour afficher chaque utilisateur
import UserItem from './UserItem';

// Composant qui affiche la liste des utilisateurs
const UserList = () => {
    // État pour stocker la liste des utilisateurs (tableau vide au départ)
    const [listOfUsers, setListOfUsers] = useState([]);
    // État pour stocker la liste filtrée des utilisateurs
    const [filteredUsers, setFilteredUsers] = useState([]);
    // État pour le texte de recherche
    const [searchText, setSearchText] = useState('');
    // État pour savoir si les données sont en cours de chargement
    const [loading, setLoading] = useState(true);
    // État pour stocker un message d'erreur si la requête échoue
    const [error, setError] = useState('');

    // useEffect s'exécute une seule fois au chargement du composant
    useEffect(() => {
        // Requête GET vers l'API pour récupérer les utilisateurs
        axios.get('https://jsonplaceholder.typicode.com/users')
            .then(response => {
                setListOfUsers(response.data);
                setFilteredUsers(response.data);
                setLoading(false);
            })
            .catch(err => {
                setError('Erreur lors du chargement des utilisateurs');
                setLoading(false);
                console.error(err);
            });
    }, []);

    // Fonction pour filtrer les utilisateurs selon la recherche
    const handleSearch = (e) => {
        const value = e.target.value.toLowerCase();
        setSearchText(value);
        const filtered = listOfUsers.filter(user => 
            user.name.toLowerCase().includes(value) ||
            user.email.toLowerCase().includes(value) ||
            user.username.toLowerCase().includes(value)
        );
        setFilteredUsers(filtered);
    };

    if (loading) {
        return <div className="loading">Chargement...</div>;
    }

    if (error) {
        return <div className="error">{error}</div>;
    }

    return (
        <div className="user-list-container">
            <div className="search-container">
                <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <input 
                    type="text" 
                    className="search-input"
                    placeholder="Rechercher par nom, email ou nom d'utilisateur..."
                    value={searchText}
                    onChange={handleSearch}
                />
            </div>
            <div className="user-grid">
                {filteredUsers.map(user => (
                    <UserItem key={user.id} name={user.name} username={user.username} email={user.email} />
                ))}
            </div>
            <p className="user-count">
                Affichage de {filteredUsers.length} utilisateur(s) sur {listOfUsers.length} au total.
            </p>
        </div>
    );
};

export default UserList;