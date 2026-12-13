
const express = require("express");
const router = express.Router();

const medicineController = require("../Controllers/MedicineController");

const auth = require("../Middlewear/auth");
const roleMiddleware = require("../Middlewear/roleMiddleware");

router.post(
    "/",
    auth,
    roleMiddleware("admin"),
    (req, res) => medicineController.create(req, res)
);

router.get(
    "/",
    auth,
    roleMiddleware("admin", "pharmacy", "pharmacist", "customer"),
    (req, res) => medicineController.getAll(req, res)
);

router.get(
    "/:id",
    auth,
    roleMiddleware("admin", "pharmacy", "pharmacist", "customer"),
    (req, res) => medicineController.getById(req, res)
);

router.put(
    "/:id",
    auth,
    roleMiddleware("admin"),
    (req, res) => medicineController.update(req, res)
);

router.delete(
    "/:id",
    auth,
    roleMiddleware("admin"),
    (req, res) => medicineController.delete(req, res)
);

module.exports = router;
