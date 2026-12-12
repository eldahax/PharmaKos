const ReminderCrud = require("../../application/UserResponsibilities/ReminderService");
const { Customer } = require("../../infrastructure/Models");

class ReminderController {
    constructor() {
        this.reminderCrud = new ReminderCrud();
    }

    createReminder = async (req, res) => {
        try {
            const { description, medicine_id } = req.body;

            const customer = await Customer.findOne({
                where: {
                    user_id: req.user.user_id
                }
            });

            if (!customer) {
                return res.status(404).json({
                    message: "Customer profile not found"
                });
            }

            const reminder = await this.reminderCrud.createReminder({
                description,
                customer_id: customer.customer_id,
                medicine_id
            });

            res.status(201).json({
                message: "Reminder created successfully",
                reminder
            });

        } catch (error) {
            res.status(400).json({
                message: error.message
            });
        }
    };

    getAllReminders = async (req, res) => {
        try {
            const reminders = await this.reminderCrud.getAllReminders();

            res.status(200).json(reminders);

        } catch (error) {
            res.status(500).json({
                message: error.message
            });
        }
    };

    getReminderById = async (req, res) => {
        try {
            const reminder = await this.reminderCrud.getReminderById(
                req.params.id
            );

            res.status(200).json(reminder);

        } catch (error) {
            res.status(404).json({
                message: error.message
            });
        }
    };

    getMyReminders = async (req, res) => {
        try {
            const customer = await Customer.findOne({
                where: {
                    user_id: req.user.user_id
                }
            });

            if (!customer) {
                return res.status(404).json({
                    message: "Customer profile not found"
                });
            }

            const reminders = await this.reminderCrud.getRemindersByCustomerId(
                customer.customer_id
            );

            res.status(200).json(reminders);

        } catch (error) {
            res.status(500).json({
                message: error.message
            });
        }
    };

    updateReminder = async (req, res) => {
        try {
            const reminder = await this.reminderCrud.updateReminder(
                req.params.id,
                req.body
            );

            res.status(200).json({
                message: "Reminder updated successfully",
                reminder
            });

        } catch (error) {
            res.status(400).json({
                message: error.message
            });
        }
    };

    deleteReminder = async (req, res) => {
        try {
            const result = await this.reminderCrud.deleteReminder(
                req.params.id
            );

            res.status(200).json(result);

        } catch (error) {
            res.status(404).json({
                message: error.message
            });
        }
    };
}

module.exports = ReminderController;
