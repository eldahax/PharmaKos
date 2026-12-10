const express = require("express");
const ContactController = require("../Controllers/ContactController");

const router = express.Router();
const contactController = new ContactController();
const auth = require("../Middlewear/auth");

router.post("/", auth, contactController.createContact);

router.get("/", auth, contactController.getAllContacts);
router.get("/:id", auth, contactController.getContactById);

router.put("/:id", auth, contactController.updateContact);

router.delete("/:id", auth, contactController.deleteContact);

module.exports = router;
