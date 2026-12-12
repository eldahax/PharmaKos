
const express = require("express");
const router = express.Router();
const pharmacyController = require("../Controllers/PharmacyController");

router.post("/register", (req, res) =>
    pharmacyController.register(req, res)
);

router.post("/", (req, res) =>
    pharmacyController.create(req, res)
);
router.get("/", (req, res) =>
    pharmacyController.getAll(req, res)
);
router.get("/:license_id", (req, res) =>
    pharmacyController.getById(req, res)
);
router.put("/:license_id", (req, res) =>
    pharmacyController.update(req, res)
);
router.delete("/:license_id", (req, res) =>
    pharmacyController.delete(req, res)
);

module.exports = router;
