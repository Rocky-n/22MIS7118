import { getDepots, getVehicles } from "../services/vehicleService.js";
import { optimizeVehicles } from "../algorithms/knapsackScheduler.js";
import Log from "../utils/logger.js";

export const optimizeVehicleSchedule = async (req, res) => {
    try {
        await Log(
            "backend",
            "info",
            "controller",
            "Vehicle optimization started"
        );

        const depots = await getDepots();

        const vehicles = await getVehicles();

        const results = [];

        for (const depot of depots) {
            await Log(
                "backend",
                "info",
                "controller",
                `Optimizing depot ${depot.ID}`
            );

const optimized = await optimizeVehicles(                vehicles,
                depot.MechanicHours
            );

            results.push({
                depotID: depot.ID,
                mechanicHours: depot.MechanicHours,
                ...optimized
            });
        }

        await Log(
            "backend",
            "info",
            "controller",
            "Vehicle optimization completed"
        );

        res.status(200).json({
            success: true,
            results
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