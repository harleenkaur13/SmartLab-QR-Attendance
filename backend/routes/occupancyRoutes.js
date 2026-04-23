import express from "express";
import { getOccupancy } from "../controllers/occupancyController.js";

const router = express.Router();

router.get("/:labId", getOccupancy);

export default router;