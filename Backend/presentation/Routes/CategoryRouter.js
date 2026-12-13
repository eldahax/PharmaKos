
const express = require("express");
const router = express.Router();

const categoryController = require("../Controllers/CategoryController");

const auth = require("../Middlewear/auth");
const roleMiddleware = require("../Middlewear/roleMiddleware");

router.post(
    "/",
    auth,
    roleMiddleware("admin"),
    (req, res) => categoryController.create(req, res)
);

router.get(
    "/",
    auth,
    roleMiddleware("admin", "pharmacy", "pharmacist", "customer"),
    (req, res) => categoryController.getAll(req, res)
);

router.get(
    "/:id",
    auth,
    roleMiddleware("admin", "pharmacy", "pharmacist", "customer"),
    (req, res) => categoryController.getById(req, res)
);

router.put(
    "/:id",
    auth,
    roleMiddleware("admin"),
    (req, res) => categoryController.update(req, res)
);

router.delete(
    "/:id",
    auth,
    roleMiddleware("admin"),
    (req, res) => categoryController.delete(req, res)
);

module.exports = router;
