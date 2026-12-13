
const express = require("express");
const CustomerController = require("../Controllers/CustomerController");

const auth = require("../Middlewear/auth");
const roleMiddleware = require("../Middlewear/roleMiddleware");

const router = express.Router();
const customerController = new CustomerController();

router.post("/register", customerController.create);

router.get(
    "/",
    auth,
    roleMiddleware("admin"),
    customerController.getAll
);

router.get(
    "/:id",
    auth,
    roleMiddleware("admin"),
    customerController.getById
);


router.put(
    "/:id",
    auth,
    roleMiddleware("admin", "customer"),
    customerController.update
);

router.delete(
    "/:id",
    auth,
    roleMiddleware("admin"),
    customerController.delete
);

module.exports = router;
