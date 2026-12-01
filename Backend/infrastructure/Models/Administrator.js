const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
    class Administrator extends Model {}

    Administrator.init(
        {
            administrator_id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            user_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                unique: true
            },
            department: {
                type: DataTypes.STRING(100),
                allowNull: false
            }
        },
        {
            sequelize,
            modelName: "Administrator",
            tableName: "Administrators"
        }
    );

    return Administrator;
};