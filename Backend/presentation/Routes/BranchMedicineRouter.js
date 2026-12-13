const express = require("express");
const router = express.Router();

const BranchMedicineController = require("../Controllers/BranchMedicineController");

const branchMedicineController = new BranchMedicineController();

const auth = require("../Middlewear/auth");
const roleMiddleware = require("../Middlewear/roleMiddleware");

router.post(
    "/",
    auth,
    roleMiddleware("admin", "pharmacy", "pharmacist"),
    branchMedicineController.createBranchMedicine
);

router.get(
    "/",
    auth,
    roleMiddleware("admin", "pharmacy", "pharmacist", "customer"),
    branchMedicineController.getAllBranchMedicines
);

router.get(
    "/branch/:branchId",
    auth,
    roleMiddleware("admin", "pharmacy", "pharmacist", "customer"),
    branchMedicineController.getBranchMedicines
);

router.get(
    "/:id",
    auth,
    roleMiddleware("admin", "pharmacy", "pharmacist", "customer"),
    branchMedicineController.getBranchMedicineById
);

router.put(
    "/:id",
    auth,
    roleMiddleware("admin", "pharmacy", "pharmacist"),
    branchMedicineController.updateBranchMedicine
);

router.delete(
    "/:id",
    auth,
    roleMiddleware("admin", "pharmacy", "pharmacist"),
    branchMedicineController.deleteBranchMedicine
);

module.exports = router;