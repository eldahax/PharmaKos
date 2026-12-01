const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
    class Favorite extends Model { }

    Favorite.init(
        {
            user_id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                allowNull: false,
                references: {
                    model: "Users",
                    key: "user_id",
                },
            },
            medicine_id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                allowNull: false,
                references: {
                    model: "Medicines",
                    key: "medicine_id",
                },
            },
        },
        {
            sequelize,
            modelName: "Favorite",
            tableName: "Favorites",
            timestamps: false,
        }
    );

    return Favorite;
};
