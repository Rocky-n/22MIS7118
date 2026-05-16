const typeWeights = {
    Placement: 30,
    Result: 20,
    Event: 10
};

const calculatePriorityScore = (notification) => {
    const typeScore = typeWeights[notification.Type] || 0;

    const createdTime = new Date(notification.Timestamp).getTime();
    const now = Date.now();

    const ageInMinutes = (now - createdTime) / (1000 * 60);

    const recencyScore = Math.max(0, 20 - ageInMinutes);

    return typeScore + recencyScore;
};

export const getTopNotifications = (notifications, limit = 10) => {
    const prioritized = notifications.map((notification) => ({
        ...notification,
        priorityScore: calculatePriorityScore(notification)
    }));

    prioritized.sort((a, b) => b.priorityScore - a.priorityScore);

    return prioritized.slice(0, limit);
};