import api from "../api/axiosConfig";

const BASE_URL = "/services";

export const getAllHotelServices = () => api.get(BASE_URL);

export const getHotelServiceById = (id) => api.get(`${BASE_URL}/${id}`);

export const createHotelService = (data) => api.post(BASE_URL, data);

export const updateHotelService = (id, data) =>
    api.put(`${BASE_URL}/${id}`, data);

export const deleteHotelService = (id) =>
    api.delete(`${BASE_URL}/${id}`);
