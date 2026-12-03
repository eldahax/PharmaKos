const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
    class Branch extends Model { }

    Branch.init(
        {
            branch_id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },

            branch_name: {
                type: DataTypes.STRING(150),
                allowNull: false,
            },

            license: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },

            is_active: {
                type: DataTypes.BOOLEAN,
                allowNull: false,
                defaultValue: true,
            },

            address: {
                type: DataTypes.STRING(255),
                allowNull: false,
            },

            phone_number: {
                type: DataTypes.STRING(30),
                allowNull: false,
            },

            license_image: {
                type: DataTypes.STRING(255),
                allowNull: true,
            },

            pharmacy_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: "Pharmacies",
                    key: "license_id",
                },
            },
        },
        {
            sequelize,
            modelName: "Branch",
            tableName: "Branches",
        }
    );

    return Branch;
};
