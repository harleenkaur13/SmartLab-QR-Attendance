import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";
import occupancyRoutes from "./routes/occupancyRoutes.js";
import autoCloseSessions from "./utils/autoCloseSessions.js";



dotenv.config(); // Load environment variables

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/occupancy", occupancyRoutes);
autoCloseSessions();


// Test route
app.get("/", (req, res) => {
  res.send("SmartLab API Running");
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});