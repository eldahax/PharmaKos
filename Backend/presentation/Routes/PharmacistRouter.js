
const express = require("express");
const router = express.Router();

const pharmacistController = require("../Controllers/PharmacistController");

const auth = require("../Middlewear/auth");
const roleMiddleware = require("../Middlewear/roleMiddleware");

router.post(
    "/",
    auth,
    roleMiddleware("admin", "pharmacy"),
    pharmacistController.create
);

router.get(
    "/",
    auth,
    roleMiddleware("admin", "pharmacy"),
    pharmacistController.getAll
);

router.get(
    "/:id",
    auth,
    roleMiddleware("admin", "pharmacy"),
    pharmacistController.getById
);

router.put(
    "/:id",
    auth,
    roleMiddleware("admin", "pharmacy"),
    pharmacistController.update
);

router.delete(
    "/:id",
    auth,
    roleMiddleware("admin"),
    pharmacistController.delete
);

module.exports = router;
