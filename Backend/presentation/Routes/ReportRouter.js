
const express = require("express");
const ReportController = require("../Controllers/ReportController");

const auth = require("../Middlewear/auth");
const roleMiddleware = require("../Middlewear/roleMiddleware");

const router = express.Router();
const reportController = new ReportController();

// Customer creates a report
router.post(
    "/",
    auth,
    roleMiddleware("customer"),
    reportController.createReport
);

// Admin gets all reports
router.get(
    "/",
    auth,
    roleMiddleware("admin"),
    reportController.getAllReports
);

// Customer gets their own reports
router.get(
    "/my-reports",
    auth,
    roleMiddleware("customer"),
    reportController.getMyReports
);

// Admin gets a specific report
router.get(
    "/:id",
    auth,
    roleMiddleware("admin"),
    reportController.getReportById
);

// Admin updates a report
router.put(
    "/:id",
    auth,
    roleMiddleware("admin"),
    reportController.updateReport
);

// Admin deletes a report
router.delete(
    "/:id",
    auth,
    roleMiddleware("admin"),
    reportController.deleteReport
);

module.exports = router;
