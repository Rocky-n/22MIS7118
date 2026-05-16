import { fetchNotifications }
    from "../utils/apiClient.js";

import Log from "../utils/logger.js";

export const getNotifications =
    async () => {

        try {

            await Log(
                "backend",
                "info",
                "service",
                "Fetching notifications from API"
            );

            const data =
                await fetchNotifications();

            await Log(
                "backend",
                "info",
                "service",
                "Notifications fetched successfully"
            );

            return data.notifications || data;

        } catch (error) {

            await Log(
                "backend",
                "error",
                "service",
                error.message
            );

            throw error;
        }
    };