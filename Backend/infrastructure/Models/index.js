
const sequelize = require("../Database/database");
const { Sequelize } = require("sequelize");
const User = require("./User")(sequelize);
const Role = require("./Role")(sequelize);
const UserRole = require("./UserRole")(sequelize);
const Pharmacist=require("./Pharmacist")(sequelize)
const Administrator = require("./Administrator")(sequelize);
User.belongsToMany(Role, {
    through: UserRole,
    foreignKey: "user_id",
    otherKey: "role_id",
    as: "roles"
});

Role.belongsToMany(User, {
    through: UserRole,
    foreignKey: "role_id",
    otherKey: "user_id",
    as: "users"
});

User.hasMany(UserRole, { foreignKey: "user_id", as: "userRoles" });
Role.hasMany(UserRole, { foreignKey: "role_id", as: "roleUsers" });

UserRole.belongsTo(User, { foreignKey: "user_id" });
UserRole.belongsTo(Role, { foreignKey: "role_id" });
User.hasOne(Pharmacist, {foreignKey: "user_id",as: "pharmacist"});

Pharmacist.belongsTo(User, {foreignKey: "user_id",as: "user"});
User.hasOne(Administrator, {
    foreignKey: "user_id",
    as: "administrator"
});

Administrator.belongsTo(User, {
    foreignKey: "user_id",
    as: "user"
});
module.exports = { sequelize, Sequelize, User, Role, UserRole ,Pharmacist,Administrator};
