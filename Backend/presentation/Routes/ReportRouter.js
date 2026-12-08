const express = require("express");
const ReportController = require("../Controllers/ReportController");
const auth = require("../Middlewear/auth");

const router = express.Router();
const reportController = new ReportController();

router.post("/", auth, reportController.createReport);

router.get("/", auth, reportController.getAllReports);
router.get("/my-reports", auth, reportController.getMyReports);
router.get("/:id", auth, reportController.getReportById);

router.put("/:id", auth, reportController.updateReport);

router.delete("/:id", auth, reportController.deleteReport);

module.exports = router;
