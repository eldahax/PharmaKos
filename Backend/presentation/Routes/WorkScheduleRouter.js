const express = require("express");
const WorkScheduleController = require("../Controllers/WorkScheduleController");
const auth = require("../Middlewear/auth");

const router = express.Router();
const workScheduleController = new WorkScheduleController();

router.post("/", auth, workScheduleController.createWorkSchedule);

router.get("/", auth, workScheduleController.getAllWorkSchedules);
router.get("/branch/:branch_id", auth, workScheduleController.getWorkSchedulesByBranchId);
router.get("/:id", auth, workScheduleController.getWorkScheduleById);

router.put("/:id", auth, workScheduleController.updateWorkSchedule);

router.delete("/:id", auth, workScheduleController.deleteWorkSchedule);

module.exports = router;
