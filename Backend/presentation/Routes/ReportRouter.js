const express = require("express");
const ReportController = require("../Controllers/ReportController");

const auth = require("../Middlewear/auth");
const roleMiddleware = require("../Middlewear/roleMiddleware");

const router = express.Router();
const reportController = new ReportController();

router.post(
    "/",
    auth,
    roleMiddleware("customer"),
    reportController.createReport
);

router.get(
    "/",
    auth,
    roleMiddleware("admin", "customer"),
    reportController.getAllReports
);

router.get(
    "/my-reports",
    auth,
    roleMiddleware("customer"),
    reportController.getMyReports
);

router.get(
    "/:id",
    auth,
    roleMiddleware("admin"),
    reportController.getReportById
);

router.put(
    "/:id",
    auth,
    roleMiddleware("admin"),
    reportController.updateReport
);


router.delete(
    "/:id",
    auth,
    roleMiddleware("admin"),
    reportController.deleteReport
);

module.exports = router;

