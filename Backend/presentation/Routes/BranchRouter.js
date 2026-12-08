const express = require("express");
const router = express.Router();

const branchController = require("../Controllers/BranchController");

router.post("/", (req, res) => branchController.create(req, res));
router.get("/", (req, res) => branchController.getAll(req, res));
router.get("/:id", (req, res) => branchController.getById(req, res));
router.put("/:id", (req, res) => branchController.update(req, res));
router.delete("/:id", (req, res) => branchController.delete(req, res));

module.exports = router;
