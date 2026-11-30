"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("UserRoles", {
      user_role_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "Users", key: "user_id" },
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
      },
      role_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "Roles", key: "role_id" },
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
      },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });

    await queryInterface.addConstraint("UserRoles", {
      fields: ["user_id", "role_id"],
      type: "unique",
      name: "unique_user_role"
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("UserRoles");
  }
};