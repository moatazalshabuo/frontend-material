import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:8000/api";


// 🟢 Helper: Set token to localStorage
export const setToken = () => {
  const token = localStorage.getItem("token");
  axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
};

// 🔵 GET request
export const apiGet = async (endpoint: string, params?: object) => {
  return axios.get(`${API_BASE_URL}/${endpoint}`, {
    params: params || {},
  });
};

// 🔵 POST request
export const apiPost = async (endpoint: string, data: object) => {
  return axios.post(`${API_BASE_URL}/${endpoint}`, data, {});
};
