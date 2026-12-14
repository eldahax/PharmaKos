const PharmacistService = require("../../application/User/PharmacistService");

const pharmacistService = new PharmacistService();

class PharmacistController {
    async create(req, res) {
        try {
            const pharmacist = await pharmacistService.create(req.body, req.user);

            return res.status(201).json({
                message: "Pharmacist created successfully",
                data: pharmacist
            });
        } catch (error) {
            return res.status(400).json({
                message: error.message
            });
        }
    }

    async getAll(req, res) {
        try {
            const pharmacists = await pharmacistService.getAll(req.user);

            return res.status(200).json({
                data: pharmacists
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message
            });
        }
    }

    async getById(req, res) {
        try {
            const pharmacist = await pharmacistService.getById( req.params.id,req.user);

            return res.status(200).json({
                data: pharmacist
            });
        } catch (error) {
            return res.status( error.message === "Pharmacist not found" ? 404 : 500).json({
                message: error.message
            });
        }
    }

    async update(req, res) {
        try {
            const pharmacist = await pharmacistService.update( req.params.id, req.body,req.user);

            return res.status(200).json({
                message: "Pharmacist updated successfully",
                data: pharmacist
            });
        } catch (error) {
            return res.status(
                error.message === "Pharmacist not found" ? 404 : 400  ).json({
                message: error.message
            });
        }
    }

    async delete(req, res) {
        try {
            const result = await pharmacistService.delete(req.params.id, req.user);

            return res.status(200).json(result);
        } catch (error) {
            return res.status(error.message === "Pharmacist not found" ? 404 : 500).json({
                message: error.message
            });
        }
    }
}

module.exports = new PharmacistController();