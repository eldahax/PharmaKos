class Reminder {
    constructor({
        id,
        description,
        customer_id
    }) {
        this.id = id;
        this.description = description;
        this.customer_id = customer_id;
    }

    getReminderData() {
        return {
            id: this.id,
            description: this.description,
            customer_id: this.customer_id
        };
    }
}

module.exports = Reminder;
