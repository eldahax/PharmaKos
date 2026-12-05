const Pharmacy = require("../../domain/Entity/Pharmacy");
const PharmacyRepository = require("../../infrastructure/Repositories/PharmacyRepository");

class PharmacyService {
    constructor() {
        this.pharmacyRepository = new PharmacyRepository();
    }

    async create(data) {
        const pharmacy = new Pharmacy({
            license_id: data.license_id,
            name: data.name,
            business_number: data.business_number,
            logo: data.logo,
            location: data.location
        });

        return await this.pharmacyRepository.create(pharmacy);
    }

    async getAll() {
        return await this.pharmacyRepository.findAll();
    }

    async getById(id) {
        const pharmacy = await this.pharmacyRepository.findById(id);

        if (!pharmacy) {
            throw new Error("Pharmacy not found");
        }

        return pharmacy;
    }

    async update(id, data) {
        const pharmacy = await this.pharmacyRepository.findById(id);

        if (!pharmacy) {
            throw new Error("Pharmacy not found");
        }

        return await this.pharmacyRepository.update(id, data);
    }

    async delete(id) {
        const pharmacy = await this.pharmacyRepository.findById(id);

        if (!pharmacy) {
            throw new Error("Pharmacy not found");
        }

        return await this.pharmacyRepository.delete(id);
    }
}

module.exports = PharmacyService;
