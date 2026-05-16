import { fetchNotifications } from "../utils/apiClient.js";

export const getNotifications = async () => {
    const data = await fetchNotifications();
    return data.notifications;
};