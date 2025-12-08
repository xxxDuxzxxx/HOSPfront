import api from "../api/axiosConfig";

const BASE_URL = "/rooms";

export const getAllRooms = () => api.get(BASE_URL);

export const getRoomById = (id) => api.get(`${BASE_URL}/${id}`);

export const createRoom = (data) => api.post(BASE_URL, data);

export const updateRoom = (id, data) => api.put(`${BASE_URL}/${id}`, data);

export const deleteRoom = (id) => api.delete(`${BASE_URL}/${id}`);
