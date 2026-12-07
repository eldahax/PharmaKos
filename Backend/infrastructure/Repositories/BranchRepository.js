const {sequelize,Branch: BranchModel,Pharmacy: PharmacyModel} = require("../Models");

class BranchRepository {

    async create(branch) {
        return await sequelize.transaction(async (t) => {
            const created = await BranchModel.create(
                branch.getBranchData(),
                { transaction: t }
            );

            return await BranchModel.findByPk(created.branch_id, {
                include: [
                    {
                        model: PharmacyModel,
                        as: "pharmacy"
                    }
                ],
                transaction: t
            });
        });
    }

    async findAll() {
        return await BranchModel.findAll({
            include: [
                {
                    model: PharmacyModel,
                    as: "pharmacy"
                }
            ],
            order: [["branch_id", "ASC"]]
        });
    }

    async findById(id) {
        return await BranchModel.findByPk(id, {
            include: [
                {
                    model: PharmacyModel,
                    as: "pharmacy"
                }
            ]
        });
    }

    async update(id, data) {
        const branch = await BranchModel.findByPk(id);

        if (!branch) {
            return null;
        }

        await branch.update(data);

        return await BranchModel.findByPk(id, {
            include: [
                {
                    model: PharmacyModel,
                    as: "pharmacy"
                }
            ]
        });
    }

    async delete(id) {
        const branch = await BranchModel.findByPk(id);

        if (!branch) {
            return false;
        }

        await branch.destroy();

        return true;
    }
}

module.exports = BranchRepository;
