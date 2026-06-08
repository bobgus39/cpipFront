import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
});

// Interceptor para agregar el token a las solicitudes
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Servicios de autenticación
export const authService = {
  register: (userData) => api.post('/usuarios/register', userData),
  login: (email, password) => api.post('/usuarios/login', { email, password }),
  getUsuario: (id) => api.get(`/usuarios/${id}`),
  updateUsuario: (id, userData) => api.put(`/usuarios/${id}`, userData),
};

// Servicios de citas
export const citasService = {
  getAll: () => api.get('/citas'),
  getById: (id) => api.get(`/citas/${id}`),
  create: (citaData) => api.post('/citas', citaData),
  update: (id, estado) => api.put(`/citas/${id}`, { estado }),
  delete: (id) => api.delete(`/citas/${id}`),
};

// Servicios de servicios
export const serviciosService = {
  getAll: () => api.get('/servicios'),
  getById: (id) => api.get(`/servicios/${id}`),
  create: (servicioData) => api.post('/servicios', servicioData),
};

// Servicios de contacto
export const contactoService = {
  enviar: (contactData) => api.post('/contacto', contactData),
};

export default api;
