import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:3000/api',
});

// Attach the token to every request if it exists
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('user');
    if (user) {
        req.headers.Authorization = `Bearer $JSON.parse{user}.token}`;
    }
    return req;
});

export default API;