import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL || "/api"}/profile`;

export const getUser = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`, {
        headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('token') || ''
        }
    });
    return response.data;
};

export const updateUser = async (id, name, password) => {
    const response = await axios.put(`${API_URL}/${id}`, {name, password}, {
        headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('token') || ''
        }
    });
    return response.data;
}

export const getUserByWallet = async (id) => {
    const response = await axios.get(`${API_URL}/wallets/${id}/user`, {
        headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('token') || ''
        }
    });
    return response.data;
};

export const getWallets = async (id) => {
    const response = await axios.get(`${API_URL}/${id}/wallets`, {
        headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('token') || ''
        }
    });
    return response.data;
}

export const getWalletById = async (walletId) => {
    const response = await axios.get(`${API_URL}/wallets/${walletId}`, {
        headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('token') || ''
        }
    });
    return response.data;
}

export const getAllTransactions = async (id) => {
    const response = await axios.get(`${API_URL}/${id}/transactions`, {
        headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('token') || ''
        }
    });
    return response.data;
}

export const getAllRequests = async (id) => {
    const response = await axios.get(`${API_URL}/${id}/requests`, {
        headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('token') || ''
        }
    });
    return response.data;
}

export const createWallet = async (id, name, type) => {
    const response = await axios.post(`${API_URL}/${id}/wallets`, { name, type }, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('token') || ''
        }
    });
    return response.data;
}

export const updateWallet = async (walletId, data) => {
    const response = await axios.patch(`${API_URL}/wallets/${walletId}`, data, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('token') || ''
        }
    });
    return response.data;
}

export const deleteWallet = async (walletId) => {
    console.log('walletId:', walletId);
    const response = await axios.delete(`${API_URL}/wallets/${walletId}`, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('token') || ''
        }
    });
    return response.data;
}

export const getTransactionsFromWallet = async (walletId) => {
    const response = await axios.get(`${API_URL}/wallets/${walletId}/transactions`, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('token') || ''
        }
    });
    return response.data;
}

export const addTransaction = async (walletId, data) => {
    const response = await axios.post(`${API_URL}/wallets/${walletId}/transactions`, data, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('token') || ''
        }
    });
    return response.data;
}

/**---Request API calls---**/

export const addRequest = async (walletId, data) => {
    const response = await axios.post(`${API_URL}/requests/${walletId}`, data, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('token') || ''
        }
    });
    return response.data;
}

export const getRequest = async (requestId) => {
    const response = await axios.get(`${API_URL}/requests/${requestId}`, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('token') || ''
        }
    });
    return response.data;
}

export const deleteRequest = async (requestId) => {
    const response = await axios.delete(`${API_URL}/requests/${requestId}`, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('token') || ''
        }
    });
    return response.data;
}

