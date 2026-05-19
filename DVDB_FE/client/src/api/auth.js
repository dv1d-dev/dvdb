import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "/api";

export const loginUser = async (email, password) => {
    const response = await axios.post(`${API_URL}/users/login`, { email, password }, {
        headers: {
            'Content-Type': 'application/json'
        }
    });
    return response.data;
};
export const signupUser = async (email, password) => {
    const response = await axios.post(`${API_URL}/users/register`, { email, password }, {
        headers: {
            'Content-Type': 'application/json'
        }
    });
    return response.data;
};