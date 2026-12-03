import axios from 'axios';

// URL da API: defina VITE_API_URL no .env (padrão: API local na porta 3333).
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3333',
});

export default api;
