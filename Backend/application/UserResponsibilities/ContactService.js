const Contact = require("../../domain/Entity/Contact");
const ContactRepository = require("../../infrastructure/Repositories/ContactRepository");

class ContactService {
    constructor() {
        this.contactRepository = new ContactRepository();
    }

    async createContact(data) {
        if (!data.name || !data.email || !data.message) {
            throw new Error("Name, email and message are required");
        }

        const contact = new Contact({
            name: data.name,
            email: data.email,
            message: data.message
        });

        const createdContact = await this.contactRepository.create(contact);

        return createdContact.getContactData();
    }

    async getAllContacts() {
        const contacts = await this.contactRepository.findAll();

        return contacts.map(contact => contact.getContactData());
    }

    async getContactById(id) {
        const contact = await this.getContact(id);

        return contact.getContactData();
    }

    async updateContact(id, data) {
        const contact = await this.getContact(id);

        const updatedContact = new Contact({
            ...contact,
            name: data.name ?? contact.name,
            email: data.email ?? contact.email,
            message: data.message ?? contact.message
        });

        const result = await this.contactRepository.update(id, {
            name: updatedContact.name,
            email: updatedContact.email,
            message: updatedContact.message
        });

        if (!result) {
            throw new Error("Contact not found");
        }

        return result.getContactData();
    }

    async deleteContact(id) {
        const deleted = await this.contactRepository.delete(id);

        if (!deleted) {
            throw new Error("Contact not found");
        }

        return { message: "Contact deleted successfully" };
    }

    async getContact(id) {
        const contact = await this.contactRepository.findById(id);

        if (!contact) {
            throw new Error("Contact not found");
        }

        return contact;
    }
}

module.exports = ContactService;
