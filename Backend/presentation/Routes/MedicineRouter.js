const express = require("express");
const router = express.Router();

const medicineController = require("../Controllers/MedicineController");

router.post("/", (req, res) => medicineController.create(req, res));
router.get("/", (req, res) => medicineController.getAll(req, res));
router.get("/:id", (req, res) => medicineController.getById(req, res));
router.put("/:id", (req, res) => medicineController.update(req, res));
router.delete("/:id", (req, res) => medicineController.delete(req, res));

module.exports = router;
