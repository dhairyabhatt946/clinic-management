import axios from "axios";
import { BASE_URL } from "./api";

export const doctorService = {
    getQueue: async () => {
        const response = await axios.get(`${BASE_URL}/doctor/queue`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });

        return response;
    },

    addReports: async (id, credentials) => {
        const response = await axios.post(`${BASE_URL}/reports/${id}`, credentials, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });

        return response;
    }
}