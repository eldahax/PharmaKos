const { Reminder: ReminderModel } = require("../Models");
const Reminder = require("../../domain/Entity/Reminder");

class ReminderRepository {
    async create(reminder) {
        const createdReminder = await ReminderModel.create({
            description: reminder.description,
            customer_id: reminder.customer_id
        });

        return new Reminder({
            id: createdReminder.id,
            description: createdReminder.description,
            customer_id: createdReminder.customer_id
        });
    }

    async findAll() {
        const reminders = await ReminderModel.findAll();

        return reminders.map(reminder => new Reminder({
            id: reminder.id,
            description: reminder.description,
            customer_id: reminder.customer_id
        }));
    }

    async findById(id) {
        const reminder = await ReminderModel.findByPk(id);

        if (!reminder) return null;

        return new Reminder({
            id: reminder.id,
            description: reminder.description,
            customer_id: reminder.customer_id
        });
    }

    async findByCustomerId(customer_id) {
        const reminders = await ReminderModel.findAll({
            where: { customer_id }
        });

        return reminders.map(reminder => new Reminder({
            id: reminder.id,
            description: reminder.description,
            customer_id: reminder.customer_id
        }));
    }

    async update(id, data) {
        const reminder = await ReminderModel.findByPk(id);

        if (!reminder) return null;

        await reminder.update(data);

        return this.findById(id);
    }

    async delete(id) {
        const reminder = await ReminderModel.findByPk(id);

        if (!reminder) return false;

        await reminder.destroy();

        return true;
    }
}

module.exports = ReminderRepository;
