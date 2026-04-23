import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    labId: {
      type: String,
      required: true
    },
    entryTime: {
      type: Date,
      required: true
    },
    exitTime: {
      type: Date,
      default: null
    },
    exitType: {
      type: String,
      enum: ["MANUAL", "AUTO"],
      default: "MANUAL"
    }
  },
  { timestamps: true }
);

const Attendance = mongoose.model("Attendance", attendanceSchema);

export default Attendance;