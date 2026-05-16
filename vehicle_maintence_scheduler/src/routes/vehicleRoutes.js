import express from "express";
import { optimizeVehicleSchedule } from "../controllers/vehicleController.js";

const router = express.Router();

router.get("/optimize", optimizeVehicleSchedule);

export default router;