const { Model, DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    class Customer extends Model {
        static associate(models) {
            Customer.belongsTo(models.User, {
                foreignKey: "user_id",
                as: "user"
            });
        }
    }

    Customer.init(
        {
            customer_id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false
            },
            user_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
                unique: true
            },
            address: {
                type: DataTypes.STRING,
                allowNull: false
            }
        },
        {
            sequelize,
            modelName: "Customer",
            tableName: "Customers",
            timestamps: true
        }
    );

    return Customer;
};