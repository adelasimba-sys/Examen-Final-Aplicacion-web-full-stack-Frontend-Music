import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const getAuthHeaders = (isFormData = false) => {
    const token = localStorage.getItem('access_token');
    const headers = {
        'Authorization': `Bearer ${token}`,
    };
    // Si NO es FormData, enviamos JSON. 
    // Si ES FormData, dejamos que el navegador ponga el Content-Type solo.
    if (!isFormData) {
        headers['Content-Type'] = 'application/json';
    }
    return { headers };
};

export async function fetchAlbums() {
    const response = await axios.get(`${API_BASE_URL}/albums/`);
    return response.data;
}

export async function getAlbum(id) {
    const response = await axios.get(`${API_BASE_URL}/albums/${id}/`);
    return response.data;
}

export async function createAlbum(data) {
    const response = await axios.post(`${API_BASE_URL}/albums/`, data, getAuthHeaders(true));
    return response.data;
}

export async function updateAlbum(id, data) {
    const response = await axios.put(`${API_BASE_URL}/albums/${id}/`, data, getAuthHeaders(true));
    return response.data;
}

export async function deleteAlbum(id) {
    await axios.delete(`${API_BASE_URL}/albums/${id}/`, getAuthHeaders());
}