const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
    class Reminder extends Model { }

    Reminder.init(
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false,
            },
            description: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            customer_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: "Customers",
                    key: "customer_id",
                },
            },
            medicine_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: "Medicines",
                    key: "medicine_id",
                },
            },
        },
        {
            sequelize,
            modelName: "Reminder",
            tableName: "Reminders",
            timestamps: false,
        }
    );

    return Reminder;
};
