import axios from 'axios';

export const axiosInstance = axios.create({
    baseURL: 'http://127.0.0.1:8000/api', // Replace with your API base URL
});

// Set the default Authorization header for all requests made with this instance
axiosInstance.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, error => {
    return Promise.reject(error);
});

// Now, use axiosInstance for your authenticated requests
// axiosInstance.get('/protected-data').then(response => {
//     console.log(response.data);
// }).catch(error => {
//     console.error(error);
// });