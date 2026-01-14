import axios from "axios";
import { baseUrl } from "../api";



let axiosInstance = axios.create({
    baseURL: baseUrl,
});

axiosInstance.interceptors.request.use(
    async function (config) {
        const token = sessionStorage.getItem("token") || localStorage.getItem("token");
        // console.log("token",token);
        if (token) {
            config.headers["x-access-token"] = token;

        }
        return config;
    },
    function (err) {
        return Promise.reject(err);
    }
);

export default axiosInstance;