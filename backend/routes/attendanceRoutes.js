import express from "express";
import { scanQR, getAttendanceLogs } from "../controllers/attendanceController.js";

const router = express.Router();

router.post("/scan", scanQR);
router.get("/logs", getAttendanceLogs);

export default router;