
const {
    BranchMedicine,
    Branch,
    Medicine
} = require("../Models");

class BranchMedicineRepository {

    async create(data) {
        return await BranchMedicine.create(data);
    }
    
    async findByBranchAndMedicine(branchId, medicineId) {
    return await BranchMedicine.findOne({
        where: {
            branch_id: branchId,
            medicine_id: medicineId
        }
    });
}

    async findAll() {
        return await BranchMedicine.findAll({
            include: [
                {
                    model: Branch,
                    as: "branch"
                },
                {
                    model: Medicine,
                    as: "medicine"
                }
            ]
        });
    }

    async findById(id) {
        return await BranchMedicine.findByPk(id, {
            include: [
                {
                    model: Branch,
                    as: "branch"
                },
                {
                    model: Medicine,
                    as: "medicine"
                }
            ]
        });
    }

    async findByBranchId(branchId) {
        return await BranchMedicine.findAll({
            where: { branch_id: branchId },
            include: [
                {
                    model: Medicine,
                    as: "medicine"
                }
            ]
        });
    }

    async update(id, data) {
        const branchMedicine = await BranchMedicine.findByPk(id);

        if (!branchMedicine) return null;

        return await branchMedicine.update(data);
    }

    async delete(id) {
        const branchMedicine = await BranchMedicine.findByPk(id);

        if (!branchMedicine) return null;

        await branchMedicine.destroy();

        return branchMedicine;
    }
}

module.exports = BranchMedicineRepository;
