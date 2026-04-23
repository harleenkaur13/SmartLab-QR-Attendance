import Attendance from "../models/Attendance.js";
import User from "../models/User.js";

export const scanQR = async (req, res) => {
  try {
    const { deviceId, labId } = req.body;
    if (!deviceId || !labId) {
        return res.status(400).json({
            message: "deviceId and labId are required"
        });
    }

    // 1️⃣ Validate user using deviceId
    const user = await User.findOne({ deviceId });

    if (!user) {
      return res.status(401).json({
        message: "Invalid device"
      });
    }

    // 2️⃣ Check if user already has active session
    const activeSession = await Attendance.findOne({
      userId: user._id,
      exitTime: null
    });

    // COOLDOWN TIME (in ms)
    const COOLDOWN = 10 * 1000; // 10 seconds

    // Get last attendance record (latest)
    const lastRecord = await Attendance.findOne({
    userId: user._id
    }).sort({ createdAt: -1 });

    if (lastRecord) {
    const lastTime = lastRecord.exitTime || lastRecord.entryTime;
    const currentTime = new Date();

    const diff = currentTime - lastTime;

    if (diff < COOLDOWN) {
        return res.status(400).json({
        message: "Please wait before scanning again"
        });
    }
    }

    // 3️⃣ ENTRY CASE
    if (!activeSession) {
      const newRecord = await Attendance.create({
        userId: user._id,
        labId,
        entryTime: new Date()
      });

      return res.json({
        message: "Entry recorded",
        type: "ENTRY",
        record: newRecord
      });
    }

    // 4️⃣ EXIT CASE
    activeSession.exitTime = new Date();
    activeSession.exitType = "MANUAL";

    await activeSession.save();

    return res.json({
      message: "Exit recorded",
      type: "EXIT",
      record: activeSession
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};

export const getAttendanceLogs = async (req, res) => {
  try {
    const logs = await Attendance.find()
      .populate("userId", "name rollNumber")
      .sort({ createdAt: -1 });

    res.json(logs);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching logs"
    });
  }
};