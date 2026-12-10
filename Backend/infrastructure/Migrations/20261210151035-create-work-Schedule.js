
"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("WorkSchedules", {
            schedule_id: {
                type: Sequelize.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false
            },
            open_hour: {
                type: Sequelize.TIME,
                allowNull: false
            },
            closing_hour: {
                type: Sequelize.TIME,
                allowNull: false
            },
            day: {
                type: Sequelize.STRING,
                allowNull: false
            },
            branch_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: "Branches",
                    key: "branch_id"
                },
                onUpdate: "CASCADE",
                onDelete: "CASCADE"
            },
            createdAt: {
                type: Sequelize.DATE,
                allowNull: false
            },
            updatedAt: {
                type: Sequelize.DATE,
                allowNull: false
            }
        });
    },

    async down(queryInterface) {
        await queryInterface.dropTable("WorkSchedules");
    }
};
