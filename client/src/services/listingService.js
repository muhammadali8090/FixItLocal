import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

export function fetchListings(params) {
  return axios.get(`${API}/listings`, { params });
}

export function fetchListingById(id) {
  return axios.get(`${API}/listings/${id}`);
}

export function submitListing(data) {
  return axios.post(`${API}/listings`, data);
}

export function updateListing(id, data, token) {
  return axios.put(`${API}/listings/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function deleteListing(id, token) {
  return axios.delete(`${API}/listings/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function claimListing(id, token) {
  return axios.post(`${API}/listings/${id}/claim`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function createMyListing(data, token) {
  return axios.post(`${API}/listings/my`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function fetchMyListing(token) {
  return axios.get(`${API}/listings/mine`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function updateMyListing(id, data, token) {
  return axios.patch(`${API}/listings/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function updateListingStatus(id, status, token) {
  return axios.patch(`${API}/admin/listings/${id}/status`, { status }, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export function fetchAdminListings(status, token) {
  return axios.get(`${API}/admin/listings`, {
    headers: { Authorization: `Bearer ${token}` },
    params: { status },
  });
}
