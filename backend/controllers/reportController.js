const Attendance = require("../models/Attendance");
const { Parser } = require("json2csv");

exports.exportCSV = async (req, res) => {
  const { startDate, endDate, employeeId } = req.query;

  let query = {};

  if (startDate && endDate) {
    query.date = { $gte: startDate, $lte: endDate };
  } else if (startDate) {
    query.date = { $gte: startDate };
  } else if (endDate) {
    query.date = { $lte: endDate };
  }

  if (employeeId) {
    query.userId = employeeId;
  }

  try {
    const records = await Attendance.find(query).populate("userId", "name email department");

    if (records.length === 0) {
      return res.status(404).json({ message: "No records found for the given criteria" });
    }

    const data = records.map(r => ({
      Name: r.userId ? r.userId.name : "Unknown",
      Email: r.userId ? r.userId.email : "Unknown",
      Department: r.userId ? r.userId.department : r.department,
      Date: r.date,
      CheckIn: r.checkIn,
      CheckOut: r.checkOut || "-",
      Status: r.status,
      WorkHours: r.workHours || 0
    }));

    const parser = new Parser();
    const csv = parser.parse(data);

    res.header("Content-Type", "text/csv");
    res.attachment("attendance-report.csv");
    res.send(csv);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error generating report" });
  }
};
