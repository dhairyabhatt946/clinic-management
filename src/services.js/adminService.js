import axios from "axios"
import { BASE_URL } from "./api"

export const adminService = {
    getAll: async () => {
        const response = await axios.get(`${BASE_URL}/admin/users`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });

        return response;
    },

    create: async (credentials) => {
        const response = await axios.post(`${BASE_URL}/admin/users`, credentials, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });

        return response;
    }
}