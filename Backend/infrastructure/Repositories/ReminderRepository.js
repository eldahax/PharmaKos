const { Reminder: ReminderModel } = require("../Models");
const Reminder = require("../../domain/Entity/Reminder");

class ReminderRepository {

    async create(reminder) {
        const createdReminder = await ReminderModel.create({
            description: reminder.description,
            customer_id: reminder.customer_id,
            medicine_id: reminder.medicine_id
        });

        return await this.findById(createdReminder.id);
    }

    async findAll() {
        const reminders = await ReminderModel.findAll({
            include: [
                {
                    association: "medicine",
                    attributes: ["medicine_id", "name"]
                },
                {
                    association: "customer",
                    attributes: ["customer_id"],
                    include: [
                        {
                            association: "user",
                            attributes: ["first_name", "last_name"]
                        }
                    ]
                }
            ]
        });

        return reminders.map(reminder => reminder.toJSON());
    }

    async findById(id) {
        const reminder = await ReminderModel.findByPk(id, {
            include: [
                {
                    association: "medicine",
                    attributes: ["medicine_id", "name"]
                },
                {
                    association: "customer",
                    attributes: ["customer_id"],
                    include: [
                        {
                            association: "user",
                            attributes: ["first_name", "last_name"]
                        }
                    ]
                }
            ]
        });

        if (!reminder) {
            return null;
        }

        return reminder.toJSON();
    }

    async findByCustomerId(customer_id) {
        const reminders = await ReminderModel.findAll({
            where: { customer_id },
            include: [
                {
                    association: "medicine",
                    attributes: ["medicine_id", "name"]
                },
                {
                    association: "customer",
                    attributes: ["customer_id"],
                    include: [
                        {
                            association: "user",
                            attributes: ["first_name", "last_name"]
                        }
                    ]
                }
            ]
        });

        return reminders.map(reminder => reminder.toJSON());
    }

    async update(id, data) {
        const reminder = await ReminderModel.findByPk(id);

        if (!reminder) {
            return null;
        }

        await reminder.update({
            description: data.description ?? reminder.description,
            medicine_id: data.medicine_id ?? reminder.medicine_id
        });

        return await this.findById(id);
    }

    async delete(id) {
        const reminder = await ReminderModel.findByPk(id);

        if (!reminder) {
            return false;
        }

        await reminder.destroy();

        return true;
    }
}

module.exports = ReminderRepository;
