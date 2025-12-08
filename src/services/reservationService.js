import api from "../api/axiosConfig";

const BASE_URL = "/reservations";

export const getAllReservations = () => api.get(BASE_URL);

export const getReservationById = (id) => api.get(`${BASE_URL}/${id}`);

export const createReservation = (data) => api.post(BASE_URL, data);

export const updateReservation = (id, data) =>
    api.put(`${BASE_URL}/${id}`, data);

export const deleteReservation = (id) =>
    api.delete(`${BASE_URL}/${id}`);
