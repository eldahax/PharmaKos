const Reminder = require("../../domain/Entity/Reminder");
const ReminderRepository = require("../../infrastructure/Repositories/ReminderRepository");

class ReminderService {
    constructor() {
        this.reminderRepository = new ReminderRepository();
    }

    async createReminder({ description, customer_id, medicine_id }) {
        if (!description || !customer_id || !medicine_id) {
            throw new Error("Description, Customer and Medicine are required");
        }

        const reminder = new Reminder({
            description,
            customer_id,
            medicine_id
        });

        const createdReminder = await this.reminderRepository.create(reminder);

        return createdReminder;
    }

    async getAllReminders() {
        const reminders = await this.reminderRepository.findAll();

        return reminders;
    }

    async getReminderById(id) {
        const reminder = await this.getReminder(id);

        return reminder;
    }

    async getRemindersByCustomerId(customer_id) {
        if (!customer_id) {
            throw new Error("Customer ID is required");
        }

        const reminders = await this.reminderRepository.findByCustomerId(customer_id);

        return reminders;
    }

    async updateReminder(id, data) {
        const reminder = await this.getReminder(id);

        const updatedReminder = new Reminder({
            ...reminder,
            description: data.description ?? reminder.description,
            customer_id: reminder.customer_id,
            medicine_id: data.medicine_id ?? reminder.medicine_id
        });

        const result = await this.reminderRepository.update(id, {
            description: updatedReminder.description,
            medicine_id: updatedReminder.medicine_id
        });

        if (!result) {
            throw new Error("Reminder not found");
        }

        return result;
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
