
"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn("Pharmacies", "user_id", {
            type: Sequelize.INTEGER,
            allowNull: true,
            unique: true,
            references: {
                model: "Users",
                key: "user_id"
            },
            onUpdate: "CASCADE",
            onDelete: "CASCADE"
        });
    },

    async down(queryInterface) {
        await queryInterface.removeColumn("Pharmacies", "user_id");
    }
};
