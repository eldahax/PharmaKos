
const {
    sequelize,
    User: UserModel,
    Role,
    Pharmacist: PharmacistModel
} = require("../Models");

const Pharmacist = require("../../domain/Entity/pharmacist");

class PharmacistRepository {
    async create(user, pharmacist) {
        const created = await sequelize.transaction(async (t) => {
            const role = await Role.findOne({
                where: { role_name: "pharmacist" },
                transaction: t
            });

            if (!role) {
                throw new Error("Pharmacist role not found");
            }

            const newUser = await UserModel.create({
                first_name: user.first_name,
                last_name: user.last_name,
                email: user.email,
                password_hash: user.password_hash,
                is_active: user.is_active
            }, { transaction: t });

            await newUser.addRole(role, { transaction: t });

            const newPharmacist = await PharmacistModel.create({
                user_id: newUser.user_id,
                status: pharmacist.status
            }, { transaction: t });

            return newPharmacist.pharmacist_id;
        });

        return await this.findById(created);
    }

    async findAll() {
        const pharmacists = await PharmacistModel.findAll({
            include: [{
                model: UserModel,
                as: "user",
                include: [{
                    model: Role,
                    as: "roles",
                    through: { attributes: [] }
                }]
            }]
        });

        return pharmacists.map(pharmacist => new Pharmacist({
            pharmacist_id: pharmacist.pharmacist_id,
            status: pharmacist.status,
            user_id: pharmacist.user.user_id,
            first_name: pharmacist.user.first_name,
            last_name: pharmacist.user.last_name,
            email: pharmacist.user.email,
            is_active: pharmacist.user.is_active,
            roles: pharmacist.user.roles.map(role => role.role_name)
        }).getPharmacistData());
    }

    async findById(id) {
        const pharmacist = await PharmacistModel.findByPk(id, {
            include: [{
                model: UserModel,
                as: "user",
                include: [{
                    model: Role,
                    as: "roles",
                    through: { attributes: [] }
                }]
            }]
        });

        if (!pharmacist) return null;

        return new Pharmacist({
            pharmacist_id: pharmacist.pharmacist_id,
            status: pharmacist.status,
            user_id: pharmacist.user.user_id,
            first_name: pharmacist.user.first_name,
            last_name: pharmacist.user.last_name,
            email: pharmacist.user.email,
            is_active: pharmacist.user.is_active,
            roles: pharmacist.user.roles.map(role => role.role_name)
        }).getPharmacistData();
    }

    async update(id, data) {
        await sequelize.transaction(async (t) => {
            const pharmacist = await PharmacistModel.findByPk(id, {
                include: [{
                    model: UserModel,
                    as: "user"
                }],
                transaction: t
            });

            if (!pharmacist) {
                throw new Error("Pharmacist not found");
            }

            await pharmacist.user.update({
                first_name: data.first_name ?? pharmacist.user.first_name,
                last_name: data.last_name ?? pharmacist.user.last_name,
                email: data.email ?? pharmacist.user.email,
                password_hash: data.password_hash ?? pharmacist.user.password_hash,
                is_active: data.is_active ?? pharmacist.user.is_active
            }, { transaction: t });

            await pharmacist.update({
                status: data.status ?? pharmacist.status
            }, { transaction: t });
        });

        return await this.findById(id);
    }

    async delete(id) {
        return await sequelize.transaction(async (t) => {
            const pharmacist = await PharmacistModel.findByPk(id, {
                transaction: t
            });

            if (!pharmacist) {
                throw new Error("Pharmacist not found");
            }

            await UserModel.destroy({
                where: { user_id: pharmacist.user_id },
                transaction: t
            });

            return {
                message: "Pharmacist deleted successfully"
            };
        });
    }
}

module.exports = PharmacistRepository;
