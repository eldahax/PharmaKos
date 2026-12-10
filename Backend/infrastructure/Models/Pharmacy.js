const {DataTypes,Model} = require("sequelize");

module.exports = (sequelize) =>{
   class Pharmacy extends Model {}

    Pharmacy.init(
        {
            license_id:{
                type: DataTypes.INTEGER,
                primaryKey: true,
                allowNull: false,
            },

            name:{
                type: DataTypes.STRING(150),
                allowNull: false,
            },
            user_id: {
                type: DataTypes.INTEGER,
                allowNull: true,
                unique: true
            },

            business_number:{
                type: DataTypes.STRING(50),
                allowNull: false,
                unique: true,
            },

            logo:{
                type: DataTypes.STRING(255),
                allowNull: true,
            },

            location:{
                type: DataTypes.STRING(255),
                allowNull: false,
            },
        },
        {
            sequelize,
            modelName: "Pharmacy",
            tableName: "Pharmacies",
        }
    );

    return Pharmacy;
};
