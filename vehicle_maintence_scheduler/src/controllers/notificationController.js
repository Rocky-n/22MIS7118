import { getNotifications } from "../services/notificationService.js";
import { getTopNotifications } from "../algorithms/priorityQueue.js";

export const getAllNotifications = async (req, res) => {
    try {
        const notifications = await getNotifications();

        res.status(200).json({
            success: true,
            total: notifications.length,
            notifications
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getPriorityNotifications = async (req, res) => {
    try {
        const notifications = await getNotifications();

        const topNotifications = getTopNotifications(notifications);

        res.status(200).json({
            success: true,
            total: topNotifications.length,
            topNotifications
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};