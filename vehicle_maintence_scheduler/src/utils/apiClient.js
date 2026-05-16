import axios from "axios";
import getAuthToken from "./auth.js";
import Log from "./logger.js";

const BASE_URL = "http://20.244.56.144/evaluation-service";

export const fetchDepots = async () => {
    try {
        await Log(
            "backend",
            "info",
            "service",
            "Fetching depot data"
        );

        const token = await getAuthToken();

        const response = await axios.get(`${BASE_URL}/depots`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        await Log(
            "backend",
            "info",
            "service",
            "Depot data fetched successfully"
        );

        return response.data;
    } catch (error) {
        await Log(
            "backend",
            "error",
            "service",
            "Failed to fetch depots"
        );

        throw error;
    }
};

export const fetchVehicles = async () => {
    try {
        await Log(
            "backend",
            "info",
            "service",
            "Fetching vehicle data"
        );

        const token = await getAuthToken();

        const response = await axios.get(`${BASE_URL}/vehicles`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        await Log(
            "backend",
            "info",
            "service",
            "Vehicle data fetched successfully"
        );

        return response.data;
    } catch (error) {
        await Log(
            "backend",
            "error",
            "service",
            "Failed to fetch vehicles"
        );

        throw error;
    }
};

export const fetchNotifications = async () => {
    try {
        await Log(
            "backend",
            "info",
            "service",
            "Fetching notifications"
        );

        const token = await getAuthToken();

        const response = await axios.get(
            `${BASE_URL}/notifications`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        await Log(
            "backend",
            "info",
            "service",
            "Notifications fetched successfully"
        );

        return response.data;
    } catch (error) {
        await Log(
            "backend",
            "error",
            "service",
            "Failed to fetch notifications"
        );

        throw error;
    }
};