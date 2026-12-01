"use strict";

module.exports ={
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Pharmacies", {
      license_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        allowNull: false,
      },
      name: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },
      business_number: {
        type: Sequelize.STRING(50),
        allowNull: false,
        unique: true,
      },
      logo: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      location: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      createdAt: {type: Sequelize.DATE,allowNull: false},
      updatedAt: {type: Sequelize.DATE,allowNull: false}
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("Pharmacies");
  },
};
