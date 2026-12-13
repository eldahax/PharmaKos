
const express = require("express");
const ContactController = require("../Controllers/ContactController");

const router = express.Router();
const contactController = new ContactController();

const auth = require("../Middlewear/auth");
const roleMiddleware = require("../Middlewear/roleMiddleware");

router.post(
    "/",
    auth,
    roleMiddleware("customer"),
    contactController.createContact
);

router.get(
    "/",
    auth,
    roleMiddleware("admin"),
    contactController.getAllContacts
);

router.get(
    "/:id",
    auth,
    roleMiddleware("admin"),
    contactController.getContactById
);

router.put(
    "/:id",
    auth,
    roleMiddleware("admin"),
    contactController.updateContact
);

router.delete(
    "/:id",
    auth,
    roleMiddleware("admin"),
    contactController.deleteContact
);

module.exports = router;
