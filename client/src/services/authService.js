import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

export function loginUser(data) {
  return axios.post(`${API}/auth/login`, data);
}

export function registerUser(data) {
  return axios.post(`${API}/auth/register`, data);
}

export function getMe() {
  const token = localStorage.getItem('token');
  return axios.get(`${API}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
