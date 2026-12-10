
const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
    class BranchMedicine extends Model { }

    BranchMedicine.init(
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false,
            },

            branch_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: "Branches",
                    key: "branch_id",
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

            quantity: {
                type: DataTypes.INTEGER,
                allowNull: false,
                defaultValue: 0,
            },
        },
        {
            sequelize,
            modelName: "BranchMedicine",
            tableName: "BranchMedicines",
            indexes: [
                {
                    unique: true,
                    fields: ["branch_id", "medicine_id"],
                    name: "unique_branch_medicine",
                },
            ],
        }
    );

    return BranchMedicine;
};
