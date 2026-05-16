import Log from "../utils/logger.js";

const typeWeights = {
    Placement: 30,
    Result: 20,
    Event: 10
};

const calculatePriorityScore =
    (notification) => {

        const typeScore =
            typeWeights[notification.Type] || 0;

        const createdTime = new Date(
            notification.Timestamp
        ).getTime();

        const now = Date.now();

        const ageInMinutes =
            (now - createdTime) / (1000 * 60);

        const recencyScore =
            Math.max(0, 20 - ageInMinutes);

        return typeScore + recencyScore;
    };

export const getTopNotifications =
    async (notifications, limit = 10) => {

        try {

            await Log(
                "backend",
                "info",
                "service",
                "Calculating notification priorities"
            );

            const prioritized =
                notifications.map(
                    (notification) => ({
                        ...notification,
                        priorityScore:
                            calculatePriorityScore(
                                notification
                            )
                    })
                );

            prioritized.sort(
                (a, b) =>
                    b.priorityScore -
                    a.priorityScore
            );

            const topNotifications =
                prioritized.slice(0, limit);

            await Log(
                "backend",
                "info",
                "service",
                "Top notifications generated"
            );

            return topNotifications;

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