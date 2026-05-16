import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import vehicleRoutes from "./src/routes/vehicleRoutes.js";
import notificationRoutes from "./src/routes/notificationRoutes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Backend Server Running"
    });
});

app.use("/api/vehicles", vehicleRoutes);
app.use("/api/notifications", notificationRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});