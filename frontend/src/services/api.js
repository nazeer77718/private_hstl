import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Set base URL
axios.defaults.baseURL = API_URL;

// Add token to requests if available
const token = localStorage.getItem('token');
if (token) {
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

// Room APIs
export const roomAPI = {
  getAll: (params) => axios.get('/rooms', { params }),
  getOne: (id) => axios.get(`/rooms/${id}`),
  create: (data) => axios.post('/rooms', data),
  update: (id, data) => axios.put(`/rooms/${id}`, data),
  delete: (id) => axios.delete(`/rooms/${id}`)
};

// Application APIs
export const applicationAPI = {
  getAll: (params) => axios.get('/applications', { params }),
  getOne: (id) => axios.get(`/applications/${id}`),
  create: (data) => axios.post('/applications', data),
  approve: (id, roomId) => axios.put(`/applications/${id}/approve`, { roomId }),
  reject: (id, reason) => axios.put(`/applications/${id}/reject`, { rejectionReason: reason }),
  delete: (id) => axios.delete(`/applications/${id}`)
};

// Complaint APIs
export const complaintAPI = {
  getAll: (params) => axios.get('/complaints', { params }),
  getOne: (id) => axios.get(`/complaints/${id}`),
  create: (data) => axios.post('/complaints', data),
  update: (id, data) => axios.put(`/complaints/${id}`, data),
  delete: (id) => axios.delete(`/complaints/${id}`)
};

export default axios;
