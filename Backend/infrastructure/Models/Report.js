const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
    class Report extends Model { }

    Report.init(
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false,
            },
            report_type: {
                type: DataTypes.STRING,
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
                allowNull: true,
                references: {
                    model: "Medicines",
                    key: "medicine_id",
                },
            },
        },
        {
            sequelize,
            modelName: "Report",
            tableName: "Reports",
            timestamps: false,
        }
    );

    return Report;
};
