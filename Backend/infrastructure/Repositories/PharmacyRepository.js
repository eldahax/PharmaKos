const { Pharmacy: PharmacyModel } = require("../Models");
const Pharmacy = require("../../domain/Entity/Pharmacy");

class PharmacyRepository {
    async create(pharmacy) {
        const newPharmacy = await PharmacyModel.create(
            pharmacy.getPharmacyData()
        );

        return await this.findById(newPharmacy.license_id);
    }

    async findAll() {
        const pharmacies = await PharmacyModel.findAll();

        return pharmacies.map(pharmacy =>
            new Pharmacy({
                license_id: pharmacy.license_id,
                name: pharmacy.name,
                business_number: pharmacy.business_number,
                logo: pharmacy.logo,
                location: pharmacy.location
            }).getPharmacyData()
        );
    }

    async findById(license_id) {
        const pharmacy = await PharmacyModel.findByPk(license_id);

        if (!pharmacy) {
            return null;
        }

        return new Pharmacy({
            license_id: pharmacy.license_id,
            name: pharmacy.name,
            business_number: pharmacy.business_number,
            logo: pharmacy.logo,
            location: pharmacy.location
        }).getPharmacyData();
    }

    async update(license_id, data) {
        const pharmacy = await PharmacyModel.findByPk(license_id);

        if (!pharmacy) {
            return null;
        }

        await pharmacy.update(data);

        return await this.findById(license_id);
    }

    async delete(license_id) {
        const pharmacy = await PharmacyModel.findByPk(license_id);

        if (!pharmacy) {
            return false;
        }

        await pharmacy.destroy();

        return {
            message: "Pharmacy deleted successfully"
        };
    }
}

module.exports = PharmacyRepository;
