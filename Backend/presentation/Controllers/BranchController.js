const BranchService = require("../../application/Pharmacy/BranchService");

class BranchController {
    constructor() {
        this.branchService = new BranchService();
    }

    async create(req, res) {
        try {
            const branch = await this.branchService.create(req.body);

            return res.status(201).json({
                message: "Branch created successfully",
                data: branch
            });
        } catch (error) {
            return res.status(400).json({
                message: error.message
            });
        }
    }

    async getAll(req, res) {
        try {
            const branches = await this.branchService.getAll();

            return res.status(200).json({
                data: branches
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message
            });
        }
    }

    async getById(req, res) {
        try {
            const branch = await this.branchService.getById(req.params.id);

            return res.status(200).json({
                data: branch
            });
        } catch (error) {
            const status = error.message === "Branch not found" ? 404 : 500;

            return res.status(status).json({
                message: error.message
            });
        }
    }

    async update(req, res) {
        try {
            const branch = await this.branchService.update(
                req.params.id,
                req.body
            );

            return res.status(200).json({
                message: "Branch updated successfully",
                data: branch
            });
        } catch (error) {
            const status = error.message === "Branch not found" ? 404 : 400;

            return res.status(status).json({
                message: error.message
            });
        }
    }

    async delete(req, res) {
        try {
            const result = await this.branchService.delete(req.params.id);

            return res.status(200).json(result);
        } catch (error) {
            const status = error.message === "Branch not found" ? 404 : 400;

            return res.status(status).json({
                message: error.message
            });
        }
    }
}

module.exports = new BranchController();
