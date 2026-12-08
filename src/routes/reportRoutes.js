const express = require("express");
const router = express.Router();
const reportController = require("../controllers/reportController");

router.get("/completed", reportController.completedReport);
router.get("/pending", reportController.pendingReport);
router.get("/summary", reportController.summaryReport);

module.exports = router;