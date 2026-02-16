const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const ctrl = require("../controllers/attendanceController");

router.post("/checkin", auth, ctrl.checkIn);
router.post("/checkout", auth, ctrl.checkOut);

// Employee history
router.get("/history", auth, ctrl.getHistory);

// Manager view all
router.get("/all", auth, ctrl.getAllAttendance);

module.exports = router;
