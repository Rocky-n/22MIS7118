import { fetchDepots, fetchVehicles } from "../utils/apiClient.js";

export const getDepots = async () => {
    const data = await fetchDepots();
    return data.depots;
};

export const getVehicles = async () => {
    const data = await fetchVehicles();
    return data.vehicles;
};