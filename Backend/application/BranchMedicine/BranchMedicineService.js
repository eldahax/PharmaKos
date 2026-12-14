
const BranchMedicineRepository = require("../../infrastructure/Repositories/BranchMedicineRepository");
const { Branch, Medicine } = require("../../infrastructure/Models");

class BranchMedicineService {
    constructor() {
        this.branchMedicineRepository = new BranchMedicineRepository();
    }

    isAdmin(user) {
        return user.roles?.includes("admin");
    }

    isPharmacy(user) {
        return user.roles?.includes("pharmacy");
    }

    isCustomer(user) {
        return user.roles?.includes("customer");
    }

    async getPharmacy(user) {
        const pharmacy = await this.branchMedicineRepository.findPharmacyByUserId(
            user.user_id
        );

        if (!pharmacy) {
            throw new Error("Pharmacy not found");
        }

        return pharmacy;
    }

    async checkBranchOwnership(branchId, user) {
        const branch = await Branch.findByPk(branchId);

        if (!branch) {
            throw new Error("Branch not found");
        }

        if (this.isAdmin(user)) return branch;

        if (this.isPharmacy(user)) {
            const pharmacy = await this.getPharmacy(user);

            if (String(branch.pharmacy_id) !== String(pharmacy.license_id)) {
                throw new Error("You cannot access another pharmacy's branch");
            }

            return branch;
        }

        throw new Error("Access denied");
    }

    async getAuthorizedBranchMedicine(id, user) {
        if (this.isAdmin(user)) {
            const result = await this.branchMedicineRepository.findById(id);

            if (!result) throw new Error("Branch medicine not found");

            return result;
        }

        if (this.isPharmacy(user)) {
            const pharmacy = await this.getPharmacy(user);

            const result = await this.branchMedicineRepository.findByIdAndPharmacyId(
                id,
                pharmacy.license_id
            );

            if (!result) throw new Error("Branch medicine not found");

            return result;
        }

        throw new Error("Access denied");
    }

    async createBranchMedicine(data, user) {
        const { branch_id, medicine_id, quantity, price, is_available } = data;

        if (!branch_id || !medicine_id || quantity === undefined) {
            throw new Error("All fields are required");
        }

        if (!this.isAdmin(user) && !this.isPharmacy(user)) {
            throw new Error("Access denied");
        }

        await this.checkBranchOwnership(branch_id, user);

        if (Number(quantity) < 0 || !Number.isInteger(Number(quantity))) {
            throw new Error("Quantity must be a non-negative integer");
        }

        const medicine = await Medicine.findByPk(medicine_id);

        if (!medicine) {
            throw new Error("Medicine not found");
        }

        const duplicate = await this.branchMedicineRepository.findByBranchAndMedicine(
            branch_id,
            medicine_id
        );

        if (duplicate) {
            throw new Error("This medicine already exists in this branch");
        }

        return await this.branchMedicineRepository.create({
            branch_id,
            medicine_id,
            quantity,
            price,
            is_available
        });
    }

    async getAllBranchMedicines(user) {
        if (this.isAdmin(user) || this.isCustomer(user)) {
            return await this.branchMedicineRepository.findAll();
        }

        if (this.isPharmacy(user)) {
            const pharmacy = await this.getPharmacy(user);

            return await this.branchMedicineRepository.findAllByPharmacyId(
                pharmacy.license_id
            );
        }

        throw new Error("Access denied");
    }

    async getBranchMedicines(branchId, user) {
        if (this.isAdmin(user)) {
            return await this.branchMedicineRepository.findByBranchId(branchId);
        }

        if (this.isPharmacy(user)) {
            await this.checkBranchOwnership(branchId, user);

            return await this.branchMedicineRepository.findByBranchId(branchId);
        }

        if (this.isCustomer(user)) {
            return await this.branchMedicineRepository.findByBranchId(branchId);
        }

        throw new Error("Access denied");
    }

    async getBranchMedicineById(id, user) {
        if (this.isCustomer(user)) {
            const result = await this.branchMedicineRepository.findById(id);

            if (!result) throw new Error("Branch medicine not found");

            return result;
        }

        return await this.getAuthorizedBranchMedicine(id, user);
    }

    async updateBranchMedicine(id, data, user) {
        const existing = await this.getAuthorizedBranchMedicine(id, user);

        if (data.quantity !== undefined) {
            if (
                Number(data.quantity) < 0 ||
                !Number.isInteger(Number(data.quantity))
            ) {
                throw new Error("Quantity must be a non-negative integer");
            }
        }

        const updateData = {
            quantity: data.quantity ?? existing.quantity,
            price: data.price ?? existing.price,
            is_available: data.is_available ?? existing.is_available
        };

        return await this.branchMedicineRepository.update(id, updateData);
    }

    async deleteBranchMedicine(id, user) {
        await this.getAuthorizedBranchMedicine(id, user);

        const deleted = await this.branchMedicineRepository.delete(id);

        if (!deleted) {
            throw new Error("Branch medicine not found");
        }

        return deleted;
    }
}

module.exports = BranchMedicineService;
