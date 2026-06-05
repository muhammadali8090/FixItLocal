import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

function authHeaders() {
  const token = localStorage.getItem('token');
  return { Authorization: `Bearer ${token}` };
}

export function fetchConversations() {
  return axios.get(`${API}/messages/conversations`, { headers: authHeaders() });
}

export function fetchMessages(techId) {
  return axios.get(`${API}/messages/conversations/${techId}`, { headers: authHeaders() });
}

export function sendMessage(techId, content) {
  return axios.post(`${API}/messages/conversations/${techId}`, { content }, { headers: authHeaders() });
}
