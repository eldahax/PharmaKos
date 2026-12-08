const express = require("express");
const ReminderController = require("../Controllers/ReminderController");
const auth = require("../Middlewear/auth");

const router = express.Router();
const reminderController = new ReminderController();

router.post("/", auth, reminderController.createReminder);

router.get("/my-reminders", auth, reminderController.getMyReminders);
router.get("/", auth, reminderController.getAllReminders);
router.get("/:id", auth, reminderController.getReminderById);

router.put("/:id", auth, reminderController.updateReminder);
router.delete("/:id", auth, reminderController.deleteReminder);

module.exports = router;
