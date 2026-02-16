const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  date: String,
  checkIn: String,
  checkOut: String,

  status: {
    type: String,
    enum: ["Present", "Late", "Half Day"],
    default: "Present"
  },

  workHours: {
    type: Number,
    default: 0
  },

  department: String
});

module.exports = mongoose.model("Attendance", attendanceSchema);
