const express = require("express");
const router = express.Router();

const categoryController = require("../Controllers/CategoryController");

router.post("/", (req, res) => categoryController.create(req, res));
router.get("/", (req, res) => categoryController.getAll(req, res));
router.get("/:id", (req, res) => categoryController.getById(req, res));
router.put("/:id", (req, res) => categoryController.update(req, res));
router.delete("/:id", (req, res) => categoryController.delete(req, res));

module.exports = router;
