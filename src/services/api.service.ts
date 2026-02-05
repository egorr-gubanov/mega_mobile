import axios, { AxiosInstance, AxiosError } from 'axios';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

const apiClient: AxiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

apiClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        if (error.response) {
            console.error('API Error Status:', error.response.status);
            console.error('API Error Data:', error.response.data);
        } else if (error.request) {
            console.error('API No Response:', error.request);
        } else {
            console.error('API Error Message:', error.message);
        }
        return Promise.reject(error);
    }
);