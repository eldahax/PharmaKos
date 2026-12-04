const MedicineService = require("../../application/Pharmacy/MedicineService");

class MedicineController {
    constructor() {
        this.medicineService = new MedicineService();
    }

    async create(req, res) {
        try {
            const medicine = await this.medicineService.create(req.body);

            return res.status(201).json({
                message: "Medicine created successfully",
                data: medicine
            });
        } catch (error) {
            return res.status(
                error.message === "Category not found" ? 404 : 400
            ).json({
                message: error.message
            });
        }
    }

    async getAll(req, res) {
        try {
            const medicines = await this.medicineService.getAll();

            return res.status(200).json({
                data: medicines
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message
            });
        }
    }

    async getById(req, res) {
        try {
            const medicine = await this.medicineService.getById(req.params.id);

            return res.status(200).json({
                data: medicine
            });
        } catch (error) {
            return res.status(
                error.message === "Medicine not found" ? 404 : 500
            ).json({
                message: error.message
            });
        }
    }

    async update(req, res) {
        try {
            const medicine = await this.medicineService.update(
                req.params.id,
                req.body
            );

            return res.status(200).json({
                message: "Medicine updated successfully",
                data: medicine
            });
        } catch (error) {
            const status = ["Medicine not found", "Category not found"]
                .includes(error.message) ? 404 : 400;

            return res.status(status).json({
                message: error.message
            });
        }
    }

    async delete(req, res) {
        try {
            const result = await this.medicineService.delete(req.params.id);

            return res.status(200).json(result);
        } catch (error) {
            return res.status(
                error.message === "Medicine not found" ? 404 : 500
            ).json({
                message: error.message
            });
        }
    }
}

module.exports = new MedicineController();
