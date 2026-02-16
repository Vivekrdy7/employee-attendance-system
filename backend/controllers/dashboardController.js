const Attendance = require("../models/Attendance");
const User = require("../models/User");
const moment = require("moment");

/* EMPLOYEE DASHBOARD */
exports.employeeDashboard = async (req, res) => {
  const userId = req.user._id || req.user.id;

  const today = moment().format("YYYY-MM-DD");
  const monthStart = moment().startOf("month").format("YYYY-MM-DD");

  const todayRecord = await Attendance.findOne({ userId, date: today });

  const monthRecords = await Attendance.find({
    userId,
    date: { $gte: monthStart }
  });

  let present = 0, absent = 0, late = 0, halfDay = 0, totalHours = 0;

  monthRecords.forEach(r => {
    if (r.status === "Present") present++;
    if (r.status === "Late") late++;
    if (r.status === "Half Day") halfDay++;
    // Absent is tricky unless we generate records for absent days. 
    // For now, let's just count based on business days passed? 
    // Or just rely on frontend to calculate "Absent" based on (Days Passed - Present - Late - HalfDay)
    // Let's stick to what we have in DB for now.

    totalHours += parseFloat(r.workHours || 0);
  });

  const last7 = await Attendance.find({ userId })
    .sort({ date: -1 })
    .limit(7);

  res.json({
    todayStatus: todayRecord ? (todayRecord.checkOut ? "Checked Out" : "Checked In") : "Not Checked In",
    stats: {
      present,
      late,
      halfDay,
      totalHours: totalHours.toFixed(2)
    },
    last7
  });
};


/* MANAGER DASHBOARD */
exports.managerDashboard = async (req, res) => {
  const totalEmployees = await User.countDocuments({ role: "employee" });
  const today = moment().format("YYYY-MM-DD");

  // 1. Today's Stats
  const todayRecords = await Attendance.find({ date: today }).populate("userId", "name department");

  let presentCount = 0;
  let lateCount = 0;
  let halfDayCount = 0;

  todayRecords.forEach(r => {
    if (r.status === "Present") presentCount++;
    if (r.status === "Late") lateCount++;
    if (r.status === "Half Day") halfDayCount++;
  });

  const absentCount = totalEmployees - todayRecords.length;

  // 2. Absent Employees List
  const presentUserIds = todayRecords.map(r => r.userId._id);
  const absentEmployees = await User.find({
    role: "employee",
    _id: { $nin: presentUserIds }
  }).select("name email department");

  // 3. Weekly Trend (Last 7 Days)
  const last7DaysStart = moment().subtract(6, 'days').format("YYYY-MM-DD");
  const last7DaysRecords = await Attendance.find({ date: { $gte: last7DaysStart } });

  // Group by date
  const weeklyTrend = {};
  for (let i = 0; i < 7; i++) {
    const d = moment().subtract(i, 'days').format("YYYY-MM-DD");
    weeklyTrend[d] = { present: 0, late: 0, halfDay: 0, absent: 0 };
  }

  last7DaysRecords.forEach(r => {
    if (weeklyTrend[r.date]) {
      if (r.status === "Present") weeklyTrend[r.date].present++;
      if (r.status === "Late") weeklyTrend[r.date].late++;
      if (r.status === "Half Day") weeklyTrend[r.date].halfDay++;
    }
  });

  // 4. Department Stats
  const departmentStats = await Attendance.aggregate([
    { $match: { date: today } },
    { $group: { _id: "$department", count: { $sum: 1 } } }
  ]);
  // Populate with 0 for departments with no attendance if needed, but this is a good start.

  res.json({
    totalEmployees,
    todayStats: {
      present: presentCount,
      late: lateCount,
      halfDay: halfDayCount,
      absent: absentCount
    },
    absentEmployees,
    weeklyTrend,
    departmentStats
  });
};
