import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export async function fetchArtists() {
  const response = await axios.get(`${API_BASE_URL}/artists/`);
  return response.data;
}

export async function getArtist(id) {
  const response = await axios.get(`${API_BASE_URL}/artists/${id}/`);
  return response.data;
}

export async function createArtist(data) {

  const response = await axios.post(`${API_BASE_URL}/artists/`, data);
  return response.data;
}

export async function updateArtist(id, data) {
  const response = await axios.put(`${API_BASE_URL}/artists/${id}/`, data);
  return response.data;
}

export async function deleteArtist(id) {
  await axios.delete(`${API_BASE_URL}/artists/${id}/`);
}