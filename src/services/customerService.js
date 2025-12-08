import api from "../api/axiosConfig";

const BASE_URL = "/customers";

export const getAllCustomers = () => api.get(BASE_URL);

export const getCustomerById = (id) => api.get(`${BASE_URL}/${id}`);

export const createCustomer = (data) => api.post(BASE_URL, data);

export const updateCustomer = (id, data) => api.put(`${BASE_URL}/${id}`, data);

export const deleteCustomer = (id) => api.delete(`${BASE_URL}/${id}`);
