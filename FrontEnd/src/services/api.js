
import axios from "axios";

const baseURL = "http://localhost:5000/api";

const api = axios.create({
    baseURL,
    headers: {
        "Content-Type": "application/json"
    }
});

let refreshPromise = null;

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("accessToken");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (
            error.response?.status !== 401 ||
            originalRequest._retry ||
            originalRequest.url.includes("/users/login") ||
            originalRequest.url.includes("/users/refresh")
        ) {
            return Promise.reject(error);
        }

        const refreshToken = localStorage.getItem("refreshToken");

        if (!refreshToken) {
            localStorage.removeItem("accessToken");
            localStorage.removeItem("user");
            window.location.href = "/login";

            return Promise.reject(error);
        }

        originalRequest._retry = true;

        try {
            if (!refreshPromise) {
                refreshPromise = axios.post(
                    `${baseURL}/users/refresh`,
                    { refreshToken }
                ).then((response) => {
                    const newToken = response.data.accessToken;

                    localStorage.setItem("accessToken", newToken);

                    return newToken;
                }).finally(() => {
                    refreshPromise = null;
                });
            }

            const newToken = await refreshPromise;

            originalRequest.headers.Authorization = `Bearer ${newToken}`;

            return api(originalRequest);

        } catch (refreshError) {
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
            localStorage.removeItem("user");

            window.location.href = "/login";

            return Promise.reject(refreshError);
        }
    }
);

export default api;
