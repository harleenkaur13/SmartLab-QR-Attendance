import express from "express";
import { registerUser, validateDevice } from "../controllers/authController.js";

const router = express.Router();

// Register new user
router.post("/register", registerUser);

// Validate device
router.post("/validate", validateDevice);

export default router;