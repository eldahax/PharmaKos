"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Categories", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      description: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },

      createdAt: {type: Sequelize.DATE,allowNull: false},
      updatedAt: {type: Sequelize.DATE,allowNull: false}
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("Categories");
  },
};
