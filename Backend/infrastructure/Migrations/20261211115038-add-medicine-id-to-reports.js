"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn("Reports", "medicine_id", {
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

    async down(queryInterface) {
        await queryInterface.removeColumn("Reports", "medicine_id");
    },
};
