class Contact {
    constructor({
        contact_id,
        name,
        email,
        message
    }) {
        this.contact_id = contact_id;
        this.name = name;
        this.email = email;
        this.message = message;
    }

    getContactData() {
        return {
            contact_id: this.contact_id,
            name: this.name,
            email: this.email,
            message: this.message
        };
    }
}

module.exports = Contact;
