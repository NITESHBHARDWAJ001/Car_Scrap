import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const apiClient = axios.create({ baseURL });

export function submitLead(data) {
  return apiClient.post('/leads', data).then((res) => res.data);
}

export function adminLogin(username, password) {
  return apiClient.post('/admin/login', { username, password }).then((res) => res.data);
}

export function fetchLeads(token) {
  return apiClient
    .get('/leads', { headers: { Authorization: `Bearer ${token}` } })
    .then((res) => res.data);
}

export function updateLeadStatus(token, id, status) {
  return apiClient
    .patch(`/leads/${id}/status`, { status }, { headers: { Authorization: `Bearer ${token}` } })
    .then((res) => res.data);
}
