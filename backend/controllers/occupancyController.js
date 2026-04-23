import Attendance from "../models/Attendance.js";

export const getOccupancy = async (req, res) => {
  try {
    const { labId } = req.params;

    if (!labId) {
        return res.status(400).json({
            message: "labId is required"
        });
    }

    // Count active sessions
    const count = await Attendance.countDocuments({
      labId,
      exitTime: null
    });

    res.json({
      labId,
      occupancy: count
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};