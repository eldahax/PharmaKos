const PharmacyService = require("./PharmacyService");

class PharmacyFacade {
    constructor() {
        this.pharmacyService = new PharmacyService();
    }

    async registerPharmacy(data) {
        const result = await this.pharmacyService.register(data);

        return {
            message: "Pharmacy, owner and branches registered successfully",
            data: result
        };
    }

    async getPharmacyDetails(license_id) {
        return await this.pharmacyService.getById(license_id);
    }
}

module.exports = PharmacyFacade;

