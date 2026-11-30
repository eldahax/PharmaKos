const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
  class UserRole extends Model {}

  UserRole.init(
    {
      user_role_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      user_id: { type: DataTypes.INTEGER, allowNull: false },
      role_id: { type: DataTypes.INTEGER, allowNull: false },
    },
    { sequelize, modelName: "UserRole", tableName: "UserRoles" }
  );

  return UserRole;
};