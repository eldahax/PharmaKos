
const express = require("express");
const CustomerController = require("../Controllers/CustomerController");
const auth = require("../Middlewear/auth");

const router = express.Router();
const customerController = new CustomerController();

router.post("/register", customerController.create);

router.get("/", auth, customerController.getAll);
router.get("/:id", auth, customerController.getById);

router.put("/:id", auth, customerController.update);
router.delete("/:id", auth, customerController.delete);

module.exports = router;
