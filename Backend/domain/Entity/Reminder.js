class Reminder {
    constructor({
        id,
        description,
        customer_id,
        medicine_id
    }) {
        this.id = id;
        this.description = description;
        this.customer_id = customer_id;
        this.medicine_id = medicine_id;
    }

    getReminderData() {
        return {
            id: this.id,
            description: this.description,
            customer_id: this.customer_id,
            medicine_id: this.medicine_id
        };
    }
}

module.exports = Reminder;
