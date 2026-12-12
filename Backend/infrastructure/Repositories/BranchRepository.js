const {Branch: BranchModel,  Pharmacy: PharmacyModel} = require("../Models");

class BranchRepository {
    async create(branch) {
        try {
       const branchData = branch.getBranchData();
       const created = await BranchModel.create(branchData);
       return await BranchModel.findByPk(created.branch_id, {
                include: [  {   model: PharmacyModel,as: "pharmacy"}
                ] });
        } catch (error) {
            console.error("BRANCH DATA:", branch.getBranchData());

            if (error.errors) {
                console.error(
                  
                    error.errors.map(e => ({
                        field: e.path,
                        message: e.message,
                        value: e.value
                    }))
                );
            }

            throw error;
        }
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

        return await this.findById(id);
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
