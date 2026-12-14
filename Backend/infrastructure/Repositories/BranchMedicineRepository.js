
const {
    BranchMedicine,
    Branch,
    Medicine,
    Pharmacy
} = require("../Models");

class BranchMedicineRepository {

    async findPharmacyByUserId(userId) {
        return await Pharmacy.findOne({
            where: { user_id: userId }
        });
    }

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
                { model: Branch, as: "branch" },
                { model: Medicine, as: "medicine" }
            ]
        });
    }

    async findAllByPharmacyId(pharmacyId) {
        return await BranchMedicine.findAll({
            include: [
                {
                    model: Branch,
                    as: "branch",
                    where: { pharmacy_id: pharmacyId },
                    required: true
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
                { model: Branch, as: "branch" },
                { model: Medicine, as: "medicine" }
            ]
        });
    }

    async findByIdAndPharmacyId(id, pharmacyId) {
        return await BranchMedicine.findOne({
            where: { branch_medicine_id: id },
            include: [
                {
                    model: Branch,
                    as: "branch",
                    where: { pharmacy_id: pharmacyId },
                    required: true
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
                { model: Medicine, as: "medicine" },
                { model: Branch, as: "branch" }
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
