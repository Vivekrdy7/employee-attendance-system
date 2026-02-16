const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { exportCSV } = require("../controllers/reportController");

router.get("/csv", auth, exportCSV);
module.exports = router;
