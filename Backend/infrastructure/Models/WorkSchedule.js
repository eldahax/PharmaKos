
const { Model, DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    class WorkSchedule extends Model {}

    WorkSchedule.init(
        {
            schedule_id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false
            },
            open_hour: {
                type: DataTypes.TIME,
                allowNull: false
            },
            closing_hour: {
                type: DataTypes.TIME,
                allowNull: false
            },
            day: {
                type: DataTypes.STRING,
                allowNull: false
            },
            branch_id: {
                type: DataTypes.INTEGER,
                allowNull: false
            }
        },
        {
            sequelize,
            modelName: "WorkSchedule",
            tableName: "WorkSchedules",
            timestamps: true
        }
    );

    return WorkSchedule;
};
