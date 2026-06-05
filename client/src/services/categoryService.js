import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

export function fetchCategories() {
  return axios.get(`${API}/categories`);
}

export function createCategory(data, token) {
  return axios.post(`${API}/categories`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function updateCategory(id, data, token) {
  return axios.put(`${API}/categories/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function deleteCategory(id, token) {
  return axios.delete(`${API}/categories/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
