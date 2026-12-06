const { sequelize, User: UserModel, Role } = require("../Models");
const User = require("../../domain/Entity/User");

class UserRepository {
    async create(user, roleName) {
           console.log("Received roleName:", roleName);
        const role = await Role.findOne({ where: { role_name: roleName } });

        if (!role) throw new Error("Role not found");

        const createdUser = await sequelize.transaction(async (t) => {
            const newUser = await UserModel.create({
                first_name: user.first_name,
                last_name: user.last_name,
                email: user.email,
                password_hash: user.password_hash
            }, { transaction: t });

            await newUser.addRole(role, { transaction: t });

            return newUser;
        });

        return this.findById(createdUser.user_id);
    }

    async findAll() {
        const users = await UserModel.findAll({
            include: {
                model: Role,
                as: "roles",
                through: { attributes: [] }
            }
        });

        return users.map(user => new User({
            user_id: user.user_id,
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
            is_active: user.is_active,
            roles: user.roles.map(role => role.role_name)
        }));
    }

    async findById(id) {
        const user = await UserModel.findByPk(id, {
            include: {
                model: Role,
                as: "roles",
                through: { attributes: [] }
            }
        });

        if (!user) return null;

        return new User({
            user_id: user.user_id,
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
            is_active: user.is_active,
            roles: user.roles.map(role => role.role_name)
        });
    }

    async findByEmail(email) {
        const user = await UserModel.findOne({
            where: { email },
            attributes: ["user_id", "first_name", "last_name", "email", "password_hash", "is_active"],
            include: {
                model: Role,
                as: "roles",
                through: { attributes: [] }
            }
        });

        if (!user) return null;

        return new User({
            user_id: user.user_id,
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
            password_hash: user.password_hash,
            is_active: user.is_active,
            roles: user.roles.map(role => role.role_name)
        });
    }

    async update(id, data) {
        const user = await UserModel.findByPk(id);

        if (!user) return null;

        await user.update(data);

        return this.findById(id);
    }

    async delete(id) {
        const user = await UserModel.findByPk(id);

        if (!user) return false;

        await user.destroy();

        return true;
    }
}

module.exports = UserRepository;