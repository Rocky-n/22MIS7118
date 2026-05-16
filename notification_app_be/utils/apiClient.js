import axios from "axios";

import getAuthToken from "./auth.js";

import Log from "./logger.js";

const BASE_URL =
    "http://20.244.56.144/evaluation-service";

export const fetchNotifications =
    async () => {

        try {

            await Log(
                "backend",
                "info",
                "service",
                "Calling notifications API"
            );

            const token =
                await getAuthToken();

            const response = await axios.get(
                `${BASE_URL}/notifications`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            await Log(
                "backend",
                "info",
                "service",
                "Notifications API success"
            );

            return response.data;

        } catch (error) {

            await Log(
                "backend",
                "error",
                "service",
                "Notifications API failed"
            );

            throw error;
        }
    };