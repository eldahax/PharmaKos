const { DataTypes, Model } = require("sequelize");

module.exports = (sequelize) => {
    class Contact extends Model { }

    Contact.init(
        {
            contact_id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            name: {
                type: DataTypes.STRING(100),
                allowNull: false,
            },
            email: {
                type: DataTypes.STRING(150),
                allowNull: false,
                validate: {
                    isEmail: true,
                },
            },
            message: {
                type: DataTypes.TEXT,
                allowNull: false,
            },
        },
        {
            sequelize,
            modelName: "Contact",
            tableName: "Contacts",
            timestamps: true,
        }
    );

    return Contact;
};
