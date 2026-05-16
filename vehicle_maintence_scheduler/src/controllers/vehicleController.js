import { getDepots, getVehicles } from "../services/vehicleService.js";
import { optimizeVehicles } from "../algorithms/knapsackScheduler.js";

export const optimizeVehicleSchedule = async (req, res) => {
    try {
        const depots = await getDepots();
        const vehicles = await getVehicles();

        const results = [];

        for (const depot of depots) {
            const optimized = optimizeVehicles(
                vehicles,
                depot.MechanicHours
            );

            results.push({
                depotID: depot.ID,
                mechanicHours: depot.MechanicHours,
                ...optimized
            });
        }

        res.status(200).json({
            success: true,
            results
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};