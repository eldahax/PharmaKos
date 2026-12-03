"use strict";

module.exports ={
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Branches", {
      branch_id:{
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      branch_name:{
        type: Sequelize.STRING(150),
        allowNull: false,
      },
      license:{
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      is_active:{
        type: Sequelize.BOOLEAN,
        defaultValue: true,
        allowNull: false,
      },
      address:{
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      phone_number: {
        type: Sequelize.STRING(30),
        allowNull: false,
      },
      license_image: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      pharmacy_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: "Pharmacies",
                    key: "license_id",
                },
                onUpdate: "CASCADE",
                onDelete: "RESTRICT",
            },

            createdAt: {
                type: Sequelize.DATE,
                allowNull: false,
            },

            updatedAt: {
                type: Sequelize.DATE,
                allowNull: false,
            }
        });
    },

    async down(queryInterface) {
        await queryInterface.dropTable("Branches");
    },
};