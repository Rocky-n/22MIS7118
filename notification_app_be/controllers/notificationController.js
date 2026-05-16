import { getNotifications } from "../services/notificationService.js";

import { getTopNotifications } from "../algorithms/priorityQueue.js";

import Log from "../utils/logger.js";

export const getAllNotifications = async (req, res) => {
    try {

        await Log(
            "backend",
            "info",
            "controller",
            "Fetching all notifications"
        );

        const notifications =
            await getNotifications();

        await Log(
            "backend",
            "info",
            "controller",
            "Notifications fetched successfully"
        );

        res.status(200).json({
            success: true,
            total: notifications.length,
            notifications
        });

    } catch (error) {

        await Log(
            "backend",
            "error",
            "controller",
            error.message
        );

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getPriorityNotifications =
    async (req, res) => {

        try {

            await Log(
                "backend",
                "info",
                "controller",
                "Generating top priority notifications"
            );

            const notifications =
                await getNotifications();

            const topNotifications =
                await getTopNotifications(
                    notifications
                );

            await Log(
                "backend",
                "info",
                "controller",
                "Priority notifications generated"
            );

            res.status(200).json({
                success: true,
                total: topNotifications.length,
                topNotifications
            });

        } catch (error) {

            await Log(
                "backend",
                "error",
                "controller",
                error.message
            );

            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };