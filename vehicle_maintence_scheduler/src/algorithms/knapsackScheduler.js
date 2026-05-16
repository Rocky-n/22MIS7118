import Log from "../utils/logger.js";

export const optimizeVehicles = async (
    vehicles,
    mechanicHours
) => {
    try {
        await Log(
            "backend",
            "info",
            "service",
            "Running knapsack optimization algorithm"
        );

        const n = vehicles.length;

        const dp = Array(n + 1)
            .fill()
            .map(() =>
                Array(mechanicHours + 1).fill(0)
            );

        for (let i = 1; i <= n; i++) {
            const duration = vehicles[i - 1].Duration;
            const impact = vehicles[i - 1].Impact;

            for (let w = 0; w <= mechanicHours; w++) {
                if (duration <= w) {
                    dp[i][w] = Math.max(
                        impact +
                            dp[i - 1][w - duration],
                        dp[i - 1][w]
                    );
                } else {
                    dp[i][w] = dp[i - 1][w];
                }
            }
        }

        let w = mechanicHours;

        const selectedVehicles = [];

        for (let i = n; i > 0 && w > 0; i--) {
            if (dp[i][w] !== dp[i - 1][w]) {
                selectedVehicles.push(
                    vehicles[i - 1]
                );

                w -= vehicles[i - 1].Duration;
            }
        }

        const totalDuration =
            selectedVehicles.reduce(
                (sum, vehicle) =>
                    sum + vehicle.Duration,
                0
            );

        await Log(
            "backend",
            "info",
            "service",
            "Vehicle optimization completed successfully"
        );

        return {
            selectedVehicles,
            totalImpact: dp[n][mechanicHours],
            totalDuration
        };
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