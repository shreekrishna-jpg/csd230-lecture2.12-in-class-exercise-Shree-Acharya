import axios from 'axios';

const api = axios.create({
    baseURL: '/api'
});

/*
 * Automatically attach the JWT token to requests.
 */
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

/*
 * Handle expired or invalid authentication.
 */
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (
            error.response &&
            (error.response.status === 401 ||
                error.response.status === 403)
        ) {
            console.warn(
                'Token expired or the request was forbidden.'
            );

            localStorage.removeItem('token');
            window.location.href = '/?expired=true';
        }

        return Promise.reject(error);
    }
);

export default api;