import cron from "node-cron";
import Attendance from "../models/Attendance.js";

const autoCloseSessions = () => {
  
  // Runs every day at 8 PM
  cron.schedule("0 20 * * *", async () => {
    console.log("Running auto session closure...");

    try {
      // Find all active sessions
      const activeSessions = await Attendance.find({
        exitTime: null
      });

      for (let session of activeSessions) {
        session.exitTime = new Date();
        session.exitType = "AUTO";

        await session.save();
      }

      console.log(`Closed ${activeSessions.length} sessions`);

    } catch (error) {
      console.error("Auto close error:", error.message);
    }
  });

};

export default autoCloseSessions;