const PharmacyService = require("../../application/Pharmacy/PharmacyService");
const PharmacyFacade = require("../../application/Pharmacy/PharmacyFacade");

const pharmacyService = new PharmacyService();
const pharmacyFacade = new PharmacyFacade();

class PharmacyController {
    async register(req, res) {
        try {
            const result = await pharmacyFacade.registerPharmacy(req.body);
            return res.status(201).json({
                message: "Pharmacy registered successfully",
                data: result.data
            });
        } catch (error) {
            return res.status(400).json({ message: error.message });
        }
    }

    async create(req, res) {
        try {
            const pharmacy = await pharmacyService.create(req.body);

            return res.status(201).json({
                message: "Pharmacy created successfully",
                data: pharmacy
            });
        } catch (error) {
            return res.status(400).json({
                message: error.message
            });
        }
    }

    async getAll(req, res) {
        try {
            const pharmacies = await pharmacyService.getAll();

            return res.status(200).json({
                data: pharmacies
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message
            });
        }
    }

    async getById(req, res) {
        try {
            const pharmacy = await pharmacyService.getById(
                req.params.license_id
            );

            return res.status(200).json({
                data: pharmacy
            });
        } catch (error) {
            return res.status(
                error.message === "Pharmacy not found" ? 404 : 500
            ).json({
                message: error.message
            });
        }
    }

    async update(req, res) {
        try {
            const pharmacy = await pharmacyService.update(
                req.params.license_id,
                req.body
            );

            return res.status(200).json({
                message: "Pharmacy updated successfully",
                data: pharmacy
            });
        } catch (error) {
            return res.status(400).json({ message: error.message });
        }
    }

    async delete(req, res) {
        try {
            const result = await pharmacyService.delete(
                req.params.license_id
            );

            return res.status(200).json(result);
        } catch (error) {
            return res.status(400).json({ message: error.message });
        }
    }
}

module.exports = new PharmacyController();