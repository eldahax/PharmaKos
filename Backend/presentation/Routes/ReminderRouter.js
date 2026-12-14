const express = require("express");
const ReminderController = require("../Controllers/ReminderController");

const auth = require("../Middlewear/auth");
const roleMiddleware = require("../Middlewear/roleMiddleware");

const router = express.Router();
const reminderController = new ReminderController();

router.post(
    "/",
    auth,
    roleMiddleware("customer"),
    reminderController.createReminder
);

router.get(
    "/my-reminders",
    auth,
    roleMiddleware("customer"),
    reminderController.getMyReminders
);

router.get(
    "/",
    auth,
    roleMiddleware("admin", "customer"),
    reminderController.getAllReminders
);

router.get(
    "/:id",
    auth,
    roleMiddleware("admin"),
    reminderController.getReminderById
);

router.put(
    "/:id",
    auth,
    roleMiddleware("customer"),
    reminderController.updateReminder
);

router.delete(
    "/:id",
    auth,
    roleMiddleware("customer"),
    reminderController.deleteReminder
);

module.exports = router;