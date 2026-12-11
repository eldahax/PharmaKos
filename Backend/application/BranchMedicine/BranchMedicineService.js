
const BranchMedicineRepository = require("../../infrastructure/Repositories/BranchMedicineRepository");
const { Branch, Medicine } = require("../../infrastructure/Models");

class BranchMedicineService {

    constructor() {
        this.branchMedicineRepository = new BranchMedicineRepository();
    }

    async createBranchMedicine(data) {
        const { branch_id, medicine_id, quantity } = data;

        if (!branch_id || !medicine_id || quantity === undefined) {
            throw new Error("All fields are required");
        }

        if (quantity < 0 || !Number.isInteger(Number(quantity))) {
            throw new Error("Quantity must be a non-negative integer");
        }

        const branch = await Branch.findByPk(branch_id);

        if (!branch) {
            throw new Error("Branch not found");
        }

        const medicine = await Medicine.findByPk(medicine_id);

        if (!medicine) {
            throw new Error("Medicine not found");
        }

        const duplicate = await this.branchMedicineRepository
            .findByBranchAndMedicine(branch_id, medicine_id);

        if (duplicate) {
            throw new Error("This medicine already exists in this branch");
        }

        return await this.branchMedicineRepository.create({
            branch_id,
            medicine_id,
            quantity
        });
    }

    async getAllBranchMedicines() {
        return await this.branchMedicineRepository.findAll();
    }

    async getBranchMedicines(branchId) {
        return await this.branchMedicineRepository.findByBranchId(branchId);
    }

    async getBranchMedicineById(id) {
        const result = await this.branchMedicineRepository.findById(id);

        if (!result) {
            throw new Error("Branch medicine not found");
        }

        return result;
    }

    async updateBranchMedicine(id, data) {
        if (data.quantity !== undefined) {
            if (
                Number(data.quantity) < 0 ||
                !Number.isInteger(Number(data.quantity))
            ) {
                throw new Error("Quantity must be a non-negative integer");
            }
        }

        const updated = await this.branchMedicineRepository.update(id, data);

        if (!updated) {
            throw new Error("Branch medicine not found");
        }

        return updated;
    }

    async deleteBranchMedicine(id) {
        const deleted = await this.branchMedicineRepository.delete(id);

        if (!deleted) {
            throw new Error("Branch medicine not found");
        }

        return deleted;
    }
}

module.exports = BranchMedicineService;
