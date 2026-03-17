import axios from "axios";

export const BASE_URL = "https://cmsback.sampaarsh.cloud";

export const login = (credentials) => {
    return axios.post(`${BASE_URL}/auth/login`, credentials);
}