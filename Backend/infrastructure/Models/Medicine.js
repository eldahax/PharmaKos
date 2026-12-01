const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
    class Medicine extends Model { }

    Medicine.init(
        {
            medicine_id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false,
            },
            name: {
                type: DataTypes.STRING(150),
                allowNull: false,
            },
            miligrams: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            description: {
                type: DataTypes.STRING(255),
                allowNull: false,
            },
            category_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: "Categories",
                    key: "id",
                },
            },
        },
        {
            sequelize,
            modelName: "Medicine",
            tableName: "Medicines",
        }
    );

    return Medicine;
};