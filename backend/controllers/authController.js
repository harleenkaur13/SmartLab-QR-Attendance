import User from "../models/User.js";
import generateDeviceId from "../utils/generateDeviceId.js";


// 🟢 REGISTER USER
export const registerUser = async (req, res) => {
  try {
    const { name, rollNumber, email, role } = req.body;
    role: role || "student"
    if (!name || !rollNumber || !email) {
        return res.status(400).json({
        message: "All fields are required"
        });
    }

    // Check if user already exists
    let user = await User.findOne({ rollNumber });

    if (user) {
        return res.status(400).json({
            message: "User with this roll number already exists"
        });
    }

    // Generate deviceId
    const deviceId = generateDeviceId();

    // Create new user
    user = await User.create({
      name,
      rollNumber,
      email,
      deviceId
    });

    // Send deviceId to frontend
    res.status(201).json({
      message: "User registered",
      deviceId
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};



// 🟢 VALIDATE DEVICE
export const validateDevice = async (req, res) => {
  try {
    const { deviceId } = req.body;

    const user = await User.findOne({ deviceId });

    if (!user) {
      return res.status(401).json({
        valid: false,
        message: "Invalid device"
      });
    }

    res.json({
      valid: true,
      user
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
};