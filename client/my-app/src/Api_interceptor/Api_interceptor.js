import axios from "axios";
import { toast } from 'react-hot-toast';


const axiosInterceptor = axios.create({
    baseURL: 'http://localhost:8080/api',
});

// Request Interceptor
axiosInterceptor.interceptors.request.use(
    async (config) => {
        if (!(config.data instanceof FormData)) {
            config.headers['Accept'] = 'application/json';
            config.headers['Content-Type'] = 'application/json';
        }

        if (localStorage.getItem('token')) {
            config.headers['Authorization'] = 'Bearer ' + localStorage.getItem('token');
        }

        return config;
    },
    function (error) {
        console.log('error in interceptor request', error);
        return Promise.reject(error);
    }
);

// Response Interceptor
axiosInterceptor.interceptors.response.use(
    function (response) {
        return response;
    },
    function (error) {
        if (error.response.status === 401) {
            window.location.href = '/';
            localStorage.removeItem("token");
            localStorage.removeItem("user_details");
            toast.error('Login Now');
        }

        return Promise.reject(error);
    }
);

const api = {
    // get url use
    get(url) {
        return axiosInterceptor.get(url);
    },
    // post url use
    post(url, data) {
        return axiosInterceptor.post(url, data);
    },
    // put url use
    put(url, data) {
        return axiosInterceptor.put(url, data);
    },
    // delete url use
    delete(url) {
        return axiosInterceptor.delete(url);
    },
};

export default api;
