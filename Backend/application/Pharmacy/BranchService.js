const Branch = require("../../domain/Entity/Branch");
const BranchRepository = require("../../infrastructure/Repositories/BranchRepository");
const PharmacyRepository = require("../../infrastructure/Repositories/PharmacyRepository");

class BranchService {
    constructor() {
        this.branchRepository = new BranchRepository();
        this.pharmacyRepository = new PharmacyRepository();
    }

    isAdmin(user) {
        return user.roles?.includes("admin");
    }

    async getPharmacy(user) {
        const pharmacy = await this.branchRepository.findPharmacyByUserId(
            user.user_id
        );

        if (!pharmacy) {
            throw new Error("Pharmacy not found");
        }

        return pharmacy;
    }

    async create(data, user) {
        if (user.roles?.includes("pharmacy")) {
            const pharmacy = await this.getPharmacy(user);

            data.pharmacy_id = pharmacy.license_id;
            data.license = pharmacy.license_id;
        }

        if (!data.license) {
            throw new Error("Branch license is required");
        }

        if (!data.pharmacy_id) {
            throw new Error("Pharmacy is required");
        }

        const branch = new Branch(data);

        return await this.branchRepository.create(branch);
    }

    async getAll(user) {
        if (this.isAdmin(user)) {
            return await this.branchRepository.findAll();
        }

        if (user.roles?.includes("pharmacy")) {
            const pharmacy = await this.getPharmacy(user);

            return await this.branchRepository.findAllByPharmacyId(
                pharmacy.license_id
            );
        }

        return await this.branchRepository.findAll();
    }

    async getById(id, user) {
        const branch = await this.branchRepository.findById(id);

        if (!branch) {
            throw new Error("Branch not found");
        }

        if (user.roles?.includes("pharmacy")) {
            const pharmacy = await this.getPharmacy(user);

            if (branch.pharmacy_id !== pharmacy.license_id) {
                throw new Error("You do not have access to this branch");
            }
        }

        return branch;
    }

    async update(id, data, user) {
        const branch = await this.getById(id, user);

        if (user.roles?.includes("pharmacy")) {
            data = {
                ...data,
                pharmacy_id: branch.pharmacy_id
            };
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