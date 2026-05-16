import axios from "axios";
import getAuthToken from "./auth.js";

const BASE_URL = "http://4.224.186.213/evaluation-service";

export const fetchDepots = async () => {
    const token = await getAuthToken();

    const response = await axios.get(`${BASE_URL}/depots`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};

export const fetchVehicles = async () => {
    const token = await getAuthToken();

    const response = await axios.get(`${BASE_URL}/vehicles`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};

export const fetchNotifications = async () => {
    const token = await getAuthToken();

    const response = await axios.get(`${BASE_URL}/notifications`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};