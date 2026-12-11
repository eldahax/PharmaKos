
const express = require("express");
const router = express.Router();

const BranchMedicineController = require("../Controllers/BranchMedicineController");

const branchMedicineController = new BranchMedicineController();

router.post("/", branchMedicineController.createBranchMedicine);

router.get("/", branchMedicineController.getAllBranchMedicines);

router.get("/branch/:branchId", branchMedicineController.getBranchMedicines);

router.get("/:id", branchMedicineController.getBranchMedicineById);

router.put("/:id", branchMedicineController.updateBranchMedicine);

router.delete("/:id", branchMedicineController.deleteBranchMedicine);

module.exports = router;
