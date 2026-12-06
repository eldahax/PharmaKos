const Reminder = require("../../domain/Entity/Reminder");
const ReminderRepository = require("../../infrastructure/Repositories/ReminderRepository");

class ReminderService {
    constructor() {
        this.reminderRepository = new ReminderRepository();
    }

    async createReminder({ description, customer_id }) {
        if (!description || !customer_id) {
            throw new Error("Description and Customer ID are required");
        }

        const reminder = new Reminder({
            description,
            customer_id
        });

        const createdReminder = await this.reminderRepository.create(reminder);

        return createdReminder.getReminderData();
    }

    async getAllReminders() {
        const reminders = await this.reminderRepository.findAll();

        return reminders.map(reminder => reminder.getReminderData());
    }

    async getReminderById(id) {
        const reminder = await this.getReminder(id);

        return reminder.getReminderData();
    }

    async getRemindersByCustomerId(customer_id) {
        if (!customer_id) {
            throw new Error("Customer ID is required");
        }

        const reminders = await this.reminderRepository.findByCustomerId(customer_id);

        return reminders.map(reminder => reminder.getReminderData());
    }

    async updateReminder(id, data) {
        const reminder = await this.getReminder(id);

        const updatedReminder = new Reminder({
            ...reminder,
            description: data.description ?? reminder.description,
            customer_id: reminder.customer_id
        });

        const result = await this.reminderRepository.update(id, {
            description: updatedReminder.description
        });

        if (!result) {
            throw new Error("Reminder not found");
        }

        return result.getReminderData();
    }

    async deleteReminder(id) {
        const deleted = await this.reminderRepository.delete(id);

        if (!deleted) {
            throw new Error("Reminder not found");
        }

        return { message: "Reminder deleted successfully" };
    }

    async getReminder(id) {
        const reminder = await this.reminderRepository.findById(id);

        if (!reminder) {
            throw new Error("Reminder not found");
        }

        return reminder;
    }
}

module.exports = ReminderService;
