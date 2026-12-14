const Pharmacy = require("../../domain/Entity/Pharmacy");
const PharmacyRepository = require("../../infrastructure/Repositories/PharmacyRepository");
const UserService = require("../User/UserService");
const BranchService = require("./BranchService");

class PharmacyService {
    constructor() {
        this.pharmacyRepository = new PharmacyRepository();
        this.userService = new UserService();
        this.branchService = new BranchService();
    }

    async register(data) {
        let branches = data.branches;

        if (typeof branches === "string") {
            branches = JSON.parse(branches);
        }

        if (!Array.isArray(branches) || branches.length === 0) {
            throw new Error("At least one branch is required");
        }

        if (!data.license_id || !data.business_number) {
            throw new Error("License ID and business number are required");
        }

        const existingPharmacy = await this.pharmacyRepository.findById(
            Number(data.license_id)
        );

        if (existingPharmacy) {
            throw new Error("This license ID is already registered");
        }

        const owner = await this.userService.createUser({
            first_name: data.first_name,
            last_name: data.last_name,
            email: data.email,
            password: data.password
        }, "pharmacy");

        const pharmacy = new Pharmacy({
            license_id: Number(data.license_id),
            user_id: owner.user_id,
            name: data.pharmacy_name,
            business_number: data.business_number,
            logo: null,
            location: data.location || branches[0].address
        });

        const createdPharmacy = await this.pharmacyRepository.create(pharmacy);

        if (!createdPharmacy) {
            throw new Error("Could not create pharmacy");
        }

        const createdBranches = [];

        for (const branch of branches) {
            const createdBranch = await this.branchService.create({
                branch_name: branch.branch_name || "Main Branch",
                license: Number(data.license_id),
                is_active: true,
                address: branch.address,
                phone_number: branch.phone_number || branch.phone,
                license_image: null,
                pharmacy_id: createdPharmacy.license_id
            }, owner);

            createdBranches.push(createdBranch);
        }

        return {
            owner: owner.getUserData(),
            pharmacy: createdPharmacy,
            branches: createdBranches
        };
    }

    async create(data) {
        return await this.register(data);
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