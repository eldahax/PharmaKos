
const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
    class Category extends Model { }

    Category.init(
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false,
            },
            name: {
                type: DataTypes.STRING(100),
                allowNull: false,
            },
            description: {
                type: DataTypes.STRING(255),
                allowNull: false,
            },
        },
        {
            sequelize,
            modelName: "Category",
            tableName: "Categories",
        }
    );

    return Category;
};
