const Attendance = require("../models/Attendance");
const User = require("../models/User");
const moment = require("moment");

exports.checkIn = async (req, res) => {
  const userId = req.user._id || req.user.id; // handle both cases
  const today = moment().format("YYYY-MM-DD");
  const now = moment();

  // 1. Prevent multiple check-ins
  const existingRecord = await Attendance.findOne({ userId, date: today });
  if (existingRecord) {
    return res.status(400).json({ message: "You have already checked in today." });
  }

  // 2. Determine status
  // Policy: Late if after 10:00 AM
  let status = "Present";
  if (now.hour() >= 10 && now.minute() > 0) status = "Late"; // strict > 10:00

  try {
    const record = await Attendance.create({
      userId,
      date: today,
      checkIn: now.format("HH:mm:ss"),
      status,
      department: req.user.department
    });
    res.json(record);
  } catch (err) {
    res.status(500).json({ message: "Server error during check-in" });
  }
};

exports.checkOut = async (req, res) => {
  const userId = req.user._id || req.user.id;
  const today = moment().format("YYYY-MM-DD");
  const now = moment();

  const record = await Attendance.findOne({ userId, date: today });

  if (!record) return res.status(400).json({ message: "You have not checked in today." });
  if (record.checkOut) return res.status(400).json({ message: "You have already checked out." });

  record.checkOut = now.format("HH:mm:ss");

  // Calculate work hours
  const checkInTime = moment(record.checkIn, "HH:mm:ss");
  const duration = moment.duration(now.diff(checkInTime));
  const hours = duration.asHours();

  record.workHours = hours.toFixed(2);

  // Policy: Half Day if < 4 hours (optional, based on requirements)
  if (hours < 4) {
    // Keep 'Late' if they were late, otherwise 'Half Day'? 
    // User requirement: Orange (Half Day). Let's maximize punishment or be fair?
    // If late AND < 4 hours, it's probably worse. 
    // Let's just set it to Half Day if it was Present.
    if (record.status === "Present") record.status = "Half Day";
  }

  await record.save();
  res.json(record);
};

// [NEW] Get Attendance History (for Calendar & History Page)
exports.getHistory = async (req, res) => {
  const userId = req.user._id || req.user.id;
  const { month, year } = req.query;

  let query = { userId };

  if (month && year) {
    // Filter by regex on date string "YYYY-MM-DD" -> starts with "YYYY-MM"
    // Note: Month is 1-indexed in query usually? Let's assume frontend sends "02", "2026"
    const datePrefix = `${year}-${month}`;
    query.date = { $regex: new RegExp(`^${datePrefix}`) };
  }

  const records = await Attendance.find(query).sort({ date: -1 });
  res.json(records);
};

// [NEW] Get All Attendance (For Manager)
exports.getAllAttendance = async (req, res) => {
  const { date, employeeId, status } = req.query;

  let query = {};

  if (date) query.date = date; // "YYYY-MM-DD"
  if (employeeId) query.userId = employeeId;
  if (status) query.status = status;

  // Populate user details
  const records = await Attendance.find(query)
    .populate("userId", "name email department")
    .sort({ date: -1 });

  res.json(records);
};
