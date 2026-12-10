"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn("Pharmacists", "branch_id", {
            type: Sequelize.INTEGER,
            allowNull: true,
            references: {
                model: "Branches",
                key: "branch_id"
            },
            onUpdate: "CASCADE",
            onDelete: "CASCADE"
        });
    },

    async down(queryInterface) {
        await queryInterface.removeColumn("Pharmacists", "branch_id");
    }
};