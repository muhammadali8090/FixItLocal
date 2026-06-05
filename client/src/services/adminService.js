import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

function authHeaders() {
  const token = localStorage.getItem('token');
  return { Authorization: `Bearer ${token}` };
}

export function fetchAdminListings(status) {
  return axios.get(`${API}/admin/listings`, {
    headers: authHeaders(),
    params: { status },
  });
}

export function updateListingStatus(id, status) {
  return axios.patch(`${API}/admin/listings/${id}/status`, { status }, { headers: authHeaders() });
}

export function fetchAllReviews() {
  return axios.get(`${API}/admin/reviews`, { headers: authHeaders() });
}

export function fetchStats() {
  return axios.get(`${API}/admin/stats`, { headers: authHeaders() });
}
