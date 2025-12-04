// Importation d'axios pour les requêtes HTTP
import axios from 'axios';

// Création d'une instance axios avec l'URL de base de l'API
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
});

// Fonction pour récupérer la liste des utilisateurs
export const fetchUsers = async () => {
  const response = await api.get('/users');
  return response.data;
};