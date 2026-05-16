import express from "express";

import {
    getAllNotifications,
    getPriorityNotifications
} from "../controllers/notificationController.js";

const router = express.Router();

router.get("/", getAllNotifications);

router.get("/priority", getPriorityNotifications);

export default router;