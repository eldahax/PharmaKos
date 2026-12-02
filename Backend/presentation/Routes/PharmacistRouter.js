const express = require("express");
const router = express.Router();

const pharmacistController = require("../Controllers/PharmacistController");
const authenticate = require("../Middlewear/auth");

router.post("/", authenticate,pharmacistController.create);
router.get("/", authenticate,  pharmacistController.getAll);
router.get("/:id", authenticate, pharmacistController.getById);
router.put("/:id", authenticate, pharmacistController.update);
router.delete("/:id", authenticate, pharmacistController.delete);

module.exports = router;