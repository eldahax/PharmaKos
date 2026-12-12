"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("Reminders", "medicine_id", {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: "Medicines",
        key: "medicine_id",
      },
      onUpdate: "CASCADE",
      onDelete: "RESTRICT",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("Reminders", "medicine_id");
  },
};