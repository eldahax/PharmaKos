
const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
    class Pharmacist extends Model {}

    Pharmacist.init(
        {
            pharmacist_id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            user_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                unique: true
            },
            status: {
                type: DataTypes.ENUM("pending", "approved", "rejected"),
                allowNull: false,
                defaultValue: "pending"
            }
        },
        {
            sequelize,
            modelName: "Pharmacist",
            tableName: "Pharmacists"
        }
    );

    return Pharmacist;
};
