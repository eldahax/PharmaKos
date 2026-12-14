const {
    Branch: BranchModel,
    Pharmacy: PharmacyModel
} = require("../Models");

class BranchRepository {
    async create(branch) {
        const created = await BranchModel.create(branch.getBranchData());

        return await this.findById(created.branch_id);
    }

    async findAll() {
        return await BranchModel.findAll({
            include: [{ model: PharmacyModel, as: "pharmacy" }],
            order: [["branch_id", "ASC"]]
        });
    }

    async findAllByPharmacyId(pharmacyId) {
        return await BranchModel.findAll({
            where: { pharmacy_id: pharmacyId },
            include: [{ model: PharmacyModel, as: "pharmacy" }],
            order: [["branch_id", "ASC"]]
        });
    }

    async findPharmacyByUserId(userId) {
        return await PharmacyModel.findOne({
            where: { user_id: userId }
        });
    }

    async findById(id) {
        return await BranchModel.findByPk(id, {
            include: [{ model: PharmacyModel, as: "pharmacy" }]
        });
    }

    async update(id, data) {
        const branch = await BranchModel.findByPk(id);

        if (!branch) return null;

        await branch.update(data);

        return await this.findById(id);
    }

    async delete(id) {
        const branch = await BranchModel.findByPk(id);

        if (!branch) return false;

        await branch.destroy();

        return true;
    }
}

module.exports = BranchRepository;