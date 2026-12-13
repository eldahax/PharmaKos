
const express = require("express");
const router = express.Router();

const pharmacyController = require("../Controllers/PharmacyController");

const auth = require("../Middlewear/auth");
const roleMiddleware = require("../Middlewear/roleMiddleware");

router.post("/register", (req, res) =>
    pharmacyController.register(req, res)
);

router.post(
    "/",
    auth,
    roleMiddleware("admin"),
    (req, res) => pharmacyController.create(req, res)
);

router.get(
    "/",
    auth,
    roleMiddleware("admin","customer","pharmacy"),
    (req, res) => pharmacyController.getAll(req, res)
);

router.get(
    "/:license_id",
    auth,
    roleMiddleware("admin", "pharmacy"),
    (req, res) => pharmacyController.getById(req, res)
);

router.put(
    "/:license_id",
    auth,
    roleMiddleware("admin", "pharmacy"),
    (req, res) => pharmacyController.update(req, res)
);

router.delete(
    "/:license_id",
    auth,
    roleMiddleware("admin"),
    (req, res) => pharmacyController.delete(req, res)
);

module.exports = router;
