
const BranchMedicineService = require("../../application/BranchMedicine/BranchMedicineService");

class BranchMedicineController {

    constructor() {
        this.branchMedicineService = new BranchMedicineService();
    }

    createBranchMedicine = async (req, res) => {
        try {
            const result = await this.branchMedicineService.createBranchMedicine(  req.body, req.user );

            return res.status(201).json({
                message: "Branch medicine created successfully",
                data: result
            });
        } catch (error) {
            return res.status(400).json({ error: error.message });
        }
    };

    getAllBranchMedicines = async (req, res) => {
        try {
            const result = await this.branchMedicineService.getAllBranchMedicines(req.user);

            return res.status(200).json(result);
        } catch (error) {
            return res.status(403).json({ error: error.message });
        }
    };

    getBranchMedicines = async (req, res) => {
        try {
const result = await this.branchMedicineService.getBranchMedicines(req.params.branchId, req.user );

            return res.status(200).json(result);
        } catch (error) {
            return res.status(403).json({ error: error.message });
        }
    };

    getBranchMedicineById = async (req, res) => {
        try {
            const result = await this.branchMedicineService.getBranchMedicineById(req.params.id,req.user);

            return res.status(200).json(result);
        } catch (error) {
            return res.status(404).json({ error: error.message });
        }
    };

    updateBranchMedicine = async (req, res) => {
        try {
            const result = await this.branchMedicineService.updateBranchMedicine(
                req.params.id,
                req.body, req.user
            );

            return res.status(200).json({
                message: "Branch medicine updated successfully",
                data: result
            });
        } catch (error) {
            return res.status(403).json({ error: error.message });
        }
    };

    deleteBranchMedicine = async (req, res) => {
        try {
            await this.branchMedicineService.deleteBranchMedicine(
                req.params.id,req.user );

            return res.status(200).json({
                message: "Branch medicine deleted successfully"
            });
        } catch (error) {
            return res.status(403).json({ error: error.message });
        }
    };
}

module.exports = BranchMedicineController;
