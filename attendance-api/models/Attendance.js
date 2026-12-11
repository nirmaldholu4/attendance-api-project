const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
  {
    faculty: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Faculty",
      required: true
    },
    dateKey: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ["Present", "Absent"],
      default: "Present"
    }
  },
  { timestamps: true }
);

// One attendance record per faculty member per date.
attendanceSchema.index({ faculty: 1, dateKey: 1 }, { unique: true });

module.exports = mongoose.model("Attendance", attendanceSchema);
