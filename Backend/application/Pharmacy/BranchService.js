const Branch = require("../../domain/Entity/Branch");
const BranchRepository = require("../../infrastructure/Repositories/BranchRepository");
const PharmacyRepository = require("../../infrastructure/Repositories/PharmacyRepository");

class BranchService {
    constructor() {
        this.branchRepository = new BranchRepository();
        this.pharmacyRepository = new PharmacyRepository();
    }

    async create(data) {
        const pharmacy = await this.pharmacyRepository.findById(data.pharmacy_id);

        if (!pharmacy) {
        throw new Error("Pharmacy not found");
        }

        const branch = new Branch({
            branch_name: data.branch_name,
            license: data.license,
            is_active: data.is_active,
            address: data.address,
            phone_number: data.phone_number,
            license_image: data.license_image,
            pharmacy_id: data.pharmacy_id
        });

        return await this.branchRepository.create(branch);
    }

    async getAll() {
        return await this.branchRepository.findAll();
    }

    async getById(id) {
        const branch = await this.branchRepository.findById(id);

        if (!branch) {
            throw new Error("Branch not found");
        }

        return branch;
    }

    async update(id, data) {
        const branch = await this.branchRepository.findById(id);

        if (!branch) {
            throw new Error("Branch not found");
        }

        if (data.pharmacy_id !== undefined) {
            const pharmacy = await this.pharmacyRepository.findById(data.pharmacy_id);

            if (!pharmacy) {
                throw new Error("Pharmacy not found");
            }
        }

        return await this.branchRepository.update(id, data);
    }

    async delete(id) {
        const branch = await this.branchRepository.findById(id);

        if (!branch) {
            throw new Error("Branch not found");
        }

        return await this.branchRepository.delete(id);
    }
}

module.exports = BranchService;
