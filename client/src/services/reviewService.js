import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

function authHeaders() {
  const token = localStorage.getItem('token');
  return { Authorization: `Bearer ${token}` };
}

export function fetchReviewsByTech(techId) {
  return axios.get(`${API}/reviews/technician/${techId}`);
}

export function submitReview(techId, data) {
  return axios.post(`${API}/reviews/technician/${techId}`, data, { headers: authHeaders() });
}

export function updateReview(id, data, token) {
  return axios.put(`${API}/reviews/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function deleteReview(id, token) {
  return axios.delete(`${API}/reviews/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function fetchAllReviews(token) {
  return axios.get(`${API}/admin/reviews`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
