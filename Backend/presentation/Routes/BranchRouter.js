const express = require("express");
const router = express.Router();

const branchController = require("../Controllers/BranchController");
const auth = require("../Middlewear/auth");
const roleMiddleware = require("../Middlewear/roleMiddleware");

router.post(
    "/",
    auth,
    roleMiddleware("admin", "pharmacy"),
    (req, res) => branchController.create(req, res)
);

router.get(
    "/",
    auth,
    roleMiddleware("admin", "pharmacy", "pharmacist", "customer"),
    (req, res) => branchController.getAll(req, res)
);

router.get(
    "/:id",
    auth,
    roleMiddleware("admin", "pharmacy", "pharmacist", "customer"),
    (req, res) => branchController.getById(req, res)
);

router.put(
    "/:id",
    auth,
    roleMiddleware("admin", "pharmacy"),
    (req, res) => branchController.update(req, res)
);

router.delete(
    "/:id",
    auth,
    roleMiddleware("admin","pharmacy"),
    (req, res) => branchController.delete(req, res)
);

module.exports = router;